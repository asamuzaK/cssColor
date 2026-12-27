/**
 * CSS color serialization utilities.
 */

import { ColorData, SyntaxFlag } from '@csstools/css-color-parser';
import { ComponentValue } from '@csstools/css-parser-algorithms';
import { convertHexToRgb } from '../converters/convert-hex';
import { Options, SpecifiedColorChannels } from '../typedef';
import { isString } from './common';
import { parseColorGeneric, roundToPrecision } from './util';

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
 * Checks if a relative color has missing components without `none` keywords,
 * e.g. the powerless hue of an achromatic origin color.
 * @param value - The color data to check.
 * @returns True if the relative color has a missing component.
 */
export const hasMissingRelativeComponent = (value: ColorData): boolean => {
  const { alpha, channels, syntaxFlags } = value;
  return (
    syntaxFlags.has(SyntaxFlag.RelativeColorSyntax) &&
    (Number.isNaN(alpha) || channels.some(Number.isNaN))
  );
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
  const preserveNone =
    format === VAL_MIX ||
    syntaxFlags.has(SyntaxFlag.HasNoneKeywords) ||
    hasMissingRelativeComponent(value);
  if (preserveNone) {
    return [
      colorNotation,
      Number.isNaN(c1) ? NONE : roundToPrecision(c1, HEX),
      Number.isNaN(c2) ? NONE : `${roundToPrecision(c2, HEX)}%`,
      Number.isNaN(c3) ? NONE : `${roundToPrecision(c3, HEX)}%`,
      alphaValueIsNaN ? NONE : alphaValue
    ];
  }
  const isColorMix =
    syntaxFlags.has(SyntaxFlag.ColorMixVariadic) ||
    syntaxFlags.has(SyntaxFlag.ColorMix);
  const isRelativeAlpha = syntaxFlags.has(SyntaxFlag.RelativeAlphaSyntax);
  const isRelativeColor = syntaxFlags.has(SyntaxFlag.RelativeColorSyntax);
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
  const preserveNone =
    format === VAL_MIX ||
    syntaxFlags.has(SyntaxFlag.HasNoneKeywords) ||
    hasMissingRelativeComponent(value);
  if (preserveNone) {
    return [
      colorNotation,
      Number.isNaN(c1) ? NONE : roundToPrecision(c1, HEX),
      Number.isNaN(c2) ? NONE : `${roundToPrecision(c2, HEX)}%`,
      Number.isNaN(c3) ? NONE : `${roundToPrecision(c3, HEX)}%`,
      alphaValueIsNaN ? NONE : alphaValue
    ];
  }
  const isColorMix =
    syntaxFlags.has(SyntaxFlag.ColorMixVariadic) ||
    syntaxFlags.has(SyntaxFlag.ColorMix);
  const isRelativeAlpha = syntaxFlags.has(SyntaxFlag.RelativeAlphaSyntax);
  const isRelativeColor = syntaxFlags.has(SyntaxFlag.RelativeColorSyntax);
  // Missing components are resolved as 0.
  const h = Number.isNaN(c1) ? 0 : c1;
  const wh = (Number.isNaN(c2) ? 0 : c2) / MAX_PCT;
  const bk = (Number.isNaN(c3) ? 0 : c3) / MAX_PCT;
  if (wh + bk >= 1) {
    if (isColorMix) {
      const v = roundToPrecision(wh / (wh + bk), HEX);
      return ['srgb', v, v, v, serializeAlpha(alpha as number)];
    }
    const v = roundRgbChannel((wh / (wh + bk)) * MAX_RGB);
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
  const parsedValue = parseColorGeneric(value, opt);
  if (!parsedValue) {
    return null;
  }
  const { colorNotation, channels, alpha, syntaxFlags } = parsedValue;
  const [c1, c2, c3] = channels;
  const preserveNone =
    format === VAL_MIX ||
    syntaxFlags.has(SyntaxFlag.ColorMix) ||
    syntaxFlags.has(SyntaxFlag.ColorMixVariadic) ||
    syntaxFlags.has(SyntaxFlag.HasNoneKeywords) ||
    hasMissingRelativeComponent(parsedValue);
  const isRelativeAlpha = syntaxFlags.has(SyntaxFlag.RelativeAlphaSyntax);
  const isRelativeColor = syntaxFlags.has(SyntaxFlag.RelativeColorSyntax);
  const alphaValue = serializeAlpha(alpha);
  const alphaValueIsNaN = Number.isNaN(alphaValue);
  switch (colorNotation) {
    case 'hsl': {
      return serializeHsl(parsedValue, opt);
    }
    case 'hwb': {
      return serializeHwb(parsedValue, opt);
    }
    case 'rgb': {
      if (isRelativeColor) {
        return [
          'srgb',
          Number.isNaN(c1) ? NONE : roundToPrecision(c1, HEX),
          Number.isNaN(c2) ? NONE : roundToPrecision(c2, HEX),
          Number.isNaN(c3) ? NONE : roundToPrecision(c3, HEX),
          alphaValueIsNaN ? NONE : alphaValue
        ];
      }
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
