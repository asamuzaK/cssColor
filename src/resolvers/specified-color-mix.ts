/**
 * CSS color-mix utilities for specifiedValue.
 */

import { tokenize, TokenType } from '@csstools/css-tokenizer';
import {
  ColorAndPct,
  ColorMixInnerColorItem,
  ColorMixInnerContent,
  ColorResolverFn,
  ColorSpaceParseResult,
  Options,
  SplitValueOptions
} from '../typedef';
import { createCacheKey, getCache, setCache } from '../utils/cache';
import { isString } from '../utils/common';
import { resolveCalcFromTokens } from '../utils/css-calc-var';
import { roundToPrecision, splitValue } from '../utils/util';

/* Constants */
import {
  CS_POLAR,
  CS_RECT,
  FN_CALC,
  HEX,
  MAX_PCT,
  SYN_FN_VAR,
  VAL_COMP,
  VAL_SPEC
} from '../utils/constant';
const { Dimension: DIM, Function: FUNC } = TokenType;
const NAMESPACE = 'specified-color-mix';
const RELATIVE_LENGTH_UNITS = new Set([
  // Font-relative
  'em',
  'ex',
  'cap',
  'ch',
  'ic',
  'lh',
  'rem',
  'rex',
  'rcap',
  'rch',
  'ric',
  'rlh',
  // Viewport-percentage
  'vw',
  'vh',
  'vi',
  'vb',
  'vmin',
  'vmax',
  'svw',
  'svh',
  'svi',
  'svb',
  'svmin',
  'svmax',
  'lvw',
  'lvh',
  'lvi',
  'lvb',
  'lvmin',
  'lvmax',
  'dvw',
  'dvh',
  'dvi',
  'dvb',
  'dvmin',
  'dvmax',
  // Container query
  'cqw',
  'cqh',
  'cqi',
  'cqb',
  'cqmin',
  'cqmax'
]);
const UNRESOLVED_FUNC_NAMES = new Set(['var', 'env', 'attr', 'sign']);

