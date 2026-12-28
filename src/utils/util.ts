/**
 * Utility functions.
 */

import { ColorData, color as colorParser } from '@csstools/css-color-parser';
import {
  ComponentValue,
  isCommentNode,
  isFunctionNode,
  isTokenNode,
  isWhitespaceNode,
  parseComponentValue,
  parseListOfComponentValues
} from '@csstools/css-parser-algorithms';
import { TokenType, tokenize } from '@csstools/css-tokenizer';
import {
  ComputedColorChannels,
  Options,
  SpecifiedColorChannels,
  SplitValueOptions
} from '../typedef';
import { createCacheKey, getCache, setCache } from './cache';
import { isString } from './common';

/* Constants */
import {
  DEC,
  DOZ,
  EPSILON,
  FN_CALC,
  HEX,
  MAX_LENGTH,
  MAX_LENGTH_EXTEND,
  MAX_PCT,
  MAX_RGB,
  NONE,
  OCT,
  PPTH,
  VAL_MIX,
  VAL_SPEC
} from './constant';
const NAMESPACE = 'util';
const {
  CloseParen: PAREN_CLOSE,
  Comma: COMMA,
  Comment: COMMENT,
  Delim: DELIM,
  EOF,
  Function: FUNC,
  OpenParen: PAREN_OPEN,
  Whitespace: W_SPACE
} = TokenType;

