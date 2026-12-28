/**
 * CSS specified color value resolution utilities.
 */

import { CSSToken, TokenType, tokenize } from '@csstools/css-tokenizer';
import { Options, SpecifiedColorChannels, SplitValueOptions } from '../typedef';
import { createCacheKey, getCache, setCache } from '../utils/cache';
import { isString } from '../utils/common';
import { resolveCalcFromTokens, resolveVar } from '../utils/css-calc-var';
import { serializeColorValue } from '../utils/serialize';
import { roundToPrecision, splitValue } from '../utils/util';
import { resolveAlphaFunc } from './specified-alpha-func';
import { resolveColorMix } from './specified-color-mix';
import { resolveRelativeColor } from './specified-relative-color';

/* constants */
import {
  ANGLE,
  CHANNEL_LEN,
  CHANNEL_LEN_W_ALPHA,
  CS_RGB,
  CS_XYZ,
  DEG,
  DEG_HALF,
  FN_CALC,
  HEX,
  MAX_PCT,
  MAX_RGB,
  NONE,
  SYN_FN_REL,
  SYN_FN_VAR,
  VAL_SPEC
} from '../utils/constant';
const GRAD_COEF = 0.9;
const LAB_MAX_AB = 125;
const LCH_MAX_C = 150;
const OKLAB_MAX_A = 0.4;
const OKLCH_MAX_C = 0.4;
const {
  CloseParen: CLOSE_PAREN,
  Comma: COMMA,
  Comment: COMMENT,
  Delim: DELIM,
  Dimension: DIM,
  EOF,
  Function: FUNC,
  Ident: IDENT,
  Number: NUM,
  OpenParen: OPEN_PAREN,
  Percentage: PERCENTAGE,
  Whitespace: W_SPACE
} = TokenType;
const NAMESPACE = 'specified-value';
const COLOR_FUNCTION = new Map([
  ['hsl(', 'hsl'],
  ['hsla(', 'hsl'],
  ['hwb(', 'hwb'],
  ['lab(', 'lab'],
  ['lch(', 'lch'],
  ['oklab(', 'oklab'],
  ['oklch(', 'oklch'],
  ['rgb(', 'rgb'],
  ['rgba(', 'rgb']
]);
const COLOR_SPACE_HSL = new Set(['hsl', 'hwb']);
const COLOR_SPACE_LCH = new Set(['lch', 'oklch']);
const LEGACY_RGB = new Set(['rgb', 'rgba']);
const LEGACY_HSL = new Set(['hsl', 'hsla']);
const LEGACY_COLOR_FUNCS = new Set([...LEGACY_RGB, ...LEGACY_HSL, 'hwb']);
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
const UNRESOLVED_FUNC_NAMES = new Set(['var', 'env', 'attr', 'sign', 'calc']);