/* Regular expressions */
const REG_COLOR_FN_TOKEN =
  /^(?:color|rgba?|hsla?|hwb|(?:ok)?lab|(?:ok)?lch)\(/i;
const REG_CS_MIX = new RegExp(`^(?:${CS_POLAR}|${CS_RECT})$`, 'i');
const REG_CS_POLAR = new RegExp(`^(?:${CS_POLAR})$`, 'i');
const REG_FN_CALC = new RegExp(`^(?:${FN_CALC})\\(`, 'i');
const REG_FN_MIX = /^color-mix\(/i;
const REG_VAR = new RegExp(SYN_FN_VAR, 'i');

/**
 * Checks whether a CSS token list contains unresolved math functions or relative length units.
 * @param tokens - Tokenized CSS expressions from `@csstools/css-tokenizer`.
 * @returns `true` if any unresolved function or relative length unit is found, `false` otherwise.
 */
export const hasUnresolvedMath = (
  tokens: ReturnType<typeof tokenize>
): boolean => {
  for (const token of tokens) {
    const [type, raw, , , extra] = token;
    if (type === FUNC) {
      const fnName = raw.slice(0, -1).toLowerCase();
      if (UNRESOLVED_FUNC_NAMES.has(fnName)) {
        return true;
      }
    } else if (type === DIM) {
      const unit = extra?.unit;
      if (unit && RELATIVE_LENGTH_UNITS.has(unit.toLowerCase())) {
        return true;
      }
    }
  }
  return false;
};

/**
 * Parses a color space argument string.
 * @param arg - The color space argument string to parse.
 * @returns An object containing the color space and hue arc, or null if invalid.
 */
export const parseColorSpace = (arg: string): ColorSpaceParseResult | null => {
  const csTokens = splitValue(arg).filter(Boolean);
  if (csTokens[0] !== 'in' || csTokens.length < 2) {
    return null;
  }
  const colorSpace = csTokens[1] as string;
  if (!REG_CS_MIX.test(colorSpace)) {
    return null;
  }
  const hueIndex = csTokens.indexOf('hue');
  if (hueIndex > -1) {
    if (
      !REG_CS_POLAR.test(colorSpace) ||
      hueIndex !== csTokens.length - 1 ||
      csTokens.length < 4
    ) {
      return null;
    }
    return {
      colorSpace,
      hueArc: csTokens.slice(2, hueIndex).join(' ')
    };
  }
  if (csTokens.length !== 2) {
    return null;
  }
  return {
    colorSpace,
    hueArc: ''
  };
};

/**
 * Determines whether the given value is possibly a percentage.
 * @param value - value
 * @returns True if the value is percentage, false otherwise.
 */
export const isPossiblyPercentage = (value: string): boolean => {
  if (!isString(value)) {
    return false;
  }
  return value.endsWith('%') || REG_FN_CALC.test(value) || REG_VAR.test(value);
};

/**
 * Parses a color and percentage argument string.
 * @param arg - The color and percentage argument string to parse.
 * @returns An object containing the color string and percentage string.
 */
export const parseColorAndPct = (arg: string): ColorAndPct => {
  const tokens = splitValue(arg).filter(Boolean);
  let color = '';
  let pct = '';
  if (tokens.length === 1) {
    color = tokens[0] as string;
  } else if (isPossiblyPercentage(tokens.at(-1) as string)) {
    pct = tokens.pop() as string;
    color = tokens.join(' ');
  } else if (isPossiblyPercentage(tokens[0] as string)) {
    pct = tokens.shift() as string;
    color = tokens.join(' ');
  } else {
    color = tokens.join(' ');
  }
  return { color, pct };
};

/**
 * Parses inner content color items
 * @param items - The color items
 * @param opt - The resolution options.
 * @returns The parsed color-mix() inner colors and total percentage.
 */
export const parseInnerContentColorItems = (
  items: string[],
  opt: Options
): ColorMixInnerColorItem | null => {
  const colors = [];
  let totalPercentage = 0;
  let pended = false;
  for (const item of items) {
    const rawTokens = splitValue(item as string).filter(Boolean);
    const colorFnCount = rawTokens.filter(t =>
      REG_COLOR_FN_TOKEN.test(t)
    ).length;
    if (colorFnCount > 1) {
      return null;
    }
    const parsedItem = parseColorAndPct(item as string);
    const { color, pct } = parsedItem;
    if (!color) {
      return null;
    }
    if (REG_VAR.test(color)) {
      pended = true;
      totalPercentage = Number.NaN;
    }
    if (REG_VAR.test(pct)) {
      pended = true;
      totalPercentage = Number.NaN;
    } else if (REG_FN_CALC.test(pct)) {
      const pctTokens = tokenize({
        css: pct
      });
      const resolvedPct = resolveCalcFromTokens(pctTokens, {
        format: VAL_SPEC
      });
      if (resolvedPct === pct && !hasUnresolvedMath(pctTokens)) {
        const computedPct = resolveCalcFromTokens(pctTokens, {
          ...opt,
          format: VAL_COMP
        });
        if (computedPct === pct) {
          return null;
        }
      }
      parsedItem.pct = resolvedPct;
      pended = true;
      totalPercentage = Number.NaN;
    } else if (pct.endsWith('%')) {
      const value = parseFloat(pct);
      if (value < 0 || value > MAX_PCT) {
        return null;
      }
      if (!pended) {
        totalPercentage += value;
      }
    }
    colors.push(parsedItem);
  }
  return {
    colors,
    totalPercentage
  };
};

/**
 * Parses inner content of the color-mix().
 * @param value - The color-mix() inner content.
 * @param opt - The resolution options.
 * @returns The parsed color-mix() inner content.
 */
export const parseColorMixInnerContent = (
  value: string,
  opt: Options
): ColorMixInnerContent | null => {
  const innerContent = value.replace(REG_FN_MIX, '').replace(/\)$/, '').trim();
  if (!innerContent) {
    return null;
  }
  const [firstItem, ...restItems] = splitValue(innerContent, {
    delimiter: ','
  } as SplitValueOptions).map(s => s.trim());
  const colors = [];
  let totalPercentage = 0;
  const parsedColorSpace = parseColorSpace(firstItem as string);
  if (parsedColorSpace) {
    const { colorSpace, hueArc } = parsedColorSpace;
    const parsedColorItems = parseInnerContentColorItems(restItems, opt);
    if (!parsedColorItems) {
      return null;
    }
    colors.push(...parsedColorItems.colors);
    totalPercentage += parsedColorItems.totalPercentage;
    if (!colors.length) {
      return null;
    }
    return {
      colors,
      colorSpace,
      hueArc,
      totalPercentage
    };
  }
  const parsedFirstItem = parseInnerContentColorItems(
    [firstItem as string],
    opt
  );
  if (!parsedFirstItem) {
    return null;
  }
  colors.push(...parsedFirstItem.colors);
  totalPercentage += parsedFirstItem.totalPercentage;
  const parsedRestItems = parseInnerContentColorItems(restItems, opt);
  if (!parsedRestItems) {
    return null;
  }
  colors.push(...parsedRestItems.colors);
  totalPercentage += parsedRestItems.totalPercentage;
  return {
    colors,
    colorSpace: null,
    hueArc: '',
    totalPercentage
  };
};

/**
 * Normalizes color values and percentage values.
 * @param colors - The list of color items.
 * @param totalPercentage - The total percentage.
 * @param opt - The conversion options.
 * @param resolver - The color resolver function.
 * @returns The normalized color-mix() inner colors and total percentage.
 */
export const normalizeColorItems = (
  colors: ColorAndPct[],
  totalPercentage: number,
  opt: Options,
  resolver: ColorResolverFn
): ColorMixInnerColorItem | null => {
  const colorsLength = colors.length;
  const options = {
    ...opt,
    format: VAL_SPEC
  };
  const emptyPcts = [];
  for (let i = 0; i < colorsLength; i++) {
    const item = colors[i] as ColorAndPct;
    const { color, pct } = item;
    const resolvedColor = resolver(color, options);
    if (!resolvedColor) {
      return null;
    }
    item.color = resolvedColor as string;
    if (pct === '') {
      if (totalPercentage > MAX_PCT) {
        item.pct = '0%';
      } else if (Number.isFinite(totalPercentage)) {
        emptyPcts.push(i);
      }
    }
  }
  if (emptyPcts.length && emptyPcts.length < colorsLength) {
    const propotionalPct = roundToPrecision(
      (MAX_PCT - totalPercentage) / emptyPcts.length,
      HEX
    );
    for (const index of emptyPcts) {
      const item = colors[index] as ColorAndPct;
      item.pct = `${propotionalPct}%`;
    }
    totalPercentage += propotionalPct * emptyPcts.length;
  }
  const firstPct = (colors[0] as ColorAndPct).pct;
  const hasUniformPct =
    firstPct !== '' &&
    firstPct.endsWith('%') &&
    totalPercentage >= MAX_PCT &&
    colors.every(item => item.pct === firstPct);
  if (hasUniformPct) {
    for (const item of colors) {
      item.pct = '';
    }
    totalPercentage = MAX_PCT;
  }
  return {
    colors,
    totalPercentage
  };
};

/**
 * Formats a specified value for the color-mix().
 * @param colorSpace - The target color space.
 * @param hueArc - The hue interpolation method (hue arc).
 * @param colors - The list of color items.
 * @returns The specified value for the color-mix().
 */
export const formatSpecifiedValue = (
  colorSpace: string | null,
  hueArc: string,
  colors: ColorAndPct[]
): string => {
  const items = [];
  for (const { color, pct } of colors) {
    items.push(`${color} ${pct}`.trim());
  }
  const colorItems = items.join(', ');
  if (colorSpace) {
    const normalizedHueArc =
      hueArc && hueArc.toLowerCase() !== 'shorter' ? hueArc : '';
    if (normalizedHueArc) {
      return `color-mix(in ${colorSpace} ${normalizedHueArc} hue, ${colorItems})`;
    }
    if (colorSpace === 'oklab') {
      return `color-mix(${colorItems})`;
    }
    return `color-mix(in ${colorSpace}, ${colorItems})`;
  }
  return `color-mix(${colorItems})`;
};

/**
 * Resolves CSS color-mix() components.
 * @param value - The CSS color-mix() string to resolve.
 * @param resolver - The color resolver function.
 * @param opt - The resolution options.
 * @returns The resolved color-mix().
 */
export const resolveColorMixComponents = (
  value: string,
  resolver: (v: string, o?: Options) => string,
  opt: Options
): string | null => {
  const innerContent = parseColorMixInnerContent(value, opt);
  if (!innerContent) {
    return null;
  }
  let { colorSpace, colors, hueArc, totalPercentage } = innerContent;
  if (colorSpace === 'xyz') {
    colorSpace = 'xyz-d65';
  }
  const normalizedColorItems = normalizeColorItems(
    colors,
    totalPercentage,
    opt,
    resolver
  );
  if (!normalizedColorItems) {
    return null;
  }
  colors = normalizedColorItems.colors;
  totalPercentage = normalizedColorItems.totalPercentage;
  return formatSpecifiedValue(colorSpace, hueArc, colors);
};

/**
 * Resolves a CSS color-mix().
 * @param value - The CSS color-mix() string to resolve.
 * @param resolver - The color resolver function.
 * @param opt - The resolution options.
 * @returns The resolved color string.
 */
export const resolveColorMix = (
  value: string,
  resolver: (v: string, o?: Options) => string,
  opt: Options = {}
): string => {
  if (!isString(value)) {
    throw new TypeError(`${value} is not a string.`);
  }
  value = value.trim();
  if (REG_VAR.test(value) || !REG_FN_MIX.test(value)) {
    return value;
  }
  const options = {
    ...opt,
    format: VAL_SPEC
  };
  const cacheKey: string = createCacheKey(
    {
      namespace: NAMESPACE,
      name: 'resolveColorMix',
      value
    },
    options
  );
  const cachedResult = getCache(cacheKey);
  if (cachedResult !== false) {
    return cachedResult.item as string;
  }
  const resolvedValue = resolveColorMixComponents(value, resolver, options);
  if (!resolvedValue) {
    setCache(cacheKey, '');
    return '';
  }
  setCache(cacheKey, resolvedValue);
  return resolvedValue;
};
