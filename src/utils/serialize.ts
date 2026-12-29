/**
 * CSS color serialization utilities.
 */

import {
  ColorData,
  SyntaxFlag,
  color as colorParser
} from '@csstools/css-color-parser';
import {
  ComponentValue,
  isFunctionNode,
  isTokenNode,
  parseComponentValue
} from '@csstools/css-parser-algorithms';
import {
  CSSToken,
  isTokenComment,
  stringify as stringifyTokens,
  tokenize
} from '@csstools/css-tokenizer';
import { convertHexToRgb } from '../converters/convert-hex';
import { Options, SpecifiedColorChannels, TriColorChannels } from '../typedef';
import { isString } from './common';
import { hasZeroDivisionInCalc, roundToPrecision } from './util';

/* constants */
import {
  DEG,
  EPSILON,
  HEX,
  MAX_PCT,
  MAX_RGB,
  NONE,
  OCT,
  POW_SQR,
  VAL_MIX,
  VAL_SPEC
} from './constant';
import { NAMED_COLORS } from './named-color';
const DEG_12 = 12;

/* Regular expressions */
const REG_CURRENT = /^currentcolor$/i;
const REG_FN_LEGACY_RGB = /^(?:hsla?|hwb|rgba?)\(/i;
const REG_INFINITY = /\b[+-]?infinity\b/i;
const REG_NAMED_COLOR = /^[a-z]+$/i;

/**
 * Rounds an RGB channel value to an integer in the `[0, 255]` range.
 * @param value - The RGB channel value to clamp and round.
 * @returns The clamped and rounded RGB channel value.
 */
export const roundRgbChannel = (value: number): number => {
  const clamped = Math.min(Math.max(value, 0), MAX_RGB);
  const adjusted = clamped + (clamped % 1 === 0 ? 0 : EPSILON);
  return Math.min(Math.max(Math.round(adjusted), 0), MAX_RGB);
};

/**
 * Computes unrounded HSL-derived RGB channels in a 0..1 unit scale.
 * @param c1 - Hue channel value in degrees.
 * @param c2 - Saturation channel value (percentage or relative factor).
 * @param c3 - Lightness channel value (percentage).
 * @param isRelativeColor - Whether relative color syntax channel rules apply.
 * @param isColorMix - Whether color-mix() unclamped channel rules apply.
 * @returns Tuple of `[r, g, b]` unit RGB values.
 */
export const computeHslUnitRgb = (
  c1: number,
  c2: number,
  c3: number,
  isRelativeColor: boolean,
  isColorMix: boolean = false
): [number, number, number] => {
  const unclamped = isRelativeColor || isColorMix;
  // Missing components are resolved as 0.
  const h = ((Number.isNaN(c1) ? 0 : c1) / DEG) * DEG_12;
  const s = unclamped
    ? c2
    : Math.min(Math.max(Number.isNaN(c2) ? 0 : c2, 0), MAX_PCT);
  const l = unclamped
    ? c3 / MAX_PCT
    : Math.min(Math.max(Number.isNaN(c3) ? 0 : c3, 0), MAX_PCT) / MAX_PCT;
  const sa = (s / MAX_PCT) * Math.min(l, 1 - l);
  const rk = h % DEG_12;
  const gk = (8 + h) % DEG_12;
  const bk = (4 + h) % DEG_12;
  const r = l - sa * Math.max(Math.min(rk - 3, 3 ** POW_SQR - rk, 1), -1);
  const g = l - sa * Math.max(Math.min(gk - 3, 3 ** POW_SQR - gk, 1), -1);
  const b = l - sa * Math.max(Math.min(bk - 3, 3 ** POW_SQR - bk, 1), -1);
  return [r, g, b];
};

/**
 * Checks if color channels contain `NaN`.
 * @param channels - The color channels to check.
 * @returns `true` if any channel is `NaN`, otherwise `false`.
 */
export const hasNaNInColorChannels = (channels: TriColorChannels): boolean =>
  channels.some(Number.isNaN);

/**
 * Parses CSS color tokens into color data.
 * @param tokens - Tokenized CSS color value
 * @param [opt] - Configuration options
 * @returns The parsed color data object, or null if invalid
 */
export const parseColorFromTokens = (
  tokens: CSSToken[],
  opt: Options = {}
): ColorData | null => {
  if (!Array.isArray(tokens) || tokens.length === 0) {
    return null;
  }
  const { format } = opt;
  let componentValue = parseComponentValue(tokens);
  if (!componentValue) {
    const newTokens: CSSToken[] = [];
    for (const token of tokens) {
      if (!isTokenComment(token)) {
        newTokens.push(token);
      }
    }
    componentValue = parseComponentValue(
      tokenize({ css: stringifyTokens(newTokens).trim() })
    );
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
 * Serializes an alpha value.
 * @param value - The alpha value to serialize.
 * @returns - The serialized alpha value.
 */
export const serializeAlpha = (value: number | ComponentValue): number => {
  if (typeof value !== 'number') {
    return Number.NaN;
  }
  if (Number.isNaN(value)) {
    return value;
  }
  const alpha = Math.min(1, Math.max(0, value));
  return roundToPrecision(alpha, HEX);
};

/**
 * Serializes HSL color data.
 * @param value - The HSL color data to serialize.
 * @param opt - The parsing options.
 * @returns The serialized color array.
 */
export const serializeHsl = (
  value: ColorData,
  opt: Options = {}
): SpecifiedColorChannels => {
  const { colorNotation, channels, alpha, syntaxFlags } = value;
  const [c1, c2, c3] = channels;
  const { caller, format } = opt;
  const alphaValue = serializeAlpha(alpha);
  const alphaValueIsNaN = Number.isNaN(alphaValue);
  const isColorMix =
    syntaxFlags.has(SyntaxFlag.ColorMixVariadic) ||
    syntaxFlags.has(SyntaxFlag.ColorMix);
  const isRelativeAlpha = syntaxFlags.has(SyntaxFlag.RelativeAlphaSyntax);
  const isRelativeColor = syntaxFlags.has(SyntaxFlag.RelativeColorSyntax);
  const preserveNone =
    format === VAL_MIX ||
    alphaValueIsNaN ||
    hasNaNInColorChannels(channels as TriColorChannels);
  if (preserveNone) {
    return [
      colorNotation,
      Number.isNaN(c1) ? NONE : roundToPrecision(c1, HEX),
      Number.isNaN(c2) ? NONE : `${roundToPrecision(c2, HEX)}%`,
      Number.isNaN(c3) ? NONE : `${roundToPrecision(c3, HEX)}%`,
      alphaValueIsNaN ? NONE : alphaValue
    ];
  }
  const [r, g, b] = computeHslUnitRgb(c1, c2, c3, isRelativeColor, isColorMix);
  if (isColorMix || isRelativeColor) {
    return [
      'srgb',
      roundToPrecision(r, HEX),
      roundToPrecision(g, HEX),
      roundToPrecision(b, HEX),
      alphaValue
    ];
  }
  if (isRelativeAlpha) {
    return [
      'srgb',
      Math.min(Math.max(roundToPrecision(r, HEX), 0), 1),
      Math.min(Math.max(roundToPrecision(g, HEX), 0), 1),
      Math.min(Math.max(roundToPrecision(b, HEX), 0), 1),
      alphaValue
    ];
  }
  if (caller === 'serializeHwb') {
    return [
      'rgb',
      Math.min(Math.max(r * MAX_RGB, 0), MAX_RGB),
      Math.min(Math.max(g * MAX_RGB, 0), MAX_RGB),
      Math.min(Math.max(b * MAX_RGB, 0), MAX_RGB),
      alphaValue
    ];
  }
  return [
    'rgb',
    Math.min(Math.max(Math.round(r * MAX_RGB), 0), MAX_RGB),
    Math.min(Math.max(Math.round(g * MAX_RGB), 0), MAX_RGB),
    Math.min(Math.max(Math.round(b * MAX_RGB), 0), MAX_RGB),
    alphaValue
  ];
};

/**
 * Serializes an HWB color data.
 * @param value - The HWB color data to serialize.
 * @param opt - The parsing options.
 * @returns The serialized color array.
 */
export const serializeHwb = (
  value: ColorData,
  opt: Options = {}
): SpecifiedColorChannels => {
  const { colorNotation, channels, alpha, syntaxFlags } = value;
  const [c1, c2, c3] = channels;
  const { format } = opt;
  const alphaValue = serializeAlpha(alpha);
  const alphaValueIsNaN = Number.isNaN(alphaValue);
  const isColorMix =
    syntaxFlags.has(SyntaxFlag.ColorMixVariadic) ||
    syntaxFlags.has(SyntaxFlag.ColorMix);
  const isRelativeAlpha = syntaxFlags.has(SyntaxFlag.RelativeAlphaSyntax);
  const isRelativeColor = syntaxFlags.has(SyntaxFlag.RelativeColorSyntax);
  const preserveNone =
    format === VAL_MIX ||
    alphaValueIsNaN ||
    hasNaNInColorChannels(channels as TriColorChannels);
  if (preserveNone) {
    return [
      colorNotation,
      Number.isNaN(c1) ? NONE : roundToPrecision(c1, HEX),
      Number.isNaN(c2) ? NONE : `${roundToPrecision(c2, HEX)}%`,
      Number.isNaN(c3) ? NONE : `${roundToPrecision(c3, HEX)}%`,
      alphaValueIsNaN ? NONE : alphaValue
    ];
  }
  const h = c1;
  const wh = c2 / MAX_PCT;
  const bk = c3 / MAX_PCT;
  if (wh + bk >= 1) {
    const ratio = wh / (wh + bk);
    if (isColorMix || isRelativeColor) {
      const v = roundToPrecision(ratio, HEX);
      return ['srgb', v, v, v, serializeAlpha(alpha as number)];
    }
    const v = roundRgbChannel(ratio * MAX_RGB);
    return ['rgb', v, v, v, serializeAlpha(alpha as number)];
  }
  const scale = 1 - wh - bk;
  // Compute pure hue RGB in [0, 1] without intermediate HEX rounding.
  const [r, g, b] = computeHslUnitRgb(h, MAX_PCT, MAX_PCT / 2, false);
  const sr = r * scale + wh;
  const sg = g * scale + wh;
  const sb = b * scale + wh;
  if (isColorMix || isRelativeColor) {
    return [
      'srgb',
      roundToPrecision(sr, HEX),
      roundToPrecision(sg, HEX),
      roundToPrecision(sb, HEX),
      alphaValue
    ];
  }
  if (isRelativeAlpha) {
    return [
      'srgb',
      Math.min(Math.max(roundToPrecision(sr, HEX), 0), 1),
      Math.min(Math.max(roundToPrecision(sg, HEX), 0), 1),
      Math.min(Math.max(roundToPrecision(sb, HEX), 0), 1),
      alphaValue
    ];
  }
  return [
    'rgb',
    roundRgbChannel(sr * MAX_RGB),
    roundRgbChannel(sg * MAX_RGB),
    roundRgbChannel(sb * MAX_RGB),
    alphaValue
  ];
};

/**
 * Serializes tokenized CSS color data into its color channel representation.
 * @param tokens - Tokenized CSS color value.
 * @param opt - The resolution options.
 * @returns The serialized color channels in array, or null if invalid.
 */
export const serializeColorFromTokens = (
  tokens: CSSToken[],
  opt: Options = {}
): SpecifiedColorChannels | null => {
  const parsedColor = parseColorFromTokens(tokens, opt);
  if (!parsedColor) {
    return null;
  }
  const { colorSpace, format } = opt;
  const { colorNotation, channels, alpha, syntaxFlags } = parsedColor;
  const [c1, c2, c3] = channels;
  const alphaValue = serializeAlpha(alpha);
  const alphaValueIsNaN = Number.isNaN(alphaValue);
  const isColorMix =
    syntaxFlags.has(SyntaxFlag.ColorMixVariadic) ||
    syntaxFlags.has(SyntaxFlag.ColorMix);
  const isRelativeAlpha = syntaxFlags.has(SyntaxFlag.RelativeAlphaSyntax);
  const isRelativeColor = syntaxFlags.has(SyntaxFlag.RelativeColorSyntax);
  const preserveNone =
    format === VAL_MIX ||
    alphaValueIsNaN ||
    isColorMix ||
    hasNaNInColorChannels(channels as TriColorChannels);
  switch (colorNotation) {
    case 'hsl': {
      return serializeHsl(parsedColor, opt);
    }
    case 'hwb': {
      return serializeHwb(parsedColor, opt);
    }
    case 'rgb': {
      if (
        preserveNone ||
        isRelativeAlpha ||
        isRelativeColor ||
        colorSpace === 'srgb'
      ) {
        return [
          'srgb',
          Number.isNaN(c1) ? NONE : roundToPrecision(c1, HEX),
          Number.isNaN(c2) ? NONE : roundToPrecision(c2, HEX),
          Number.isNaN(c3) ? NONE : roundToPrecision(c3, HEX),
          alphaValueIsNaN ? NONE : alphaValue
        ];
      }
      return [
        colorNotation,
        Math.min(Math.max(roundToPrecision(c1 * MAX_RGB, OCT), 0), MAX_RGB),
        Math.min(Math.max(roundToPrecision(c2 * MAX_RGB, OCT), 0), MAX_RGB),
        Math.min(Math.max(roundToPrecision(c3 * MAX_RGB, OCT), 0), MAX_RGB),
        alphaValue
      ];
    }
    default: {
      if (preserveNone) {
        return [
          colorNotation,
          Number.isNaN(c1) ? NONE : roundToPrecision(c1, HEX),
          Number.isNaN(c2) ? NONE : roundToPrecision(c2, HEX),
          Number.isNaN(c3) ? NONE : roundToPrecision(c3, HEX),
          alphaValueIsNaN ? NONE : alphaValue
        ];
      }
      return [
        colorNotation,
        roundToPrecision(c1, HEX),
        roundToPrecision(c2, HEX),
        roundToPrecision(c3, HEX),
        alphaValue
      ];
    }
  }
};

/**
 * Serializes a CSS color value into its color channel representation.
 * @param value - The CSS color value string to parse.
 * @param opt - The resolution options.
 * @returns The serialized color channels in array, string, or null.
 */
export const serializeColorValue = (
  value: string,
  opt: Options = {}
): SpecifiedColorChannels | string | null => {
  if (!isString(value)) {
    throw new TypeError(`${value} is not a string.`);
  }
  value = value.trim();
  const { colorSpace, currentColor, format } = opt;
  if (REG_CURRENT.test(value)) {
    if (format === VAL_SPEC) {
      return value.toLowerCase();
    }
    // Missing currentcolor.
    if (!isString(currentColor) || !currentColor.trim()) {
      return ['srgb', NONE, NONE, NONE, NONE];
    }
    value = currentColor.trim();
  }
  if (REG_NAMED_COLOR.test(value)) {
    const lowerValue = value.toLowerCase();
    if (
      lowerValue === 'transparent' ||
      Object.hasOwn(NAMED_COLORS, lowerValue)
    ) {
      if (format === VAL_SPEC) {
        return lowerValue;
      }
      value = lowerValue;
    } else {
      return null;
    }
  }
  if (/^#(?:[\da-f]{3}|[\da-f]{4}|[\da-f]{6}|[\da-f]{8})$/i.test(value)) {
    const [r, g, b, a] = convertHexToRgb(value);
    if (colorSpace === 'srgb') {
      return [
        'srgb',
        roundToPrecision(r / MAX_RGB, HEX),
        roundToPrecision(g / MAX_RGB, HEX),
        roundToPrecision(b / MAX_RGB, HEX),
        serializeAlpha(a as number)
      ];
    }
    return ['rgb', r, g, b, a];
  }
  return serializeColorFromTokens(tokenize({ css: value }), opt);
};
