/**
 * CSS alpha() color function utilities for specifiedValue.
 */

import { CSSToken, TokenType, tokenize } from '@csstools/css-tokenizer';
import { Options } from '../typedef';
import { createCacheKey, getCache, setCache } from '../utils/cache';
import { isString } from '../utils/common';
import { resolveCalcFromTokens } from '../utils/css-calc-var';
import { splitValue } from '../utils/util';

/* Constants */
import { NONE, VAL_SPEC } from '../utils/constant';
const NAMESPACE = 'specified-alpha';
const { Ident: IDENT } = TokenType;

/* Regular expressions */
const REG_FN_ALPHA = /^alpha\(/i;

/**
 * Checks whether the CSS tokens match alpha channels.
 * @param tokens - The CSS tokens to check.
 * @returns True if alpha channels are valid, otherwise false.
 */
export const checkAlphaTokens = (tokens: CSSToken[]): boolean => {
  for (let i = 0; i < tokens.length; i++) {
    const [type, value] = tokens[i] as [TokenType, string];
    if (type === IDENT) {
      if (value === NONE || value === 'alpha') {
        continue;
      } else {
        return false;
      }
    }
  }
  return true;
};

/**
 * Parses a CSS alpha function.
 * @param value - The CSS alpha() string to parse.
 * @returns - The parsed alpha function components, [color, alpha].
 */
export const parseAlphaFunc = (value: string): string[] | null => {
  const innerValue = value.replace(REG_FN_ALPHA, '').replace(/\)$/, '');
  const innerParts = splitValue(innerValue, { delimiter: '/' });
  if (innerParts.length !== 2) {
    return null;
  }
  const [colorPart, alphaPart] = innerParts;
  if (!colorPart || !alphaPart) {
    return null;
  }
  const colorParts = splitValue(colorPart);
  if (colorParts.length !== 2) {
    return null;
  }
  const [fromKey, fromColor] = colorParts as [string, string];
  if (fromKey.toLowerCase() !== 'from') {
    return null;
  }
  const alphaParts = splitValue(alphaPart);
  if (alphaParts.length !== 1) {
    return null;
  }
  const [alphaValue] = alphaParts as [string];
  const isAlpha = checkAlphaTokens(tokenize({ css: alphaValue }));
  if (!isAlpha) {
    return null;
  }
  return [fromColor, alphaValue];
};

/**
 * Resolves a CSS alpha value.
 * @param alpha - The alpha value string to resolve.
 * @returns The resolved alpha value string.
 */
export const resolveAlphaValue = (alpha: string): string => {
  const lowerAlpha = alpha.toLowerCase();
  if (lowerAlpha === NONE || lowerAlpha === 'alpha') {
    return lowerAlpha;
  }
  const alphaNum = Number(alpha.replace(/%$/, ''));
  if (Number.isFinite(alphaNum)) {
    return alpha.endsWith('%') ? `${alphaNum}%` : `${alphaNum}`;
  }
  return resolveCalcFromTokens(tokenize({ css: alpha }), {
    format: VAL_SPEC
  });
};

/**
 * Resolves a CSS alpha() function for specifiedValue.
 * Syntax: alpha( from <color> / [ <alpha-value> | none ] )
 * @param value - The CSS alpha() string to resolve.
 * @param resolver - The color resolver function.
 * @param opt - Resolution options.
 * @returns The resolved alpha() string, or '' if invalid.
 */
export const resolveAlphaFunc = (
  value: string,
  resolver: (v: string, o?: Options) => string,
  opt: Options = {}
): string => {
  if (!isString(value)) {
    throw new TypeError(`${value} is not a string.`);
  }
  const trimmed = value.trim();
  if (!trimmed) {
    return '';
  }
  const options: Options = {
    ...opt,
    format: VAL_SPEC
  };
  const cacheKey: string = createCacheKey(
    {
      namespace: NAMESPACE,
      name: 'resolveAlphaFunc',
      value: trimmed
    },
    options
  );
  const cachedResult = getCache(cacheKey);
  if (cachedResult !== false) {
    return cachedResult.item as string;
  }
  const parsedValues = parseAlphaFunc(trimmed);
  if (!parsedValues) {
    setCache(cacheKey, '');
    return '';
  }
  const [color, alpha] = parsedValues as [string, string];
  const resolvedColor = resolver(color, options);
  if (!resolvedColor) {
    setCache(cacheKey, '');
    return '';
  }
  const resolvedAlpha = resolveAlphaValue(alpha);
  const res = `alpha(from ${resolvedColor} / ${resolvedAlpha})`;
  setCache(cacheKey, res);
  return res;
};
