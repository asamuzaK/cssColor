/**
 * CSS specified color value resolution utilities.
 */

import { Options, SpecifiedColorChannels, SplitValueOptions } from '../typedef';
import { createCacheKey, getCache, setCache } from '../utils/cache';
import { isString } from '../utils/common';
import { resolveVar } from '../utils/css-calc-var';
import { serializeColorValue } from '../utils/serialize';
import { splitValue } from '../utils/util';
import { resolveAlphaFunc } from './specified-alpha-func';
import { resolveColorMix } from './specified-color-mix';
import { resolveRelativeColor } from './specified-relative-color';

/* constants */
import { SYN_FN_REL, SYN_FN_VAR, VAL_SPEC } from '../utils/constant';
const NAMESPACE = 'specified-value';

/* regexp */
const REG_FN_ALPHA = /^alpha\(/i;
const REG_FN_COLOR = /^color\(/i;
const REG_FN_CONTRAST = /^contrast-color\(/i;
const REG_FN_LIGHT_DARK = /^light-dark\(/i;
const REG_FN_MIX = /^color-mix\(/i;
const REG_FN_REL = new RegExp(SYN_FN_REL, 'i');
const REG_FN_VAR = new RegExp(SYN_FN_VAR, 'i');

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
  const serializedValue = serializeColorValue(value, options);
  if (!serializedValue) {
    setCache(cacheKey, '');
    return '';
  }
  setCache(cacheKey, serializedValue);
  if (isString(serializedValue)) {
    return serializedValue as string;
  }
  return [...serializedValue] as SpecifiedColorChannels;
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
  const serializedValue = serializeColorValue(value, options);
  if (!serializedValue) {
    setCache(cacheKey, '');
    return '';
  }
  setCache(cacheKey, serializedValue);
  return [...serializedValue] as SpecifiedColorChannels;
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
    const [cs, c1, c2, c3, alpha] = resolvedValue as SpecifiedColorChannels;
    if (cs === 'rgb') {
      const res =
        alpha === 1
          ? `${cs}(${c1}, ${c2}, ${c3})`
          : `${cs}a(${c1}, ${c2}, ${c3}, ${alpha})`;
      setCache(cacheKey, res);
      return res;
    }
    const res =
      alpha === 1
        ? `${cs}(${c1} ${c2} ${c3})`
        : `${cs}(${c1} ${c2} ${c3} / ${alpha})`;
    setCache(cacheKey, res);
    return res;
  }
  setCache(cacheKey, resolvedValue);
  return resolvedValue;
};
