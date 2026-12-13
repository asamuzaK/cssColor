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
import { CS_RGB, CS_XYZ, HEX, NONE, TRIA, VAL_SPEC } from '../utils/constant';
const NAMESPACE = 'specified-relative-color';
const {
  Comment: COMMENT,
  Function: FUNC,
  Ident: IDENT,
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
  ['rgba', ['r', 'g', 'b', 'alpha']]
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

/* Regular expressions */
const REG_CS_FN_COLOR = new RegExp(`^(?:${CS_RGB}|${CS_XYZ})$`, 'i');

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
 * @returns True if relative color channels are valid, otherwise false.
 */
export const checkChannelTokens = (
  tokens: CSSToken[],
  colorSpace: string
): boolean => {
  const channels = COLOR_CHANNELS.get(colorSpace);
  if (!channels) {
    return false;
  }
  for (let i = 0; i < tokens.length; i++) {
    const [type, value] = tokens[i] as [TokenType, string];
    if (type === IDENT) {
      if (value === NONE || value === 'alpha') {
        continue;
      } else if (!channels.includes(value)) {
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
  let colorSpace;
  if (colorFn === 'color(') {
    const value = restValue.shift();
    if (value && REG_CS_FN_COLOR.test(value)) {
      colorSpace = value;
    }
  } else if (COLOR_FUNCTIONS.has(colorFn)) {
    colorSpace = colorFn.replace(/\($/, '');
  }
  if (!colorSpace || !fromColor || restValue.length < TRIA) {
    return null;
  }
  const [c1, c2, c3, , c4] = restValue;
  return {
    colorFn,
    colorSpace,
    fromColor,
    toChannels: [c1, c2, c3, c4 ?? 1] as NumStrColorChannels
  };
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
  const channels = [];
  for (const channel of toChannels) {
    const numChannel = Number(channel);
    if (!Number.isNaN(numChannel)) {
      if (Number.isFinite(numChannel)) {
        channels.push(roundToPrecision(numChannel, HEX));
      } else {
        channels.push(numChannel);
      }
    } else if (isString(channel)) {
      const channelTokens = tokenize({ css: channel });
      if (!checkChannelTokens(channelTokens, colorSpace)) {
        return null;
      }
      const resolvedChannel = resolveCalcFromTokens(channelTokens, {
        format: VAL_SPEC
      });
      channels.push(resolvedChannel);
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
  const { colorFn, colorSpace, fromColor, toChannels } = parsedTokens;
  const options = {
    ...opt,
    format: VAL_SPEC
  };
  const resolvedFromColor = resolver(fromColor, options);
  if (!resolvedFromColor) {
    return null;
  }
  const channels = resolveRelativeChannels(
    toChannels,
    colorFn === 'color(' ? 'color' : colorSpace
  );
  if (!channels) {
    return null;
  }
  const [c1, c2, c3, alpha] = channels;
  const colorPart = `${colorFn}from ${resolvedFromColor}`;
  if (colorFn === 'color(') {
    if (alpha === 1) {
      return `${colorPart} ${colorSpace} ${c1} ${c2} ${c3})`;
    }
    return `${colorPart} ${colorSpace} ${c1} ${c2} ${c3} / ${alpha})`;
  }
  if (alpha === 1) {
    return `${colorPart} ${c1} ${c2} ${c3})`;
  }
  return `${colorPart} ${c1} ${c2} ${c3} / ${alpha})`;
};

/**
 * Resolves a CSS relative color value.
 * @param value - The CSS relative color string to resolve.
 * @param resolver - The color resolver function.
 * @param opt - The resolution options.
 * @returns The resolved color string, or null if resolution fails.
 */
export function resolveRelativeColor(
  value: string,
  resolver: (v: string, o?: Options) => string,
  opt: Options = {}
): string | null {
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
    return cachedResult.item as string | null;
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
}
