/**
 * CSS color resolution and processing utilities.
 */

import {
  transformColorFunctionChannelsToXyz,
  transformColorValueChannelsToXyz,
  transformXyzToRgb
} from '../matrix/transform';
import { convertRgbToHex } from '../converters/convert-hex';
import {
  ComputedColorChannels,
  Options,
  SpecifiedColorChannels,
  SplitValueOptions,
  TriColorChannels
} from '../typedef';
import { createCacheKey, getCache, setCache } from '../utils/cache';
import { isString } from '../utils/common';
import { resolveVar } from '../utils/css-calc-var';
import { serializeColorValue } from '../utils/serialize';
import {
  getMaxLength,
  normalizeColorChannels,
  resolveInvalidColorValue,
  splitValue
} from '../utils/util';
import { resolveSpecifiedValue } from './specified-value';

/* constants */
import {
  MAX_RGB,
  NONE,
  SYN_COLOR_TYPE,
  SYN_FN_VAR,
  SYN_MIX,
  VAL_COMP,
  VAL_MIX,
  VAL_SPEC
} from '../utils/constant';
import { NAMED_COLORS } from '../utils/named-color';
const NAMESPACE = 'resolve-color';
const RGB_TRANSPARENT = 'rgba(0, 0, 0, 0)';

/* regexp */
const REG_COLOR = new RegExp(`^(?:${SYN_COLOR_TYPE})$`, 'i');
const REG_COLOR_FUNC_NAMES =
  /^(?:(?:ok)?l(?:ab|ch)|color(?:-mix)?|hsla?|hwb|rgba?|var)\(/i;
const REG_COLOR_MIX = new RegExp(SYN_MIX, 'i');
const REG_CURRENT = /^currentcolor$/i;
const REG_CURRENT_PART = /\bcurrentcolor\b/gi;
const REG_FN_LIGHT_DARK = /^light-dark\(/i;
const REG_FN_VAR = new RegExp(SYN_FN_VAR, 'i');
const REG_NAMED_COLOR = /^[a-z]+$/i;
const REG_TRANSPARENT = /^transparent$/i;
const REG_TRANSPARENT_PART = /\btransparent\b/i;

/**
 * Resolves a CSS color value into its color channel representation.
 * @param value - The CSS color value string to resolve.
 * @param opt - The resolution options.
 * @returns The resolved color channels array, a string representation, an empty string, or null.
 */
export const resolveColorValue = (
  value: string,
  opt: Options = {}
): SpecifiedColorChannels | string | null => {
  if (!isString(value)) {
    throw new TypeError(`${value} is not a string.`);
  }
  value = value.trim();
  const { colorSpace = '', format = '', nullable = false } = opt;
  const cacheKey: string = createCacheKey(
    {
      namespace: NAMESPACE,
      name: 'resolveColorValue',
      value
    },
    opt
  );
  const cachedResult = getCache(cacheKey);
  if (cachedResult !== false) {
    const { item } = cachedResult;
    if (Array.isArray(item)) {
      return [...item] as SpecifiedColorChannels;
    }
    return item as string | null;
  }
  const serializedValue = serializeColorValue(value, opt);
  if (!serializedValue) {
    const res = resolveInvalidColorValue(format, nullable);
    setCache(cacheKey, res);
    if (Array.isArray(res)) {
      return [...res] as SpecifiedColorChannels;
    }
    return res as string | null;
  }
  if (format === VAL_SPEC) {
    setCache(cacheKey, serializedValue);
    if (isString(serializedValue)) {
      return serializedValue as string;
    }
    return [...serializedValue] as SpecifiedColorChannels;
  }
  if (format === VAL_COMP) {
    setCache(cacheKey, serializedValue);
    return [...serializedValue] as SpecifiedColorChannels;
  }
  const [cs, , , , alpha] = serializedValue;
  if (format === VAL_MIX && (!colorSpace || cs === colorSpace)) {
    setCache(cacheKey, serializedValue);
    return [...serializedValue] as SpecifiedColorChannels;
  }
  if (!colorSpace && (cs === 'rgb' || cs === 'srgb')) {
    setCache(cacheKey, serializedValue);
    return [...serializedValue] as SpecifiedColorChannels;
  }
  const xyz = transformColorValueChannelsToXyz(
    serializedValue as ComputedColorChannels
  ) as TriColorChannels;
  const [r, g, b] = transformXyzToRgb(xyz, true);
  const rgb = ['rgb', Math.round(r), Math.round(g), Math.round(b), alpha];
  setCache(cacheKey, rgb);
  return [...rgb] as SpecifiedColorChannels;
};

/**
 * Resolves a generic color() CSS function value.
 * @param value - The color function value string to resolve.
 * @param opt - The resolution options.
 * @returns The resolved color channels array, an empty string, or null.
 */
export const resolveColorFunc = (
  value: string,
  opt: Options = {}
): SpecifiedColorChannels | string | null => {
  if (!isString(value)) {
    return null;
  }
  value = value.trim();
  const { colorSpace = '', format = '', nullable = false } = opt;
  const cacheKey: string = createCacheKey(
    {
      namespace: NAMESPACE,
      name: 'resolveColorFunc',
      value
    },
    opt
  );
  const cachedResult = getCache(cacheKey);
  if (cachedResult !== false) {
    const { item } = cachedResult;
    if (Array.isArray(item)) {
      return [...item] as SpecifiedColorChannels;
    }
    return item as string | null;
  }
  const serializedValue = serializeColorValue(value, opt);
  if (!serializedValue) {
    const res = resolveInvalidColorValue(format, nullable);
    setCache(cacheKey, res);
    if (Array.isArray(res)) {
      return [...res] as SpecifiedColorChannels;
    }
    return res as string | null;
  }
  if (format === VAL_SPEC || format === VAL_COMP) {
    setCache(cacheKey, serializedValue);
    return [...serializedValue] as SpecifiedColorChannels;
  }
  const [cs, , , , alpha] = serializedValue;
  if (format === VAL_MIX && (!colorSpace || cs === colorSpace)) {
    setCache(cacheKey, serializedValue);
    return [...serializedValue] as SpecifiedColorChannels;
  }
  if (!format && !colorSpace && (cs === 'rgb' || cs === 'srgb')) {
    setCache(cacheKey, serializedValue);
    return [...serializedValue] as SpecifiedColorChannels;
  }
  const xyz = transformColorFunctionChannelsToXyz(
    serializedValue as ComputedColorChannels
  ) as TriColorChannels;
  const [r, g, b] = transformXyzToRgb(xyz, true);
  const rgb = ['rgb', r, g, b, alpha];
  setCache(cacheKey, rgb);
  return [...rgb] as SpecifiedColorChannels;
};

/**
 * Resolves a CSS color string based on the given options.
 * @param value - The CSS color string to resolve.
 * @param opt - The resolution options.
 * @returns The resolved color string, or null if resolution fails.
 */
export const resolveColor = (
  value: string,
  opt: Options = {}
): string | null => {
  if (!isString(value)) {
    throw new TypeError(`${value} is not a string.`);
  }
  value = value.trim();
  const options = {
    ...opt,
    colorScheme: opt.colorScheme ?? 'normal',
    currentColor: opt.currentColor ?? '',
    format: opt.format ?? VAL_COMP,
    nullable: opt.nullable ?? false
  };
  const { colorScheme, currentColor, format, nullable } = options;
  const maxLength = getMaxLength(options);
  if (value.length > maxLength) {
    return resolveInvalidColorValue(format, nullable, true) as string | null;
  }
  if (isString(currentColor) && REG_CURRENT_PART.test(currentColor)) {
    throw new SyntaxError(
      `Unexpected currentcolor keyword in ${currentColor}.`
    );
  }
  const cacheKey: string = createCacheKey(
    { namespace: NAMESPACE, name: 'resolve', value },
    options
  );
  const cachedResult = getCache(cacheKey);
  if (cachedResult !== false) {
    return cachedResult.item as string | null;
  }
  if (format === VAL_SPEC) {
    const resolvedValue = resolveSpecifiedValue(value, options);
    setCache(cacheKey, resolvedValue);
    return resolvedValue;
  }
  // var() resolution
  if (REG_FN_VAR.test(value)) {
    const resolved = resolveVar(value, options);
    if (resolved === null) {
      const res = resolveInvalidColorValue(format, nullable, true) as
        string | null;
      setCache(cacheKey, res);
      return res;
    }
    value = resolved;
  }
  // currentcolor keyword resolution
  if (REG_CURRENT.test(value)) {
    if (currentColor) {
      const resolved = resolveColor(currentColor, options);
      if (resolved === null) {
        const res = resolveInvalidColorValue(format, nullable, true) as
          string | null;
        setCache(cacheKey, res);
        return res;
      }
      setCache(cacheKey, resolved);
      return resolved;
    }
    const res = resolveInvalidColorValue(format, nullable, true) as
      string | null;
    setCache(cacheKey, res);
    return res;
  }
  // transparent keyword resolution
  if (REG_TRANSPARENT.test(value)) {
    let res: string | null;
    switch (format) {
      case 'hex': {
        res = null;
        break;
      }
      case 'hexAlpha': {
        res = '#00000000';
        break;
      }
      default: {
        res = RGB_TRANSPARENT;
      }
    }
    setCache(cacheKey, res);
    return res;
  }
  // light-dark() resolution
  if (REG_FN_LIGHT_DARK.test(value)) {
    const colorParts = value.replace(REG_FN_LIGHT_DARK, '').replace(/\)$/, '');
    const [light, dark] = splitValue(colorParts, {
      delimiter: ','
    } as SplitValueOptions);
    // Invalid light-dark()
    if (!light || !isString(light) || !dark || !isString(dark)) {
      const res = resolveInvalidColorValue(format, nullable, true) as
        string | null;
      setCache(cacheKey, res);
      return res;
    }
    const chosen = colorScheme === 'dark' ? dark : light;
    const resolved = resolveColor(chosen, options);
    setCache(cacheKey, resolved);
    return resolved;
  }
  // Replace current color keywords
  if (REG_CURRENT_PART.test(value)) {
    if (!currentColor) {
      const res = resolveInvalidColorValue(format, nullable, true) as
        string | null;
      setCache(cacheKey, res);
      return res;
    }
    const resolved = resolveColor(currentColor, {
      ...options,
      format: VAL_COMP,
      nullable: true
    });
    if (!resolved) {
      const res = resolveInvalidColorValue(format, nullable, true) as
        string | null;
      setCache(cacheKey, res);
      return res;
    }
    value = value.replace(REG_CURRENT_PART, resolved);
  }
  // Replace transparent keywords
  if (REG_TRANSPARENT_PART.test(value)) {
    value = value.replace(REG_TRANSPARENT_PART, RGB_TRANSPARENT);
  }
  const serializedValue = serializeColorValue(value, options);
  if (!serializedValue) {
    const res = resolveInvalidColorValue(format, nullable, true) as
      string | null;
    setCache(cacheKey, res);
    return res;
  }
  // Format finalization
  let finalRes: string | null = '';
  switch (format) {
    case 'hex':
    case 'hexAlpha': {
      const channels = normalizeColorChannels(
        serializedValue as SpecifiedColorChannels
      );
      const [cs, c1, c2, c3, alpha] = channels;
      if (cs === 'srgb') {
        finalRes = convertRgbToHex([
          c1 * MAX_RGB,
          c2 * MAX_RGB,
          c3 * MAX_RGB,
          format === 'hex' ? 1 : alpha
        ]);
      } else if (cs === 'rgb') {
        finalRes = convertRgbToHex([c1, c2, c3, format === 'hex' ? 1 : alpha]);
      } else {
        const xyz = (transformColorValueChannelsToXyz(channels) ??
          transformColorFunctionChannelsToXyz(channels)) as TriColorChannels;
        const [r, g, b] = transformXyzToRgb(xyz, true);
        finalRes = convertRgbToHex([r, g, b, format === 'hex' ? 1 : alpha]);
      }
      break;
    }
    default: {
      const [cs, c1, c2, c3, alpha] = serializedValue as SpecifiedColorChannels;
      if (cs === 'rgb') {
        const r = Math.round(Number(c1));
        const g = Math.round(Number(c2));
        const b = Math.round(Number(c3));
        finalRes =
          alpha === 1
            ? `${cs}(${r}, ${g}, ${b})`
            : `${cs}a(${r}, ${g}, ${b}, ${alpha})`;
      } else if (['lab', 'lch', 'oklab', 'oklch'].includes(cs)) {
        finalRes =
          alpha === 1
            ? `${cs}(${c1} ${c2} ${c3})`
            : `${cs}(${c1} ${c2} ${c3} / ${alpha})`;
      } else if (['hsl', 'hwb'].includes(cs)) {
        const v2 = c2 === NONE ? NONE : `${c2}%`;
        const v3 = c3 === NONE ? NONE : `${c3}%`;
        finalRes =
          alpha === 1
            ? `${cs}(${c1} ${v2} ${v3})`
            : `${cs}(${c1} ${v2} ${v3} / ${alpha})`;
      } else {
        finalRes =
          alpha === 1
            ? `color(${cs} ${c1} ${c2} ${c3})`
            : `color(${cs} ${c1} ${c2} ${c3} / ${alpha})`;
      }
    }
  }
  setCache(cacheKey, finalRes);
  return finalRes;
};

/**
 * Validates whether a given value is a recognizable and valid CSS color.
 * @param value - The value to validate.
 * @param opt - The resolution options.
 * @returns True if the value is a valid color, otherwise false.
 */
export const isValidColor = (value: unknown, opt: Options = {}): boolean => {
  if (!isString(value)) {
    return false;
  }
  const color = value.trim();
  if (!color) {
    return false;
  }
  if (REG_NAMED_COLOR.test(color)) {
    const loweredColor = color.toLowerCase();
    return (
      loweredColor === 'currentcolor' ||
      loweredColor === 'transparent' ||
      Object.hasOwn(NAMED_COLORS, loweredColor)
    );
  }
  if (REG_COLOR.test(color) || REG_COLOR_MIX.test(color)) {
    return true;
  }
  if (REG_COLOR_FUNC_NAMES.test(color)) {
    const options = {
      ...opt,
      nullable: true
    };
    return !!resolveColor(color, options);
  }
  return false;
};