/* Regular expressions */
const REG_COMMA = /^,$/;
const REG_DASHED_IDENT = /--[\w-]+/g;
const REG_FN_CALC = new RegExp(`^(?:${FN_CALC})\\($`, 'i');
const REG_FN_LEGACY_RGB = /^(?:hsla?|hwb|rgba?)\(/i;
const REG_INFINITY = /\b[+-]?infinity\b/i;
const REG_SLASH = /^\/$/;
const REG_WHITESPACE = /^\s+$/;

/* Absolute font size to pixel ratio */
const absoluteFontSize = new Map([
  ['xx-small', 9 / 16],
  ['x-small', 5 / 8],
  ['small', 13 / 16],
  ['medium', 1],
  ['large', 9 / 8],
  ['x-large', 3 / 2],
  ['xx-large', 2],
  ['xxx-large', 3]
]);

/* Relative font size to pixel ratio */
const relativeFontSize = new Map([
  ['smaller', 1 / 1.2],
  ['larger', 1.2]
]);

/* Absolute length to pixel ratio */
const absoluteLength = new Map([
  ['cm', 96 / 2.54],
  ['mm', 96 / 25.4],
  ['q', 96 / 101.6],
  ['in', 96],
  ['pc', 16],
  ['pt', 96 / 72],
  ['px', 1]
]);

/* Relative length to pixel ratio */
const relativeLength = new Map([
  ['rcap', 1],
  ['rch', 0.5],
  ['rem', 1],
  ['rex', 0.5],
  ['ric', 1],
  ['rlh', 1.2]
]);

/**
 * Gets the maximum length allowed based on options and extension flag.
 * @param [opt] - Configuration options
 * @param [extend] - Whether to extend the maximum length limit
 * @returns The maximum length value
 */
export const getMaxLength = (
  opt: Options = {},
  extend: boolean = false
): number => {
  const { maxLength } = opt;
  const max = extend ? MAX_LENGTH_EXTEND : MAX_LENGTH;
  if (
    Number.isInteger(maxLength) &&
    (maxLength as number) > 0 &&
    (maxLength as number) < max
  ) {
    return maxLength as number;
  }
  return max;
};

/**
 * Splits a CSS value string by a delimiter.
 * NOTE: Comments are stripped by default, but can be preserved if the delimiter is ',' or '/' and `preserveComment` is set to `true`.
 * @param value - The CSS value string to split
 * @param [opt] - Configuration options
 * @returns An array of splitted value strings
 */
export const splitValue = (
  value: string,
  opt: SplitValueOptions = {}
): string[] => {
  if (!isString(value)) {
    throw new TypeError(`${value} is not a string.`);
  }
  const str = value.trim();
  if (!str || str.length > MAX_LENGTH_EXTEND) {
    return [];
  }
  const { delimiter = ' ', preserveComment = false } = opt;
  const cacheKey: string = createCacheKey(
    {
      namespace: NAMESPACE,
      name: 'splitValue',
      value: str
    },
    { delimiter, preserveComment }
  );
  const cachedResult = getCache<string[]>(cacheKey);
  if (cachedResult) {
    return [...cachedResult.item];
  }
  let regDelimiter;
  switch (delimiter) {
    case ',': {
      regDelimiter = REG_COMMA;
      break;
    }
    case '/': {
      regDelimiter = REG_SLASH;
      break;
    }
    default: {
      regDelimiter = REG_WHITESPACE;
    }
  }
  const tokens = tokenize({ css: str });
  let nest = 0;
  let currentStr = '';
  const res: string[] = [];
  for (const [type, val] of tokens) {
    switch (type) {
      case COMMA:
      case DELIM: {
        if (nest === 0 && regDelimiter.test(val)) {
          res.push(currentStr.trim());
          currentStr = '';
        } else {
          currentStr += val;
        }
        break;
      }
      case COMMENT: {
        if (preserveComment && (delimiter === ',' || delimiter === '/')) {
          currentStr += val;
        }
        break;
      }
      case FUNC:
      case PAREN_OPEN: {
        currentStr += val;
        nest++;
        break;
      }
      case PAREN_CLOSE: {
        currentStr += val;
        nest--;
        break;
      }
      case W_SPACE: {
        if (regDelimiter.test(val)) {
          if (nest === 0) {
            if (currentStr) {
              res.push(currentStr.trim());
              currentStr = '';
            }
          } else {
            currentStr += ' ';
          }
        } else if (!currentStr.endsWith(' ')) {
          currentStr += ' ';
        }
        break;
      }
      default: {
        if (type === EOF) {
          res.push(currentStr.trim());
          currentStr = '';
        } else {
          currentStr += val;
        }
      }
    }
  }
  setCache(cacheKey, res);
  return [...res];
};

/**
 * Extracts dashed-ident tokens from a CSS value string.
 * @param value - The CSS value string to inspect
 * @returns An array of unique dashed-ident tokens
 */
export const extractDashedIdent = (value: string): string[] => {
  if (!isString(value)) {
    throw new TypeError(`${value} is not a string.`);
  }
  const str = value.trim();
  if (!str) {
    return [];
  }
  const cacheKey: string = createCacheKey({
    namespace: NAMESPACE,
    name: 'extractDashedIdent',
    value: str
  });
  const cachedResult = getCache<string[]>(cacheKey);
  if (cachedResult) {
    return [...cachedResult.item];
  }
  const matches = str.match(REG_DASHED_IDENT);
  const res = matches ? [...new Set(matches)] : [];
  setCache(cacheKey, res);
  return [...res];
};

/**
 * Rounds a numeric value to a specified precision bit level.
 * @param value - The numeric value to round
 * @param bit - The precision bit configuration
 * @returns The rounded numeric value
 */
export const roundToPrecision = (value: number, bit: number = 0): number => {
  if (!Number.isFinite(value)) {
    throw new TypeError(`${value} is not a finite number.`);
  }
  if (!Number.isFinite(bit)) {
    throw new TypeError(`${bit} is not a finite number.`);
  }
  if (bit < 0 || bit > HEX) {
    throw new RangeError(`${bit} is not between 0 and ${HEX}.`);
  }
  const adjustedValue = value + (value % 1 === 0 ? 0 : EPSILON);
  if (bit === 0) {
    return Math.round(adjustedValue);
  }
  switch (bit) {
    case DOZ: {
      return parseFloat(adjustedValue.toPrecision(5));
    }
    case DEC: {
      return parseFloat(adjustedValue.toPrecision(4));
    }
    case OCT: {
      return parseFloat(adjustedValue.toPrecision(3));
    }
    case HEX:
    default: {
      return parseFloat(adjustedValue.toPrecision(6));
    }
  }
};

/**
 * Resolves a length or font size to its equivalent value in pixels.
 * @param value - The numeric value or string identifier to resolve
 * @param unit - The unit of the length
 * @param [opt] - Configuration options
 * @returns The resolved pixel value, or NaN on failure
 */
export const resolveLengthInPixels = (
  value: number | string,
  unit: string | undefined,
  opt: Options = {}
): number => {
  const { dimension = {} } = opt;
  const { callback, em, rem, vh, vw } = dimension;
  if (isString(value)) {
    const str = value.toLowerCase().trim();
    const maxLength = getMaxLength(opt);
    if (str.length > maxLength) {
      return Number.NaN;
    }
    const ratio = absoluteFontSize.get(str);
    if (ratio !== undefined && typeof rem === 'number') {
      return ratio * rem;
    }
    const relRatio = relativeFontSize.get(str);
    if (relRatio !== undefined && typeof em === 'number') {
      return relRatio * em;
    }
    return Number.NaN;
  }
  if (Number.isFinite(value) && unit) {
    const u = unit.toLowerCase();
    if (Object.hasOwn(dimension, u)) {
      const dimVal = dimension[u];
      return typeof dimVal === 'number'
        ? (value as number) * dimVal
        : Number.NaN;
    }
    if (typeof callback === 'function') {
      const cbVal = callback(u);
      return typeof cbVal === 'number' ? (value as number) * cbVal : Number.NaN;
    }
    const absRatio = absoluteLength.get(u);
    if (absRatio !== undefined) {
      return (value as number) * absRatio;
    }
    const relRatio = relativeLength.get(u);
    if (relRatio !== undefined && typeof rem === 'number') {
      return (value as number) * relRatio * rem;
    }
    const rUnitRatio = relativeLength.get(`r${u}`);
    if (rUnitRatio !== undefined && typeof em === 'number') {
      return (value as number) * rUnitRatio * em;
    }
    switch (u) {
      case 'vb': {
        return typeof vh === 'number' ? (value as number) * vh : Number.NaN;
      }
      case 'vi': {
        return typeof vw === 'number' ? (value as number) * vw : Number.NaN;
      }
      case 'vmax': {
        return typeof vh === 'number' && typeof vw === 'number'
          ? (value as number) * Math.max(vh, vw)
          : Number.NaN;
      }
      case 'vmin': {
        return typeof vh === 'number' && typeof vw === 'number'
          ? (value as number) * Math.min(vh, vw)
          : Number.NaN;
      }
      default:
    }
  }
  // Unsupported or invalid value
  return Number.NaN;
};

/**
 * Converts a numeric value to a two-digit hexadecimal string.
 * @param value - The numeric value to convert
 * @returns The resulting hexadecimal string
 */
export const numberToHexString = (value: number): string => {
  if (!Number.isFinite(value)) {
    throw new TypeError(`${value} is not a number.`);
  }
  const rounded = Math.round(value);
  if (rounded < 0 || rounded > MAX_RGB) {
    throw new RangeError(`${rounded} is not between 0 and ${MAX_RGB}.`);
  }
  const hex = rounded.toString(HEX);
  if (hex.length === 1) {
    return `0${hex}`;
  }
  return hex;
};

/**
 * Parses a hexadecimal alpha string into a normalized number between 0 and 1.
 * @param value - The hexadecimal alpha string to parse
 * @returns The normalized alpha value (0 to 1)
 */
export const parseHexAlpha = (value: string): number => {
  if (!isString(value)) {
    throw new TypeError(`${value} is not a string.`);
  }
  const alpha = parseInt(value.trim(), HEX);
  if (Number.isNaN(alpha)) {
    throw new SyntaxError(`Invalid property value: ${value}`);
  }
  if (alpha <= 0) {
    return 0;
  }
  if (alpha >= MAX_RGB) {
    return 1;
  }
  for (let p = 0; p <= MAX_PCT; p++) {
    if (Math.round((p * MAX_RGB) / MAX_PCT) === alpha) {
      return p / MAX_PCT;
    }
  }
  return Math.round(alpha / MAX_RGB / PPTH) * PPTH;
};

/**
 * Checks whether a component values contains division by zero inside calc().
 * @param values - The array of component value.
 * @returns `true` if a zero-divisor expression is found, otherwise `false`.
 */
export const hasZeroDivisionInCalc = (
  values: Array<ComponentValue>
): boolean => {
  for (let i = 0; i < values.length; i++) {
    const node = values[i];
    if (isFunctionNode(node)) {
      const [, innerName] = node.name;
      if (REG_FN_CALC.test(innerName) && hasZeroDivisionInCalc(node.value)) {
        return true;
      }
      continue;
    }
    if (
      isTokenNode(node) &&
      node.value[0] === TokenType.Delim &&
      node.value[1] === '/'
    ) {
      let prev = values[i - 1];
      let next = values[i + 1];
      if (prev && isWhitespaceNode(prev)) {
        prev = values[i - 2];
      }
      if (next && isWhitespaceNode(next)) {
        next = values[i + 2];
      }
      if (
        prev &&
        next &&
        isTokenNode(prev) &&
        isTokenNode(next) &&
        prev.value[0] === TokenType.Number &&
        next.value[0] === TokenType.Number &&
        Number(next.value[1]) === 0
      ) {
        return true;
      }
    }
  }
  return false;
};

/**
 * Parses a CSS color string generically into color data.
 * @param value - The CSS color value string
 * @param [opt] - Configuration options
 * @returns The parsed color data object, or null if invalid
 */
export const parseColorGeneric = (
  value: string,
  opt: Options = {}
): ColorData | null => {
  const { format } = opt;
  const tokens = tokenize({ css: value });
  let componentValue = parseComponentValue(tokens);
  if (!componentValue) {
    const newTokens = [];
    for (const token of tokens) {
      const [type] = token;
      if (type !== COMMENT) {
        newTokens.push(token);
      }
    }
    componentValue = parseComponentValue(newTokens);
    if (!componentValue) {
      return null;
    }
  }
  // Abort and return early when calc() must be preserved, since subsequent
  // colorParser() consumes calc(NaN) and calc(infinity).
  if (format === VAL_SPEC && isFunctionNode(componentValue)) {
    const [, funcName] = componentValue.name;
    if (funcName && !REG_FN_LEGACY_RGB.test(funcName)) {
      for (const node of componentValue.value) {
        if (isFunctionNode(node)) {
          if (hasZeroDivisionInCalc(node.value)) {
            return null;
          }
          for (const innerNode of node.value) {
            if (isTokenNode(innerNode)) {
              const [type, value] = innerNode.value;
              if (
                type === 'ident-token' &&
                (value === 'NaN' || REG_INFINITY.test(value))
              ) {
                return null;
              }
            }
          }
        }
      }
    }
  }
  const parsed = colorParser(componentValue);
  if (!parsed) {
    return null;
  }
  return parsed;
};

/**
 * Parses a single color channel value (`number`, `none`, or percentage string)
 * into a finite number.
 * @param value - The channel value to parse
 * @returns The parsed finite numeric value, or 0 on fallback
 */
export const parseChannelValue = (value: number | string): number => {
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : 0;
  }
  const trimmed = value.trim();
  if (!trimmed || trimmed.toLowerCase() === NONE) {
    return 0;
  }
  if (trimmed.endsWith('%')) {
    const num = Number(trimmed.slice(0, -1));
    return Number.isFinite(num) ? num : 0;
  }
  const num = Number(trimmed);
  return Number.isFinite(num) ? num : 0;
};

