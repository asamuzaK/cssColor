/**
 * CSS relative color utilities for specifiedValue.
 */

import { CSSToken, TokenType, tokenize } from '@csstools/css-tokenizer';
import {
  NumStrColorChannels,
  Options,
  RelativeColorComponents
} from '../typedef';
import { createCacheKey, getCache, setCache } from '../utils/cache';
import { isString } from '../utils/common';
import { resolveCalcFromTokens } from '../utils/css-calc-var';
import { roundToPrecision, splitValue } from '../utils/util';

/* Constants */
import {
  ANGLE,
  CHANNEL_LEN,
  CS_RGB,
  CS_XYZ,
  FN_CALC,
  HEX,
  NONE,
  VAL_SPEC
} from '../utils/constant';
const NAMESPACE = 'specified-relative-color';
const {
  CloseParen: CLOSE_PAREN,
  Comment: COMMENT,
  Delim: DELIM,
  Dimension: DIMENSION,
  Function: FUNC,
  Ident: IDENT,
  OpenParen: OPEN_PAREN,
  Whitespace: W_SPACE
} = TokenType;
const COLOR_CHANNELS = new Map([
  ['color', ['r', 'g', 'b', 'alpha']],
  ['hsl', ['h', 's', 'l', 'alpha']],
  ['hsla', ['h', 's', 'l', 'alpha']],
  ['hwb', ['h', 'w', 'b', 'alpha']],
  ['lab', ['l', 'a', 'b', 'alpha']],
  ['lch', ['l', 'c', 'h', 'alpha']],
  ['oklab', ['l', 'a', 'b', 'alpha']],
  ['oklch', ['l', 'c', 'h', 'alpha']],
  ['rgb', ['r', 'g', 'b', 'alpha']],
  ['rgba', ['r', 'g', 'b', 'alpha']],
  ['xyz', ['x', 'y', 'z', 'alpha']],
  ['xyz-d50', ['x', 'y', 'z', 'alpha']],
  ['xyz-d65', ['x', 'y', 'z', 'alpha']]
]);
const COLOR_FUNCTIONS = new Set([
  'color(',
  'hsl(',
  'hsla(',
  'hwb(',
  'lab(',
  'lch(',
  'oklab(',
  'oklch(',
  'rgb(',
  'rgba('
]);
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
const COLOR_SPACE_HSL = new Set(['hsl', 'hsla', 'hwb']);
const COLOR_SPACE_LCH = new Set(['lch', 'oklch']);
const UNRESOLVED_FUNC_NAMES = new Set(['var', 'env', 'attr', 'sign']);

