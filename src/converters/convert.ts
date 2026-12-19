/**
 * Color conversion utilities.
 */

import { parseColorFunc, parseColorValue } from '../resolvers/parse-color';
import { resolveColor } from '../resolvers/resolve-color';
import {
  transformColorValueChannelsToXyz,
  transformXyzD50ToLab,
  transformXyzD50ToLch,
  transformXyzD50ToProphotoRgb,
  transformXyzToA98Rgb,
  transformXyzToDisplayP3,
  transformXyzToHsl,
  transformXyzToHwb,
  transformXyzToLinearP3,
  transformXyzToOklab,
  transformXyzToOklch,
  transformXyzToRec2020,
  transformXyzToRgb,
  transformXyzToSrgb
} from '../matrix/transform';
import {
  ColorChannels,
  ComputedColorChannels,
  Options,
  SpecifiedColorChannels,
  TransformColorFn,
  TriColorChannels,
  UserOptions
} from '../typedef';
import { createCacheKey, getCache, setCache } from '../utils/cache';
import { isString } from '../utils/common';
import { serializeColorValue } from '../utils/serialize';
import {
  getMaxLength,
  normalizeColorChannels,
  numberToHexString,
  roundToPrecision
} from '../utils/util';
import { convertXyzToHex } from './convert-hex';

/* Constants */
import { HEX, MAX_RGB, NONE, VAL_COMP } from '../utils/constant';
const NAMESPACE = 'convert';