/* regexp */
const REG_ANGLE = new RegExp(
  `^([+-]?(?:\\d+(?:\\.\\d*)?|\\.\\d+))(${ANGLE})$`,
  'i'
);
const REG_ANGLE_UNIT = new RegExp(`^(?:${ANGLE})$`, 'i');
const REG_CALC_NONE = /^calc\(\s*[+-]?NaN\s*\)$/;
const REG_COLOR_FUNCTION = /^(?<func>[a-z-]+\()/i;
const REG_CS_FN_COLOR = new RegExp(`^(?:${CS_RGB}|${CS_XYZ})$`, 'i');
const REG_FN_ALPHA = /^alpha\(/i;
const REG_FN_CALC = new RegExp(`^(?:${FN_CALC})\\($`, 'i');
const REG_FN_COLOR = /^color\(/i;
const REG_FN_CONTRAST = /^contrast-color\(/i;
const REG_FN_LEGACY_RGB = /^(?:hsla?|hwb|rgba?)\(/i;
const REG_FN_LIGHT_DARK = /^light-dark\(/i;
const REG_FN_MATH = /^(?:calc|min|max|clamp|sign|abs|round|mod|rem)\(/i;
const REG_FN_MATH_EXTEND = new RegExp(`^(?:${FN_CALC}|var|env|attr)\\($`, 'i');
const REG_FN_MIX = /^color-mix\(/i;
const REG_FN_REL = new RegExp(SYN_FN_REL, 'i');
const REG_FN_VAR = new RegExp(SYN_FN_VAR, 'i');
const REG_NONE = /\bnone\b/i;
const REG_OPERATOR = /^[*/+-]$/;

/**
 * Splits a CSS token stream by a predicate at top-level parenthesis/function
 * depth (`depth === 0`), preserving nested expressions intact.
 * @param input - Token stream to split.
 * @param isDelimiter - Predicate identifying top-level delimiter tokens.
 * @returns Grouped token slices.
 */
export const splitTopLevel = (
  input: CSSToken[],
  isDelimiter: (token: CSSToken) => boolean
): CSSToken[][] => {
  const groups: CSSToken[][] = [[]];
  let depth = 0;
  for (const token of input) {
    const [type] = token as [TokenType];
    if (type === FUNC || type === OPEN_PAREN) {
      depth += 1;
    } else if (type === CLOSE_PAREN && depth > 0) {
      depth -= 1;
    }
    if (depth === 0 && isDelimiter(token)) {
      groups.push([]);
    } else {
      groups[groups.length - 1]!.push(token);
    }
  }
  return groups;
};

/**
 * Checks whether a CSS color token stream contains `NaN` or non-finite values
 * inside `calc()` expressions.
 * @param tokens - Tokenized CSS color function to inspect.
 * @returns `true` if a non-finite `calc()` operand is found; otherwise `false`.
 */
export const hasNonFiniteCalc = (tokens: CSSToken[]): boolean => {
  if (!Array.isArray(tokens) || tokens.length === 0) {
    return false;
  }
  let calcDepth = 0;
  const depthStack: number[] = [];
  for (const token of tokens) {
    const [type, value] = token as [TokenType, string];
    if (type === FUNC) {
      const lower = value.toLowerCase();
      if (REG_FN_CALC.test(lower)) {
        calcDepth += 1;
        depthStack.push(calcDepth);
      }
      continue;
    }
    if (type === CLOSE_PAREN) {
      if (depthStack.length) {
        calcDepth = depthStack.pop() as number;
      }
      continue;
    }
    if (calcDepth === 0) {
      continue;
    }
    if (type === IDENT && /^[+-]?(?:nan|infinity)$/i.test(value)) {
      return true;
    }
  }
  return false;
};

/**
 * Checks whether a non-legacy color function token stream contains `calc()`
 * expressions that should be preserved rather than flattened by
 * `serializeColorValue()`.
 * @param tokens - Tokenized CSS color function to inspect.
 * @returns `true` if `calc()` preservation is required; otherwise `false`.
 */
export const hasPreservedCalc = (tokens: CSSToken[]): boolean => {
  if (!Array.isArray(tokens) || tokens.length === 0) {
    return false;
  }
  const [firstType, firstVal] = tokens[0] as [TokenType, string];
  if (firstType !== FUNC) {
    return false;
  }
  const fnName = firstVal.slice(0, -1).toLowerCase();
  if (LEGACY_COLOR_FUNCS.has(fnName)) {
    return false;
  }
  return tokens
    .slice(1)
    .some(([type, val]) => type === FUNC && REG_FN_CALC.test(val));
};

/**
 * Checks whether a CSS token stream contains unresolved functions or relative
 * length units.
 * @param tokens - Tokenized CSS value or channel to inspect.
 * @returns `true` if unresolved values are detected; otherwise `false`.
 */
export const hasUnresolvedValue = (tokens: CSSToken[]): boolean => {
  if (!Array.isArray(tokens) || tokens.length === 0) {
    return false;
  }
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
      return false;
    }
    if (type === DIM && detail?.unit) {
      if (RELATIVE_LENGTH_UNITS.has((detail.unit as string).toLowerCase())) {
        return true;
      }
      return false;
    }
  }
  return false;
};

/**
 * Checks whether a CSS math expression token stream contains invalid
 * dimension products or incompatible mixed-unit arithmetic.
 * @param tokens - Tokenized CSS expression to inspect.
 * @returns `true` if an invalid math type or unit product is found; otherwise `false`.
 */
export const hasInvalidMathExpression = (tokens: CSSToken[]): boolean => {
  if (!Array.isArray(tokens) || tokens.length === 0) {
    return false;
  }
  const filtered = tokens.filter(
    ([type]) => type !== W_SPACE && type !== COMMENT
  );
  if (!filtered.some(([type, val]) => type === FUNC && REG_FN_MATH.test(val))) {
    return false;
  }
  for (let i = 0; i < filtered.length; i++) {
    const [type, val] = filtered[i] as [TokenType, string];
    if (type !== DELIM || (val !== '*' && val !== '+' && val !== '-')) {
      continue;
    }
    const prev = filtered[i - 1] as
      | [TokenType, string, unknown, unknown, { unit?: string } | undefined]
      | undefined;
    const next = filtered[i + 1] as
      | [TokenType, string, unknown, unknown, { unit?: string } | undefined]
      | undefined;
    if (!prev || !next) {
      continue;
    }
    let prevUnit = '';
    if (prev[0] === DIM && prev[4]?.unit) {
      prevUnit = (prev[4].unit as string).toLowerCase();
    }
    let nextUnit = '';
    if (next[0] === DIM && next[4]?.unit) {
      nextUnit = (next[4].unit as string).toLowerCase();
    }
    if (
      val === '*' &&
      prevUnit &&
      nextUnit &&
      REG_ANGLE_UNIT.test(prevUnit) &&
      REG_ANGLE_UNIT.test(nextUnit)
    ) {
      return true;
    }
    if (val === '+' || val === '-') {
      const prevIsPct = prev[0] === PERCENTAGE;
      const nextIsPct = next[0] === PERCENTAGE;
      const prevIsLength =
        prevUnit && (RELATIVE_LENGTH_UNITS.has(prevUnit) || prevUnit === 'px');
      const nextIsLength =
        nextUnit && (RELATIVE_LENGTH_UNITS.has(nextUnit) || nextUnit === 'px');
      if ((prevIsPct && nextIsLength) || (prevIsLength && nextIsPct)) {
        return true;
      }
    }
  }
  return false;
};

/**
 * Checks whether legacy `rgb()` / `rgba()` channels mix plain numbers and
 * percentages.
 * @param channels - The 3 RGB color channel strings.
 * @returns `true` if plain numbers and percentages are mixed; otherwise `false`.
 */
export const hasMixedRgbChannels = (channels: string[]): boolean => {
  let hasPercent = false;
  let hasPlainNumber = false;
  for (const raw of channels) {
    const trimmed = raw.trim();
    if (!trimmed || REG_NONE.test(trimmed)) {
      continue;
    }
    if (trimmed.endsWith('%')) {
      hasPercent = true;
    } else if (!Number.isNaN(Number(trimmed))) {
      hasPlainNumber = true;
    }
  }
  return hasPercent && hasPlainNumber;
};

/**
 * Checks whether a CSS color string is a comma-separated legacy `rgb()` or
 * `rgba()` expression with mixed numeric and percentage channels.
 * @param value - The CSS color function string to inspect.
 * @returns `true` if the value is a mixed legacy RGB expression; otherwise `false`.
 */
export const isMixedLegacyRgb = (value: string): boolean => {
  if (!REG_FN_LEGACY_RGB.test(value) || !value.includes(',')) {
    return false;
  }
  const matched = REG_COLOR_FUNCTION.exec(value);
  const func = matched?.groups?.func?.toLowerCase();
  if (!func || COLOR_FUNCTION.get(func) !== 'rgb') {
    return false;
  }
  const inner = value.slice(func.length).replace(/\)$/, '').trim();
  const parts = splitValue(inner, { delimiter: ',' });
  if (parts.length !== CHANNEL_LEN && parts.length !== CHANNEL_LEN_W_ALPHA) {
    return false;
  }
  const [c1, c2, c3] = parts;
  return Boolean(c1 && c2 && c3 && hasMixedRgbChannels([c1, c2, c3]));
};

/**
 * Checks whether a CSS token stream represents a syntactically valid legacy
 * color function (`rgb()`, `rgba()`, `hsl()`, `hsla()`, `hwb()`).
 * @param tokens - Tokenized CSS color function to inspect.
 * @returns `true` if the token stream is a valid legacy color function; otherwise `false`.
 */
export const isValidLegacyRgb = (tokens: CSSToken[]): boolean => {
  if (!Array.isArray(tokens) || tokens.length === 0) {
    return false;
  }
  const filtered = tokens.filter(
    ([type]) => type !== W_SPACE && type !== COMMENT && type !== EOF
  );
  const first = filtered[0] as [TokenType, string] | undefined;
  if (!first || first[0] !== FUNC) {
    return false;
  }
  const fnName = first[1].slice(0, -1).toLowerCase();
  if (!LEGACY_COLOR_FUNCS.has(fnName)) {
    return false;
  }
  if (LEGACY_RGB.has(fnName) || LEGACY_HSL.has(fnName)) {
    const last = filtered[filtered.length - 1];
    const inner =
      last?.[0] === CLOSE_PAREN ? filtered.slice(1, -1) : filtered.slice(1);
    if (
      inner.some(
        ([type, val]) => type === IDENT && val.toLowerCase() === 'alpha'
      )
    ) {
      return false;
    }
    const hasComma = inner.some(([type]) => type === COMMA);
    if (hasComma) {
      let depth = 0;
      let hasTopLevelSlash = false;
      for (const [type, val] of inner) {
        if (type === FUNC || type === OPEN_PAREN) {
          depth += 1;
        } else if (type === CLOSE_PAREN && depth > 0) {
          depth -= 1;
        } else if (depth === 0 && type === DELIM && val === '/') {
          hasTopLevelSlash = true;
          break;
        }
      }
      const lastToken = inner[inner.length - 1];
      if (hasTopLevelSlash || (lastToken && lastToken[0] === COMMA)) {
        return false;
      }
      const groups = splitTopLevel(inner, ([type]) => type === COMMA);
      if (
        groups.length !== CHANNEL_LEN &&
        groups.length !== CHANNEL_LEN_W_ALPHA
      ) {
        return false;
      }
      if (
        groups.some(
          group =>
            group.length === 0 ||
            group.some(
              ([type, val]) => type === IDENT && val.toLowerCase() === NONE
            )
        )
      ) {
        return false;
      }
      if (LEGACY_HSL.has(fnName)) {
        const hueGroup = groups[0]!;
        const hasHueMathFunc = hueGroup.some(
          ([type, val]) => type === FUNC && REG_FN_MATH_EXTEND.test(val)
        );
        if (!hasHueMathFunc) {
          if (hueGroup.length !== 1) {
            return false;
          }
          const [hueType, , , , hueDetail] = hueGroup[0] as [
            TokenType,
            string,
            unknown,
            unknown,
            { unit?: string } | undefined
          ];
          const isAngleDim =
            hueType === DIM &&
            Boolean(hueDetail?.unit) &&
            REG_ANGLE_UNIT.test(hueDetail!.unit!);
          if (hueType !== NUM && !isAngleDim) {
            return false;
          }
        }
        for (const group of groups.slice(1, CHANNEL_LEN)) {
          const hasMathFunc = group.some(
            ([type, val]) => type === FUNC && REG_FN_MATH_EXTEND.test(val)
          );
          if (hasMathFunc) {
            continue;
          }
          if (group.length !== 1 || group[0]?.[0] !== PERCENTAGE) {
            return false;
          }
        }
        if (groups.length === CHANNEL_LEN_W_ALPHA) {
          const alphaGroup = groups[3]!;
          const hasMathFunc = alphaGroup.some(
            ([type, val]) => type === FUNC && REG_FN_MATH_EXTEND.test(val)
          );
          if (!hasMathFunc) {
            const [alphaType] = alphaGroup[0] as [TokenType];
            if (
              alphaGroup.length !== 1 ||
              (alphaType !== NUM && alphaType !== PERCENTAGE)
            ) {
              return false;
            }
          }
        }
        return true;
      }
      let hasNumber = false;
      let hasPercent = false;
      for (const group of groups.slice(0, CHANNEL_LEN)) {
        const hasMathFunc = group.some(
          ([type, val]) => type === FUNC && REG_FN_MATH_EXTEND.test(val)
        );
        if (hasMathFunc) {
          continue;
        }
        if (group.length !== 1) {
          return false;
        }
        const [type, , , , detail] = group[0] as [
          TokenType,
          string,
          unknown,
          unknown,
          { unit?: string } | undefined
        ];
        if (type === NUM) {
          hasNumber = true;
        } else if (type === PERCENTAGE) {
          hasPercent = true;
        } else if (
          type === DIM &&
          detail &&
          !RELATIVE_LENGTH_UNITS.has(detail.unit as string)
        ) {
          return false;
        } else {
          return false;
        }
      }
      if (hasNumber && hasPercent) {
        return false;
      }
      if (groups.length === CHANNEL_LEN_W_ALPHA) {
        const alphaGroup = groups[3]!;
        const hasMathFunc = alphaGroup.some(
          ([type, val]) => type === FUNC && REG_FN_MATH_EXTEND.test(val)
        );
        if (!hasMathFunc) {
          if (alphaGroup.length !== 1) {
            return false;
          }
          const [alphaType] = alphaGroup[0] as [TokenType];
          if (alphaType !== NUM && alphaType !== PERCENTAGE) {
            return false;
          }
        }
      }
    }
  }
  return true;
};

/**
 * Validates a single channel or alpha token group inside a CSS `color()`
 * function call, allowing numbers, percentages, `none`, or math/variable
 * expressions while rejecting invalid units (such as angles) or identifiers.
 * @param group - Token slice representing one `color()` channel or alpha value.
 * @returns `true` if the token group is syntactically valid; otherwise `false`.
 */
export const isValidColorFuncChannelTokens = (group: CSSToken[]): boolean => {
  const tokens = group.filter(
    ([type]) => type !== W_SPACE && type !== COMMENT && type !== EOF
  );
  if (tokens.length === 0) {
    return false;
  }
  if (tokens.length === 1) {
    const [type, val] = tokens[0] as [TokenType, string];
    if (type === NUM || type === PERCENTAGE) {
      return true;
    }
    if (type === IDENT) {
      return val.toLowerCase() === NONE;
    }
    return false;
  }
  return tokens.some(
    ([type, val]) => type === FUNC && REG_FN_MATH_EXTEND.test(val)
  );
};

/**
 * Validates the top-level token syntax of a CSS `color()` function call
 * (`color(<space> <c1> <c2> <c3>[ / <alpha>])`) before serialization.
 * @param tokens - Tokenized CSS `color()` function expression to inspect.
 * @returns `true` if the token structure is syntactically valid; otherwise `false`.
 */
export const isValidColorFunctionTokens = (tokens: CSSToken[]): boolean => {
  if (!Array.isArray(tokens) || tokens.length === 0) {
    return false;
  }
  const withoutEof = tokens.filter(([type]) => type !== EOF);
  const nonTrivia = withoutEof.filter(
    ([type]) => type !== W_SPACE && type !== COMMENT
  );
  const first = nonTrivia[0] as [TokenType, string] | undefined;
  const last = nonTrivia[nonTrivia.length - 1];
  if (!first || first[0] !== FUNC || last?.[0] !== CLOSE_PAREN) {
    return false;
  }
  const innerTokens = withoutEof.slice(
    withoutEof.indexOf(first as CSSToken) + 1,
    withoutEof.indexOf(last as CSSToken)
  );
  if (innerTokens.some(([type]) => type === COMMA)) {
    return false;
  }
  const slashGroups = splitTopLevel(
    innerTokens,
    ([type, val]) => type === DELIM && val === '/'
  );
  if (slashGroups.length !== 1 && slashGroups.length !== 2) {
    return false;
  }
  const colorGroups = splitTopLevel(
    slashGroups[0] as CSSToken[],
    ([type]) => type === W_SPACE
  ).filter(g => g.some(([type]) => type !== W_SPACE && type !== COMMENT));
  // color space (1) + 3 color channels (3) = 4
  if (colorGroups.length !== CHANNEL_LEN + 1) {
    return false;
  }
  if (slashGroups.length === 2) {
    const alphaGroups = splitTopLevel(
      slashGroups[1] as CSSToken[],
      ([type]) => type === W_SPACE
    ).filter(g => g.some(([type]) => type !== W_SPACE && type !== COMMENT));
    if (alphaGroups.length !== 1) {
      return false;
    }
  }
  for (const channelGroup of colorGroups.slice(1)) {
    if (!isValidColorFuncChannelTokens(channelGroup)) {
      return false;
    }
  }
  if (slashGroups.length === 2) {
    const alphaGroups = splitTopLevel(
      slashGroups[1] as CSSToken[],
      ([type]) => type === W_SPACE
    ).filter(g => g.some(([type]) => type !== W_SPACE && type !== COMMENT));
    if (
      alphaGroups.length !== 1 ||
      !isValidColorFuncChannelTokens(alphaGroups[0] as CSSToken[])
    ) {
      return false;
    }
  }
  return true;
};

/**
 * Formats resolved color channels into a CSS color function string.
 * @param channels - The resolved color channels tuple.
 * @param preferLegacy - Whether to prefer comma-separated legacy syntax when
 *   no unresolved values are present.
 * @returns The formatted CSS color string.
 */
export const formatColorChannels = (
  channels: SpecifiedColorChannels,
  preferLegacy: boolean
): string => {
  const [rawCs, c1, c2, c3, alpha] = channels;
  const hasUnresolved =
    rawCs === 'srgb' ||
    [c1, c2, c3, alpha].some(
      v =>
        v === NONE || (isString(v) && hasUnresolvedValue(tokenize({ css: v })))
    );
  if (rawCs === 'srgb') {
    return alpha === 1
      ? `color(srgb ${c1} ${c2} ${c3})`
      : `color(srgb ${c1} ${c2} ${c3} / ${alpha})`;
  }
  if (preferLegacy && !hasUnresolved) {
    if (rawCs === 'rgb') {
      return alpha === 1
        ? `rgb(${c1}, ${c2}, ${c3})`
        : `rgba(${c1}, ${c2}, ${c3}, ${alpha})`;
    }
    if (rawCs === 'hsl') {
      return alpha === 1
        ? `hsl(${c1}, ${c2}, ${c3})`
        : `hsla(${c1}, ${c2}, ${c3}, ${alpha})`;
    }
  }
  return alpha === 1
    ? `${rawCs}(${c1} ${c2} ${c3})`
    : `${rawCs}(${c1} ${c2} ${c3} / ${alpha})`;
};

/**
 * Normalizes serialized color strings to standard CSS function notation.
 * @param value - The serialized color string to normalize.
 * @returns The normalized color string.
 */
export const normalizeColorString = (value: string): string => {
  if (value.startsWith('srgb(')) {
    return `color(${value}`;
  }
  return value;
};

/**
 * Converts an angle literal into degrees.
 * @param num - Numeric magnitude.
 * @param unit - Angle unit identifier.
 * @returns Degrees rounded to `HEX` precision.
 */
export const normalizeAngleToDeg = (num: number, unit: string): number => {
  const lowerUnit = unit.toLowerCase();
  let deg = num;
  if (lowerUnit === 'rad') {
    deg = (num * DEG_HALF) / Math.PI;
  } else if (lowerUnit === 'grad') {
    deg = num * GRAD_COEF;
  } else if (lowerUnit === 'turn') {
    deg = num * DEG;
  }
  return roundToPrecision(deg, HEX);
};

/**
 * Clamps a finite numeric color channel according to the target color space.
 * Non-finite numbers are returned unchanged.
 * @param colorSpace - Target color space identifier.
 * @param channelIndex - Zero-based index of the channel within the color space.
 * @param value - Numeric channel value to clamp.
 * @returns The clamped numeric channel value.
 */
export const clampNumericChannel = (
  colorSpace: string,
  channelIndex: number,
  value: number
): number => {
  if (!Number.isFinite(value)) {
    return value;
  }
  switch (colorSpace) {
    case 'hsl':
      return channelIndex === 1 ? Math.min(Math.max(value, 0), MAX_PCT) : value;
    case 'hwb':
      return channelIndex === 1 || channelIndex === 2
        ? Math.min(Math.max(value, 0), MAX_PCT)
        : value;
    case 'lab':
      return channelIndex === 0 ? Math.min(Math.max(value, 0), MAX_PCT) : value;
    case 'lch':
      if (channelIndex === 0) {
        return Math.min(Math.max(value, 0), MAX_PCT);
      }
      if (channelIndex === 1) {
        return Math.max(value, 0);
      }
      return value;
    case 'oklab':
    case 'oklch':
      if (channelIndex === 0) {
        return Math.min(Math.max(value, 0), 1);
      }
      if (channelIndex === 1) {
        return Math.max(value, 0);
      }
      return value;
    case 'rgb':
      return Math.min(Math.max(value, 0), MAX_RGB);
    default:
      return value;
  }
};

/**
 * Converts and clamps a percentage color channel string for the target color space.
 * @param colorSpace - Target color space identifier.
 * @param channelIndex - Zero-based index of the channel within the color space.
 * @param channel - Percentage string including the trailing `%`.
 * @returns The normalized channel value, or `null` if the percentage is not finite.
 */
export const resolvePercentChannel = (
  colorSpace: string,
  channelIndex: number,
  channel: string
): number | string | null => {
  const pct = Number(channel.replace(/%$/, ''));
  if (!Number.isFinite(pct)) {
    return null;
  }
  switch (colorSpace) {
    case 'hsl': {
      if (channelIndex === 1) {
        const clamped = Math.min(Math.max(pct, 0), MAX_PCT);
        return roundToPrecision(clamped, HEX);
      }
      if (channelIndex === 2) {
        return roundToPrecision(pct, HEX);
      }
      return `${roundToPrecision(pct, HEX)}%`;
    }
    case 'hwb': {
      if (channelIndex === 1 || channelIndex === 2) {
        const clamped = Math.min(Math.max(pct, 0), MAX_PCT);
        return roundToPrecision(clamped, HEX);
      }
      return `${roundToPrecision(pct, HEX)}%`;
    }
    case 'lab': {
      if (channelIndex === 1 || channelIndex === 2) {
        const ab = (pct * LAB_MAX_AB) / MAX_PCT;
        return roundToPrecision(ab, HEX);
      }
      return `${roundToPrecision(pct, HEX)}%`;
    }
    case 'lch': {
      if (channelIndex === 1) {
        const c = Math.max((pct * LCH_MAX_C) / MAX_PCT, 0);
        return roundToPrecision(c, HEX);
      }
      return `${roundToPrecision(pct, HEX)}%`;
    }
    case 'oklab': {
      if (channelIndex === 1) {
        const c = Math.max((pct * OKLAB_MAX_A) / MAX_PCT, 0);
        return roundToPrecision(c, HEX);
      }
      return `${roundToPrecision(pct, HEX)}%`;
    }
    case 'oklch': {
      if (channelIndex === 0) {
        const l = Math.min(Math.max(pct / MAX_PCT, 0), 1);
        return roundToPrecision(l, HEX);
      }
      if (channelIndex === 1) {
        const c = Math.max((pct * OKLCH_MAX_C) / MAX_PCT, 0);
        return roundToPrecision(c, HEX);
      }
      return `${roundToPrecision(pct, HEX)}%`;
    }
    case 'rgb': {
      if (pct <= 0) {
        return 0;
      }
      if (pct >= MAX_PCT) {
        return MAX_RGB;
      }
      return roundToPrecision((pct * MAX_RGB) / MAX_PCT, HEX);
    }
    default: {
      return roundToPrecision(pct / MAX_PCT, HEX);
    }
  }
};

/**
 * Resolves a single color channel token into its specified representation.
 * @param colorSpace - Target color space identifier.
 * @param channelIndex - Zero-based index of the channel within the color space.
 * @param channel - Raw channel value to normalize.
 * @returns The resolved channel value, or `null` if invalid.
 */
export const resolveColorChannel = (
  colorSpace: string,
  channelIndex: number,
  channel: string
): number | string | null => {
  const numChannel = Number(channel);
  if (!Number.isNaN(numChannel)) {
    return clampNumericChannel(colorSpace, channelIndex, numChannel);
  }
  if (!isString(channel)) {
    return null;
  }
  if (REG_NONE.test(channel)) {
    return NONE;
  }
  if (channel.endsWith('%')) {
    return resolvePercentChannel(colorSpace, channelIndex, channel);
  }
  const channelTokens = tokenize({ css: channel });
  const hasAngleDim = channelTokens.some(
    ([type, , , , detail]) =>
      type === DIM && detail?.unit && REG_ANGLE_UNIT.test(detail.unit)
  );
  if (hasAngleDim && (colorSpace === 'lab' || colorSpace === 'oklab')) {
    return null;
  }
  const hasCalcOrMathFn = channelTokens.some(
    ([type, val]) => type === FUNC && REG_FN_MATH_EXTEND.test(val)
  );
  const hasMathOp = channelTokens.some(
    ([type, val]) => type === DELIM && REG_OPERATOR.test(val)
  );
  if (!hasCalcOrMathFn && !hasMathOp) {
    const isHueChannel =
      (COLOR_SPACE_HSL.has(colorSpace) && channelIndex === 0) ||
      (COLOR_SPACE_LCH.has(colorSpace) && channelIndex === 2);
    if (isHueChannel) {
      const angleMatch = REG_ANGLE.exec(channel.trim());
      if (angleMatch) {
        const [, rawNum, rawUnit] = angleMatch;
        return normalizeAngleToDeg(Number(rawNum), rawUnit as string);
      }
    }
    return channel;
  }
  if (hasInvalidMathExpression(channelTokens)) {
    return null;
  }
  const resolvedChannel = resolveCalcFromTokens(channelTokens, {
    format: VAL_SPEC
  });
  if (colorSpace === 'rgb' && REG_CALC_NONE.test(resolvedChannel)) {
    return 0;
  }
  return resolvedChannel;
};

/**
 * Normalizes an alpha channel value into a clamped number, `none` keyword,
 * or resolved `calc()` string.
 * @param alphaValue - Raw alpha value to normalize.
 * @returns The normalized alpha value, or `null` if invalid.
 */
export const resolveAlphaChannel = (
  alphaValue: string | number
): number | string | null => {
  const numAlpha = Number(alphaValue);
  if (!Number.isNaN(numAlpha)) {
    if (Number.isFinite(numAlpha)) {
      return roundToPrecision(Math.min(Math.max(numAlpha, 0), 1), HEX);
    }
    return numAlpha === Number.POSITIVE_INFINITY ? 1 : 0;
  }
  const strAlpha = `${alphaValue}`;
  if (REG_NONE.test(strAlpha)) {
    return NONE;
  }
  if (strAlpha.endsWith('%')) {
    const pct = Number(strAlpha.replace(/%$/, ''));
    if (!Number.isFinite(pct)) {
      return null;
    }
    return pct / MAX_PCT;
  }
  const channelTokens = tokenize({ css: strAlpha });
  const nonTriviaTokens = channelTokens.filter(
    ([type]) => type !== W_SPACE && type !== COMMENT && type !== EOF
  );
  if (
    nonTriviaTokens.length === 1 &&
    nonTriviaTokens[0]?.[0] === IDENT &&
    nonTriviaTokens[0]?.[1].toLowerCase() !== NONE
  ) {
    return null;
  }
  if (hasInvalidMathExpression(channelTokens)) {
    return null;
  }
  const resolvedChannel = resolveCalcFromTokens(channelTokens, {
    format: VAL_SPEC
  });
  return REG_CALC_NONE.test(resolvedChannel) ? 0 : resolvedChannel;
};

/**
 * Generates specified color channels from items.
 * @param colorSpace - Target color space identifier.
 * @param colorChannels - The color channels.
 * @param alphaValue - The alpha value.
 * @returns The generated specified color channels.
 */
export const generateSpecifiedColorChannels = (
  colorSpace: string,
  colorChannels: string[],
  alphaValue: string | number
): SpecifiedColorChannels | null => {
  const channels: (string | number)[] = [colorSpace];
  for (let i = 0; i < colorChannels.length; i++) {
    const channel = colorChannels[i] as string;
    const resolved = resolveColorChannel(colorSpace, i, channel);
    if (resolved === null) {
      return null;
    }
    channels.push(resolved);
  }
  const resolvedAlpha = resolveAlphaChannel(alphaValue);
  if (resolvedAlpha === null) {
    return null;
  }
  channels.push(resolvedAlpha);
  return channels as SpecifiedColorChannels;
};

/**
 * Concatenates token values in a group into a trimmed CSS string.
 * @param group - Token slice representing a channel or expression.
 * @returns The trimmed string representation of the token group.
 */
export const stringifyGroup = (group: CSSToken[]): string =>
  group
    .map(([, val]) => val)
    .join('')
    .trim();

/**
 * Resolves a CSS color function token stream into specified color channels
 * using space-separated or legacy comma-separated fallback parsing.
 * @param tokens - Tokenized CSS color function to resolve.
 * @returns The resolved color channels tuple, or `null` if parsing fails.
 */
export const resolveSpecifiedColorValueFallback = (
  tokens: CSSToken[]
): SpecifiedColorChannels | null => {
  if (!Array.isArray(tokens) || tokens.length === 0) {
    return null;
  }
  const withoutEof = tokens.filter(([type]) => type !== EOF);
  const nonTrivia = withoutEof.filter(
    ([type]) => type !== W_SPACE && type !== COMMENT
  );
  const first = nonTrivia[0] as [TokenType, string] | undefined;
  if (!first || first[0] !== FUNC) {
    return null;
  }
  const func = first[1].toLowerCase();
  const colorSpace = COLOR_FUNCTION.get(func);
  if (!colorSpace) {
    return null;
  }
  const firstFuncIndex = withoutEof.indexOf(first as CSSToken);
  const lastNonTrivia = nonTrivia[nonTrivia.length - 1];
  const hasCloseParen = lastNonTrivia?.[0] === CLOSE_PAREN;
  const innerTokens = withoutEof.slice(
    firstFuncIndex + 1,
    hasCloseParen ? withoutEof.indexOf(lastNonTrivia as CSSToken) : undefined
  );
  if (!innerTokens.length) {
    return null;
  }
  const hasComma = innerTokens.some(([type]) => type === COMMA);
  if (hasComma) {
    if (colorSpace !== 'rgb' && colorSpace !== 'hsl') {
      return null;
    }
    if (
      (colorSpace === 'rgb' || colorSpace === 'hsl') &&
      !isValidLegacyRgb(tokens)
    ) {
      return null;
    }
    const commaGroups = splitTopLevel(innerTokens, ([type]) => type === COMMA);
    const [c1, c2, c3, alpha] = commaGroups.map(stringifyGroup) as [
      string,
      string,
      string,
      string
    ];
    return generateSpecifiedColorChannels(colorSpace, [c1, c2, c3], alpha ?? 1);
  }
  const slashGroups = splitTopLevel(
    innerTokens,
    ([type, val]) => type === DELIM && val === '/'
  );
  if (slashGroups.length !== 1 && slashGroups.length !== 2) {
    return null;
  }
  const colorTokens = slashGroups[0] as CSSToken[];
  const alphaTokens = slashGroups[1];
  const spaceGroups = splitTopLevel(
    colorTokens,
    ([type]) => type === W_SPACE
  ).filter(group =>
    group.some(([type]) => type !== W_SPACE && type !== COMMENT)
  );
  if (spaceGroups.length !== CHANNEL_LEN) {
    return null;
  }
  const spaceParts = spaceGroups.map(stringifyGroup);
  const alphaValue = alphaTokens ? stringifyGroup(alphaTokens) : 1;
  return generateSpecifiedColorChannels(colorSpace, spaceParts, alphaValue);
};

/**
 * Resolves a CSS specified color value into its color channel representation.
 * @param value - The CSS color value string to resolve.
 * @param opt - The resolution options.
 * @returns The resolved color channels array, a string representation.
 */
export const resolveSpecifiedColorValue = (
  value: string,
  opt: Options = {}
): SpecifiedColorChannels | string => {
  if (!isString(value)) {
    return '';
  }
  value = value.trim();
  if (!value) {
    return '';
  }
  const options = {
    ...opt,
    format: VAL_SPEC
  };
  const cacheKey: string = createCacheKey(
    {
      namespace: NAMESPACE,
      name: 'resolveSpecifiedColorValue',
      value
    },
    options
  );
  const cachedResult = getCache(cacheKey);
  if (cachedResult !== false) {
    const { item } = cachedResult;
    if (Array.isArray(item)) {
      return [...item] as SpecifiedColorChannels;
    }
    return item as string;
  }
  const tokens = tokenize({ css: value });
  const firstToken = tokens.find(
    ([type]) => type !== W_SPACE && type !== COMMENT && type !== EOF
  ) as [TokenType, string] | undefined;
  const fnName =
    firstToken?.[0] === FUNC ? firstToken[1].slice(0, -1).toLowerCase() : '';
  const isLegacyFunc = LEGACY_COLOR_FUNCS.has(fnName);
  const hasInvalidAlphaIdent =
    isLegacyFunc &&
    tokens.some(
      ([type, val]) => type === IDENT && val.toLowerCase() === 'alpha'
    );
  const canSerialize =
    !hasInvalidAlphaIdent &&
    (isLegacyFunc
      ? isValidLegacyRgb(tokens)
      : !hasNonFiniteCalc(tokens) && !hasPreservedCalc(tokens));
  if (canSerialize) {
    const serializedValue = serializeColorValue(value, options);
    if (serializedValue) {
      const normalized = isString(serializedValue)
        ? normalizeColorString(serializedValue)
        : serializedValue;
      setCache(cacheKey, normalized);
      if (isString(normalized)) {
        return normalized;
      }
      return [...normalized] as SpecifiedColorChannels;
    }
  }
  const channels = resolveSpecifiedColorValueFallback(tokens);
  if (!channels) {
    setCache(cacheKey, '');
    return '';
  }
  setCache(cacheKey, channels);
  return [...channels] as SpecifiedColorChannels;
};

/**
 * Resolves a generic color() CSS function value.
 * @param value - The color function value string to resolve.
 * @param opt - The resolution options.
 * @returns The resolved color channels array, an empty string.
 */
export const resolveSpecifiedColorFunc = (
  value: string,
  opt: Options = {}
): SpecifiedColorChannels | string => {
  if (!isString(value)) {
    return '';
  }
  value = value.trim();
  if (!value) {
    return '';
  }
  const options = {
    ...opt,
    format: VAL_SPEC
  };
  const cacheKey: string = createCacheKey(
    {
      namespace: NAMESPACE,
      name: 'resolveSpecifiedColorFunc',
      value
    },
    options
  );
  const cachedResult = getCache(cacheKey);
  if (cachedResult !== false) {
    const { item } = cachedResult;
    if (Array.isArray(item)) {
      return [...item] as SpecifiedColorChannels;
    }
    return item as string;
  }
  const tokens = tokenize({ css: value });
  if (!isValidColorFunctionTokens(tokens)) {
    setCache(cacheKey, '');
    return '';
  }
  if (!hasNonFiniteCalc(tokens) && !hasPreservedCalc(tokens)) {
    const serializedValue = serializeColorValue(value, options);
    if (serializedValue) {
      setCache(cacheKey, serializedValue);
      return [...serializedValue] as SpecifiedColorChannels;
    }
  }
  const innerValue = value.replace(REG_FN_COLOR, '').replace(/\)$/, '');
  const innerValues = splitValue(innerValue);
  const [colorSpace, c1, c2, c3, , alpha] = innerValues;
  if (!colorSpace || !REG_CS_FN_COLOR.test(colorSpace) || !c1 || !c2 || !c3) {
    setCache(cacheKey, '');
    return '';
  }
  let normalizedSpace = colorSpace.toLowerCase();
  if (normalizedSpace === 'xyz') {
    normalizedSpace = 'xyz-d65';
  }
  const channels = generateSpecifiedColorChannels(
    normalizedSpace,
    [c1, c2, c3],
    alpha ?? 1
  );
  if (!channels) {
    setCache(cacheKey, '');
    return '';
  }
  setCache(cacheKey, channels);
  return [...channels] as SpecifiedColorChannels;
};

/**
 * Resolves a CSS specified color value.
 * @param value - The CSS color string to resolve.
 * @param opt - The resolution options.
 * @returns The resolved color string.
 */
export const resolveSpecifiedValue = (
  value: string,
  opt: Options = {}
): string => {
  if (!isString(value)) {
    return '';
  }
  value = value.trim();
  if (!value) {
    return '';
  }
  const options = {
    ...opt,
    colorScheme: opt.colorScheme ?? 'normal',
    currentColor: opt.currentColor ?? '',
    format: VAL_SPEC,
    nullable: false
  };
  const cacheKey: string = createCacheKey(
    {
      namespace: NAMESPACE,
      name: 'resolveSpecifiedValue',
      value
    },
    options
  );
  const cachedResult = getCache(cacheKey);
  if (cachedResult !== false) {
    return cachedResult.item as string;
  }
  // var()
  if (REG_FN_VAR.test(value)) {
    const resolvedValue = resolveVar(value, options);
    if (!resolvedValue) {
      setCache(cacheKey, '');
      return '';
    }
    setCache(cacheKey, resolvedValue);
    return resolvedValue;
  }
  // color-mix()
  if (REG_FN_MIX.test(value)) {
    const resolvedValue = resolveColorMix(
      value,
      resolveSpecifiedValue,
      options
    );
    const res = resolvedValue ? (resolvedValue as string) : '';
    setCache(cacheKey, res);
    return res;
  }
  // Relative color
  if (REG_FN_REL.test(value)) {
    const resolvedValue = resolveRelativeColor(
      value,
      resolveSpecifiedValue,
      options
    );
    const res = resolvedValue || '';
    setCache(cacheKey, res);
    return res;
  }
  // color()
  if (REG_FN_COLOR.test(value)) {
    const resolvedValue = resolveSpecifiedColorFunc(value, options);
    let res = '';
    if (Array.isArray(resolvedValue)) {
      const [cs, c1, c2, c3, alpha] = resolvedValue as SpecifiedColorChannels;
      res =
        alpha === 1
          ? `color(${cs} ${c1} ${c2} ${c3})`
          : `color(${cs} ${c1} ${c2} ${c3} / ${alpha})`;
    }
    setCache(cacheKey, res);
    return res;
  }
  // alpha()
  if (REG_FN_ALPHA.test(value)) {
    const resolvedValue = resolveAlphaFunc(
      value,
      resolveSpecifiedValue,
      options
    );
    const res = resolvedValue || '';
    setCache(cacheKey, res);
    return res;
  }
  // contrast-color()
  if (REG_FN_CONTRAST.test(value)) {
    const colorPart = value
      .replace(REG_FN_CONTRAST, '')
      .replace(/\)$/, '')
      .trim();
    const resolvedColor = resolveSpecifiedValue(colorPart, options);
    const res = resolvedColor ? `contrast-color(${resolvedColor})` : '';
    setCache(cacheKey, res);
    return res;
  }
  // light-dark()
  if (REG_FN_LIGHT_DARK.test(value)) {
    const colorParts = splitValue(
      value.replace(REG_FN_LIGHT_DARK, '').replace(/\)$/, ''),
      {
        delimiter: ','
      } as SplitValueOptions
    );
    if (colorParts.length !== 2) {
      setCache(cacheKey, '');
      return '';
    }
    const [light, dark] = colorParts;
    // Invalid light-dark()
    if (!light || !isString(light) || !dark || !isString(dark)) {
      setCache(cacheKey, '');
      return '';
    }
    const lightColor = resolveSpecifiedValue(light, options);
    const darkColor = resolveSpecifiedValue(dark, options);
    const res =
      lightColor && darkColor ? `light-dark(${lightColor}, ${darkColor})` : '';
    setCache(cacheKey, res);
    return res;
  }
  // Other colors
  const resolvedValue = resolveSpecifiedColorValue(value, options);
  if (Array.isArray(resolvedValue)) {
    const [cs] = resolvedValue as SpecifiedColorChannels;
    const preferLegacy = cs === 'rgb' || cs === 'hsl';
    const res = formatColorChannels(resolvedValue, preferLegacy);
    setCache(cacheKey, res);
    return res;
  }
  const res = normalizeColorString(resolvedValue);
  setCache(cacheKey, res);
  return res;
};