/* Regular expressions */
const REG_ANGLE_UNIT = new RegExp(`^(?:${ANGLE})$`, 'i');
const REG_CALC_WRAPPER = /^calc\((.*)\)$/i;
const REG_CS_FN_COLOR = new RegExp(`^(?:${CS_RGB}|${CS_XYZ})$`, 'i');
const REG_CS_XYZ = new RegExp(`^${CS_XYZ}$`, 'i');
const REG_FN_CALC = new RegExp(`^(?:${FN_CALC})\\($`, 'i');
const REG_FN_COLOR = /^color\(/i;
const REG_INNER_VALUE =
  /(?<![\w.+-])(?:\d+\.\d+|\.\d+)(?:e[+-]?\d+)?(?![\w.%])/gi;
const REG_OPERATOR = /^[-+*/]$/;

/**
 * Checks whether the CSS tokens match relative color function.
 * @param tokens - The CSS tokens to check.
 * @returns True if a relative color without var() exists, otherwise false.
 */
export const checkTokens = (tokens: CSSToken[]): boolean => {
  const [type, tokenValue] = tokens[0] as [TokenType, string];
  if (type !== FUNC || tokenValue === 'var(') {
    return false;
  }
  if (COLOR_FUNCTIONS.has(tokenValue)) {
    for (let i = 1; i < tokens.length; i++) {
      const [nextType, nextValue] = tokens[i] as [TokenType, string];
      if (nextType === W_SPACE || nextType === COMMENT) {
        continue;
      }
      if (nextType === IDENT && nextValue === 'from') {
        for (let j = i + 1; j < tokens.length; j++) {
          const [restType, restValue] = tokens[j] as [TokenType, string];
          if (restType === FUNC && restValue === 'var(') {
            return false;
          }
        }
        return true;
      }
      return false;
    }
  }
  return false;
};

/**
 * Checks whether the CSS tokens match relative color channels.
 * @param tokens - The CSS tokens to check.
 * @param colorSpace - The color space of the relative color.
 * @param channelIndex - Zero-based index of the channel within the color space.
 * @returns True if relative color channels are valid, otherwise false.
 */
export const checkChannelTokens = (
  tokens: CSSToken[],
  colorSpace: string,
  channelIndex?: number
): boolean => {
  const channels = COLOR_CHANNELS.get(colorSpace);
  if (!channels) {
    return false;
  }
  const allowAngle =
    (COLOR_SPACE_HSL.has(colorSpace) && channelIndex === 0) ||
    (COLOR_SPACE_LCH.has(colorSpace) && channelIndex === 2);
  for (const token of tokens) {
    const [type, value, , , detail] = token as [
      TokenType,
      string,
      unknown,
      unknown,
      { unit?: string } | undefined
    ];
    if (type === IDENT) {
      if (value !== NONE && value !== 'alpha' && !channels.includes(value)) {
        return false;
      }
    } else if (type === DIMENSION && detail) {
      const { unit } = detail;
      if (unit && REG_ANGLE_UNIT.test(unit) && !allowAngle) {
        return false;
      }
    }
  }
  return true;
};

/**
 * Parses CSS tokens.
 * @param tokens - The array of CSS tokens.
 * @returns The parsed relative color components.
 */
export const parseTokens = (
  tokens: CSSToken[]
): RelativeColorComponents | null => {
  const parsedTokens: string[] = [];
  for (let i = 1; i < tokens.length - 2; i++) {
    const [type, tokenValue] = tokens[i] as [TokenType, string];
    if (type !== COMMENT) {
      parsedTokens.push(tokenValue);
    }
  }
  const [, fromColor, ...restValue] = splitValue(parsedTokens.join(''));
  const [, colorFn] = tokens[0] as [TokenType, string];
  const lowerColorFn = colorFn.toLowerCase();
  let colorSpace;
  if (REG_FN_COLOR.test(lowerColorFn)) {
    const value = restValue.shift();
    if (value && REG_CS_FN_COLOR.test(value)) {
      colorSpace = value;
    }
  } else if (COLOR_FUNCTIONS.has(lowerColorFn)) {
    colorSpace = lowerColorFn.replace(/\($/, '');
  }
  if (!colorSpace || !fromColor || restValue.length < CHANNEL_LEN) {
    return null;
  }
  const slashIndex = restValue.indexOf('/');
  const hasExplicitAlpha = slashIndex !== -1;
  const c1 = restValue[0];
  const c2 = restValue[1];
  const c3 = restValue[2];
  const c4 = hasExplicitAlpha ? restValue[slashIndex + 1] : 1;
  return {
    colorFn,
    colorSpace,
    fromColor,
    hasExplicitAlpha,
    toChannels: [c1, c2, c3, c4] as NumStrColorChannels
  };
};

/**
 * Checks whether a CSS channel contains unresolved functions or relative
 * length units.
 * @param channel - The CSS channel string to inspect.
 * @returns `true` if unresolved values are present; otherwise `false`.
 */
export const hasUnresolvedRelativeUnitOrFunc = (channel: string): boolean => {
  const tokens = tokenize({ css: channel });
  for (const token of tokens) {
    const [type, value, , , detail] = token as [
      TokenType,
      string,
      unknown,
      unknown,
      { unit?: string } | undefined
    ];
    if (type === FUNC) {
      const fn = value.slice(0, -1).toLowerCase();
      if (UNRESOLVED_FUNC_NAMES.has(fn)) {
        return true;
      }
    } else if (
      type === DIMENSION &&
      detail?.unit &&
      RELATIVE_LENGTH_UNITS.has(detail.unit.toLowerCase())
    ) {
      return true;
    }
  }
  return false;
};

/**
 * Rounds numeric literals inside a resolved `calc()` channel when no
 * unresolved functions or relative length units are present.
 * @param channel - The channel value to normalize.
 * @returns The normalized channel value.
 */
export const roundCalcNumericLiterals = (channel: string): string => {
  const trimmed = channel.trim();
  const match = REG_CALC_WRAPPER.exec(trimmed);
  if (!match) {
    return channel;
  }
  const [, inner] = match;
  if (!inner || hasUnresolvedRelativeUnitOrFunc(inner)) {
    return channel;
  }
  const roundedInner = inner.replace(REG_INNER_VALUE, numStr =>
    String(roundToPrecision(Number(numStr), HEX))
  );
  return `calc(${roundedInner})`;
};

/**
 * Checks whether a relative color math expression mixes channel identifiers
 * with percentage values in an additive or subtractive operation.
 * @param tokens - Tokenized channel expression to inspect.
 * @param colorSpace - Target color space of the relative color.
 * @returns `true` if incompatible channel math is found; otherwise `false`.
 */
export const hasIncompatibleChannelMath = (
  tokens: CSSToken[],
  colorSpace: string
): boolean => {
  const channels = COLOR_CHANNELS.get(colorSpace);
  if (!channels) {
    return false;
  }
  let hasMathFn = false;
  let hasChannelIdent = false;
  let hasPercentage = false;
  let hasAddSub = false;
  for (const token of tokens) {
    const [type, value] = token as [TokenType, string];
    if (type === W_SPACE || type === COMMENT) {
      continue;
    }
    if (type === FUNC && REG_FN_CALC.test(value)) {
      hasMathFn = true;
    } else if (type === TokenType.Percentage) {
      hasPercentage = true;
    } else if (
      type === IDENT &&
      (value === 'alpha' || channels.includes(value))
    ) {
      hasChannelIdent = true;
    } else if (type === DELIM && (value === '+' || value === '-')) {
      hasAddSub = true;
    }
  }
  return hasMathFn && hasAddSub && hasChannelIdent && hasPercentage;
};

/**
 * Checks whether a relative color math expression mixes hue channel
 * identifiers with angle dimensions in an additive or subtractive operation.
 * @param tokens - Tokenized channel expression to inspect.
 * @param colorSpace - Target color space of the relative color.
 * @returns `true` if incompatible hue angle math is found; otherwise `false`.
 */
export const hasIncompatibleHueAngleMath = (
  tokens: CSSToken[],
  colorSpace: string
): boolean => {
  if (!COLOR_SPACE_HSL.has(colorSpace) && !COLOR_SPACE_LCH.has(colorSpace)) {
    return false;
  }
  const filtered = tokens.filter(
    ([type]) => type !== W_SPACE && type !== COMMENT
  );
  const hasMathFn = filtered.some(
    ([type, val]) => type === FUNC && REG_FN_CALC.test(val)
  );
  if (!hasMathFn) {
    return false;
  }
  let hasHueIdent = false;
  let hasAngleDim = false;
  let hasAddSub = false;
  for (const token of filtered) {
    const [type, value, , , detail] = token as [
      TokenType,
      string,
      unknown,
      unknown,
      { unit?: string } | undefined
    ];
    if (type === IDENT && value === 'h') {
      hasHueIdent = true;
    } else if (
      type === DIMENSION &&
      detail?.unit &&
      REG_ANGLE_UNIT.test(detail.unit)
    ) {
      hasAngleDim = true;
    } else if (type === DELIM && (value === '+' || value === '-')) {
      hasAddSub = true;
    }
  }
  return hasAddSub && hasHueIdent && hasAngleDim;
};

/**
 * Resolves relative color channels.
 * @param toChannels - The array of color channels.
 * @param colorSpace - The color space of the relative color.
 * @returns The resolved color channels, or null if invalid.
 */
export const resolveRelativeChannels = (
  toChannels: NumStrColorChannels,
  colorSpace: string
): NumStrColorChannels | null => {
  const channels: (number | string)[] = [];
  for (let i = 0; i < toChannels.length; i++) {
    const channel = toChannels[i];
    const numChannel = Number(channel);
    if (!Number.isNaN(numChannel)) {
      if (Number.isFinite(numChannel)) {
        channels.push(roundToPrecision(numChannel, HEX));
      } else {
        channels.push(numChannel);
      }
    } else if (isString(channel)) {
      if (channel.endsWith('%')) {
        if (
          (COLOR_SPACE_HSL.has(colorSpace) && i === 0) ||
          (COLOR_SPACE_LCH.has(colorSpace) && i === 2)
        ) {
          return null;
        }
        const pctChannel = Number(channel.replace(/%$/, ''));
        if (!Number.isFinite(pctChannel)) {
          return null;
        }
        channels.push(`${roundToPrecision(pctChannel, HEX)}%`);
      } else {
        const channelTokens = tokenize({ css: channel });
        if (
          !checkChannelTokens(channelTokens, colorSpace, i) ||
          hasIncompatibleChannelMath(channelTokens, colorSpace) ||
          hasIncompatibleHueAngleMath(channelTokens, colorSpace)
        ) {
          return null;
        }
        const hasMathExpr = channelTokens.some(
          ([type, val]) =>
            (type === FUNC && REG_FN_CALC.test(val)) ||
            type === OPEN_PAREN ||
            type === CLOSE_PAREN ||
            (type === DELIM && REG_OPERATOR.test(val))
        );
        if (!hasMathExpr) {
          channels.push(channel.trim());
          continue;
        }
        const resolvedChannel = resolveCalcFromTokens(channelTokens, {
          format: VAL_SPEC
        });
        channels.push(roundCalcNumericLiterals(resolvedChannel));
      }
    } else {
      channels.push(NONE);
    }
  }
  return channels as NumStrColorChannels;
};

/**
 * Resolves a CSS relative color value.
 * @param tokens - The array of CSS tokens.
 * @param resolver - The color resolver function.
 * @param opt - The resolution options.
 * @returns The resolved color string.
 */
export const resolveRelativeColorFromTokens = (
  tokens: CSSToken[],
  resolver: (v: string, o?: Options) => string,
  opt: Options = {}
): string | null => {
  const parsedTokens = parseTokens(tokens);
  if (!parsedTokens) {
    return null;
  }
  const { colorFn, colorSpace, fromColor, hasExplicitAlpha, toChannels } =
    parsedTokens;
  const options = {
    ...opt,
    format: VAL_SPEC
  };
  const resolvedFromColor = resolver(fromColor, options);
  if (!resolvedFromColor) {
    return null;
  }
  let lowerColorFn = colorFn.toLowerCase();
  if (lowerColorFn === 'hsla(') {
    lowerColorFn = 'hsl(';
  } else if (lowerColorFn === 'rgba(') {
    lowerColorFn = 'rgb(';
  }
  let lowerColorSpace = colorSpace.toLowerCase();
  if (lowerColorSpace === 'xyz') {
    lowerColorSpace = 'xyz-d65';
  }
  const channels = resolveRelativeChannels(
    toChannels,
    REG_FN_COLOR.test(lowerColorFn) && !REG_CS_XYZ.test(lowerColorSpace)
      ? 'color'
      : lowerColorSpace
  );
  if (!channels) {
    return null;
  }
  const [c1, c2, c3, alpha] = channels;
  const colorPart = `${lowerColorFn}from ${resolvedFromColor}`;
  if (REG_FN_COLOR.test(lowerColorFn)) {
    if (!hasExplicitAlpha && alpha === 1) {
      return `${colorPart} ${lowerColorSpace} ${c1} ${c2} ${c3})`;
    }
    return `${colorPart} ${lowerColorSpace} ${c1} ${c2} ${c3} / ${alpha})`;
  }
  if (!hasExplicitAlpha && alpha === 1) {
    return `${colorPart} ${c1} ${c2} ${c3})`;
  }
  return `${colorPart} ${c1} ${c2} ${c3} / ${alpha})`;
};

/**
 * Resolves a CSS relative color value.
 * @param value - The CSS relative color string to resolve.
 * @param resolver - The color resolver function.
 * @param opt - The resolution options.
 * @returns The resolved color string.
 */
export const resolveRelativeColor = (
  value: string,
  resolver: (v: string, o?: Options) => string,
  opt: Options = {}
): string => {
  if (!isString(value)) {
    throw new TypeError(`${value} is not a string.`);
  }
  value = value.trim();
  const options = {
    ...opt,
    format: VAL_SPEC
  };
  const cacheKey: string = createCacheKey(
    {
      namespace: NAMESPACE,
      name: 'resolveRelativeColor',
      value
    },
    options
  );
  const cachedResult = getCache(cacheKey);
  if (cachedResult !== false) {
    return cachedResult.item as string;
  }
  const tokens = tokenize({ css: value });
  if (!checkTokens(tokens)) {
    return value;
  }
  const resolvedValue = resolveRelativeColorFromTokens(
    tokens,
    resolver,
    options
  );
  if (!resolvedValue) {
    setCache(cacheKey, '');
    return '';
  }
  setCache(cacheKey, resolvedValue);
  return resolvedValue;
};