/* Regular expressions */
const REG_FN_COLOR = /^color\(/i;

/**
 * Pre-processes, resolves, and normalizes a CSS color value.
 * @param value - The CSS color value to pre-process.
 * @param opt - The conversion options.
 * @returns The resolved color string, or null if invalid.
 */
export const preProcess = (value: string, opt: Options): string | null => {
  if (!isString(value)) {
    return null;
  }
  value = value.trim();
  const maxLength = getMaxLength(opt);
  if (!value || value.length > maxLength) {
    return null;
  }
  const cacheKey: string = createCacheKey(
    { namespace: NAMESPACE, name: 'preProcess', value },
    opt
  );
  const cachedResult = getCache(cacheKey);
  if (cachedResult !== false) {
    return cachedResult.item as string | null;
  }
  const res = resolveColor(value, {
    ...opt,
    format: VAL_COMP,
    nullable: true
  });
  setCache(cacheKey, res);
  return res;
};

/**
 * Factory function to generate a color converter.
 * @param name - The function name used for caching.
 * @param colorSpace - The target color space.
 * @param transformFn - The underlying transform function.
 * @param [transformOpt] - The options for transform function.
 * @returns A color converter function.
 */
const generateColorConverter = (
  name: string,
  colorSpace: string,
  transformFn: TransformColorFn,
  transformOpt: Options = {}
) => {
  return (value: string, opt: UserOptions = {}): ColorChannels => {
    if (!isString(value)) {
      throw new TypeError(`${value} is not a string.`);
    }
    const options: Options = {
      ...opt
    };
    const { d50 = false, round = false } = transformOpt;
    const resolved = preProcess(value.trim(), options);
    if (resolved === null) {
      return [0, 0, 0, 0];
    }
    const cacheKey = createCacheKey(
      { namespace: NAMESPACE, name, value: resolved },
      options
    );
    const cached = getCache(cacheKey);
    if (cached !== false) {
      return [...(cached.item as ColorChannels)] as ColorChannels;
    }
    const serialized = serializeColorValue(resolved) as SpecifiedColorChannels;
    const [cs, , , , alpha] = serialized;
    const normalizedChannels = normalizeColorChannels(serialized);
    const alphaChannel = alpha === NONE ? 0 : (alpha as number);
    if (cs === colorSpace) {
      const [, ...result] = normalizedChannels;
      setCache(cacheKey, result);
      return [...result];
    }
    if (cs === 'rgb' && colorSpace === 'srgb') {
      const [, r, g, b] = normalizedChannels;
      const result = [
        roundToPrecision(r / MAX_RGB, HEX),
        roundToPrecision(g / MAX_RGB, HEX),
        roundToPrecision(b / MAX_RGB, HEX),
        alphaChannel
      ];
      setCache(cacheKey, result);
      return [...result] as ColorChannels;
    }
    const xyz = transformColorValueChannelsToXyz(normalizedChannels, {
      d50
    }) as TriColorChannels;
    const [v1, v2, v3] = transformFn(xyz, true) as TriColorChannels;
    let result;
    if (round) {
      result = [Math.round(v1), Math.round(v2), Math.round(v3), alphaChannel];
    } else {
      result = [
        roundToPrecision(v1, HEX),
        roundToPrecision(v2, HEX),
        roundToPrecision(v3, HEX),
        alphaChannel
      ];
    }
    setCache(cacheKey, result);
    return [...result] as ColorChannels;
  };
};

/**
 * Converts a CSS color value to a hexadecimal color string.
 * @param value - The CSS color value to convert.
 * @param [opt] - The conversion options.
 * @param [opt.alpha] - Whether to enable the alpha channel in the output.
 * @returns The hexadecimal color string (#rrggbb | #rrggbbaa), or null if invalid.
 */
export const colorToHex = (
  value: string,
  opt: UserOptions = {}
): string | null => {
  if (!isString(value)) {
    throw new TypeError(`${value} is not a string.`);
  }
  const options: Options = {
    ...opt
  };
  const resolved = preProcess(value, options);
  if (resolved === null) {
    return null;
  }
  const cacheKey = createCacheKey(
    { namespace: NAMESPACE, name: 'colorToHex', value: resolved },
    options
  );
  const cached = getCache(cacheKey);
  if (cached !== false) {
    return cached.item as string | null;
  }
  let parsed;
  if (REG_FN_COLOR.test(resolved)) {
    parsed = parseColorFunc(resolved);
  } else {
    parsed = parseColorValue(resolved);
  }
  const [, ...xyz] = parsed as ComputedColorChannels;
  const hex = convertXyzToHex([...xyz] as ColorChannels);
  setCache(cacheKey, hex);
  return hex;
};

/**
 * Converts a CSS color value to XYZ color channels (D65).
 * @param value - The CSS color value to convert.
 * @param [opt] - The conversion options.
 * @returns The color channels array: [x, y, z, alpha].
 */
export const colorToXyz = (
  value: string,
  opt: UserOptions = {}
): ColorChannels => {
  if (!isString(value)) {
    throw new TypeError(`${value} is not a string.`);
  }
  const options: Options = {
    ...opt
  };
  const resolved = preProcess(value, options);
  if (resolved === null) {
    return [0, 0, 0, 0];
  }
  const cacheKey = createCacheKey(
    { namespace: NAMESPACE, name: 'colorToXyz', value: resolved },
    options
  );
  const cached = getCache(cacheKey);
  if (cached !== false) {
    return [...(cached.item as ColorChannels)] as ColorChannels;
  }
  let parsed;
  if (REG_FN_COLOR.test(resolved)) {
    parsed = parseColorFunc(resolved, options);
  } else {
    parsed = parseColorValue(resolved, options);
  }
  const [, ...xyz] = parsed as ComputedColorChannels;
  setCache(cacheKey, xyz);
  return [...xyz] as ColorChannels;
};

/**
 * Converts a CSS color value to XYZ-D50 color channels.
 * @param value - The CSS color value to convert.
 * @param [opt] - The conversion options.
 * @returns The color channels array: [x, y, z, alpha].
 */
export const colorToXyzD50 = (
  value: string,
  opt: UserOptions = {}
): ColorChannels => {
  const options = {
    ...opt,
    d50: true
  };
  return colorToXyz(value, options);
};

/**
 * Converts a CSS color value to HSL color channels.
 * @param value - The CSS color value to convert.
 * @param [opt] - The conversion options.
 * @returns The color channels array: [h, s, l, alpha].
 */
export const colorToHsl = generateColorConverter(
  'colorToHsl',
  'hsl',
  transformXyzToHsl,
  { d50: false, round: true }
);

/**
 * Converts a CSS color value to HWB color channels.
 * @param value - The CSS color value to convert.
 * @param [opt] - The conversion options.
 * @returns The color channels array: [h, w, b, alpha].
 */
export const colorToHwb = generateColorConverter(
  'colorToHwb',
  'hwb',
  transformXyzToHwb,
  { d50: false, round: true }
);

/**
 * Converts a CSS color value to CIELAB color channels.
 * @param value - The CSS color value to convert.
 * @param [opt] - The conversion options.
 * @returns The color channels array: [l, a, b, alpha].
 */
export const colorToLab = generateColorConverter(
  'colorToLab',
  'lab',
  transformXyzD50ToLab,
  { d50: true, round: false }
);

/**
 * Converts a CSS color value to CIELCH color channels.
 * @param value - The CSS color value to convert.
 * @param [opt] - The conversion options.
 * @returns The color channels array: [l, c, h, alpha].
 */
export const colorToLch = generateColorConverter(
  'colorToLch',
  'lch',
  transformXyzD50ToLch,
  { d50: true, round: false }
);

/**
 * Converts a CSS color value to Oklab color channels.
 * @param value - The CSS color value to convert.
 * @param [opt] - The conversion options.
 * @returns The color channels array: [l, a, b, alpha].
 */
export const colorToOklab = generateColorConverter(
  'colorToOklab',
  'oklab',
  transformXyzToOklab
);

/**
 * Converts a CSS color value to Oklch color channels.
 * @param value - The CSS color value to convert.
 * @param [opt] - The conversion options.
 * @returns The color channels array: [l, c, h, alpha].
 */
export const colorToOklch = generateColorConverter(
  'colorToOklch',
  'oklch',
  transformXyzToOklch
);

/**
 * Converts a CSS color value to RGB color channels.
 * @param value - The CSS color value to convert.
 * @param [opt] - The conversion options.
 * @returns The color channels array: [r, g, b, alpha].
 */
export const colorToRgb = generateColorConverter(
  'colorToRgb',
  'rgb',
  transformXyzToRgb,
  { d50: false, round: true }
);

/**
 * Converts a CSS color value to sRGB color channels.
 * @param value - The CSS color value to convert.
 * @param [opt] - The conversion options.
 * @returns The color channels array: [r, g, b, alpha].
 */
export const colorToSrgb = generateColorConverter(
  'colorToSrgb',
  'srgb',
  transformXyzToSrgb
);

/**
 * Converts a CSS color value to Display P3 color channels.
 * @param value - The CSS color value to convert.
 * @param [opt] - The conversion options.
 * @returns The color channels array: [r, g, b, alpha].
 */
export const colorToDisplayP3 = generateColorConverter(
  'colorToDisplayP3',
  'display-p3',
  transformXyzToDisplayP3
);

/**
 * Converts a CSS color value to linear Display P3 color channels.
 * @param value - The CSS color value to convert.
 * @param [opt] - The conversion options.
 * @returns The color channels array: [r, g, b, alpha].
 */
export const colorToDisplayP3Linear = generateColorConverter(
  'colorToDisplayP3Linear',
  'display-p3-linear',
  transformXyzToLinearP3
);

/**
 * Converts a CSS color value to Adobe RGB (1998) color channels.
 * @param value - The CSS color value to convert.
 * @param [opt] - The conversion options.
 * @returns The color channels array: [r, g, b, alpha].
 */
export const colorToA98Rgb = generateColorConverter(
  'colorToA98Rgb',
  'a98-rgb',
  transformXyzToA98Rgb
);

/**
 * Converts a CSS color value to ProPhoto RGB color channels.
 * @param value - The CSS color value to convert.
 * @param [opt] - The conversion options.
 * @returns The color channels array: [r, g, b, alpha].
 */
export const colorToProphotoRgb = generateColorConverter(
  'colorToProphotoRgb',
  'prophoto-rgb',
  transformXyzD50ToProphotoRgb,
  { d50: true, round: false }
);

/**
 * Converts a CSS color value to Rec. 2020 color channels.
 * @param value - The CSS color value to convert.
 * @param [opt] - The conversion options.
 * @returns The color channels array: [r, g, b, alpha].
 */
export const colorToRec2020 = generateColorConverter(
  'colorToRec2020',
  'rec2020',
  transformXyzToRec2020
);

/* Export convert */
export const convert = {
  colorToA98Rgb,
  colorToDisplayP3,
  colorToDisplayP3Linear,
  colorToHex,
  colorToHsl,
  colorToHwb,
  colorToLab,
  colorToLch,
  colorToOklab,
  colorToOklch,
  colorToProphotoRgb,
  colorToRec2020,
  colorToRgb,
  colorToSrgb,
  colorToXyz,
  colorToXyzD50,
  numberToHex: numberToHexString
};