/**
 * Normalizes color channels for hex / hexAlpha conversion,
 * resolving `none` and percentage strings into finite numbers.
 * @param channels - The specified color channels
 * @returns The normalized numeric color channels
 */
export const normalizeHexColorChannels = (
  channels: SpecifiedColorChannels
): ComputedColorChannels => {
  const [cs, c1, c2, c3, c4] = channels;
  return [
    cs,
    parseChannelValue(c1),
    parseChannelValue(c2),
    parseChannelValue(c3),
    parseChannelValue(c4)
  ];
};

/**
 * Normalizes specified color channels `none` to 0.
 * @param channels - The specified color channels
 * @returns - The normalized color channels
 */
export const normalizeColorChannels = (
  channels: SpecifiedColorChannels
): ComputedColorChannels => {
  const [cs, c1, c2, c3, c4] = channels;
  return [
    cs,
    c1 === NONE ? 0 : (c1 as number),
    c2 === NONE ? 0 : (c2 as number),
    c3 === NONE ? 0 : (c3 as number),
    c4 === NONE ? 0 : (c4 as number)
  ];
};

/**
 * Resolves an invalid color value according to the output format and nullability.
 * @param format - The output format
 * @param nullable - Whether the value can be null
 * @param stringify - Whether to stringify value
 * @returns The resolved fallback value
 */
export const resolveInvalidColorValue = (
  format: string,
  nullable: boolean = false,
  stringify: boolean = false
): SpecifiedColorChannels | string | null => {
  switch (format) {
    case 'hex':
    case 'hexAlpha':
    case 'hsl':
    case 'hwb':
    case VAL_MIX: {
      return null;
    }
    case VAL_SPEC: {
      return '';
    }
    default: {
      if (nullable) {
        return null;
      }
      if (stringify) {
        return 'color(srgb none none none / none)';
      }
      return ['srgb', NONE, NONE, NONE, NONE];
    }
  }
};

/**
 * Parses a CSS string into an array of component parts.
 * @param css - The CSS string to parse
 * @returns An array of component part strings
 */
export const parseComponents = (css: string): string[] => {
  const components = parseListOfComponentValues(tokenize({ css }));
  const parts: string[] = [];
  for (const component of components) {
    if (!isCommentNode(component) && !isWhitespaceNode(component)) {
      parts.push(component.toString().trim());
    }
  }
  return parts;
};
