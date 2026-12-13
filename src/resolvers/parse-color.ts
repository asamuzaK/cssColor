/**
 * Color parsing and conversion utilities.
 */

import {
  transformColorFunctionChannelsToXyz,
  transformColorValueChannelsToXyz
} from '../matrix/transform';
import {
  ComputedColorChannels,
  Options,
  SpecifiedColorChannels,
  TriColorChannels
} from '../typedef';
import { isString } from '../utils/common';
import { serializeColorValue } from '../utils/serialize';
import { resolveInvalidColorValue, roundToPrecision } from '../utils/util';

/* Constants */
import { HEX, NONE, VAL_COMP, VAL_MIX, VAL_SPEC } from '../utils/constant';

/**
 * Parses a generic color() CSS function value.
 * @param value - The color function value string to parse.
 * @param opt - The parsing options.
 * @returns The parsed color channels array: ['xyz-(d50|d65)', x, y, z, alpha] or [cs, r, g, b, alpha], an empty string, or null.
 */
export const parseColorFunc = (
  value: string,
  opt: Options = {}
): SpecifiedColorChannels | string | null => {
  if (!isString(value)) {
    throw new TypeError(`${value} is not a string.`);
  }
  const { colorSpace, d50 = false, format = '', nullable = false } = opt;
  const serializedValue = serializeColorValue(value.trim(), opt);
  if (!serializedValue) {
    return resolveInvalidColorValue(format, nullable);
  }
  const [cs, , , , alpha] = serializedValue;
  if (
    format === VAL_SPEC ||
    format === VAL_COMP ||
    (format === VAL_MIX && cs === colorSpace)
  ) {
    return serializedValue;
  }
  const [x, y, z] = transformColorFunctionChannelsToXyz(
    serializedValue as ComputedColorChannels,
    opt
  ) as TriColorChannels;
  return [
    d50 ? 'xyz-d50' : 'xyz-d65',
    roundToPrecision(x, HEX),
    roundToPrecision(y, HEX),
    roundToPrecision(z, HEX),
    alpha as number
  ];
};

/**
 * Parses a CSS color value string of any supported format.
 * @param value - The CSS color value string to parse.
 * @param opt - The parsing options.
 * @returns The parsed color array/channels, an empty string, or null.
 */
export const parseColorValue = (
  value: string,
  opt: Options = {}
): SpecifiedColorChannels | string | null => {
  if (!isString(value)) {
    throw new TypeError(`${value} is not a string.`);
  }
  const { d50 = false, format = '', nullable = false } = opt;
  const serializedValue = serializeColorValue(value.trim(), opt);
  if (!serializedValue) {
    return resolveInvalidColorValue(format, nullable);
  }
  if (isString(serializedValue) || format === VAL_SPEC || format === VAL_COMP) {
    return serializedValue;
  }
  const [cs, c1, c2, c3, alpha] = serializedValue;
  const normalizedChannels: ComputedColorChannels = [
    cs,
    c1 === NONE ? 0 : (c1 as number),
    c2 === NONE ? 0 : (c2 as number),
    c3 === NONE ? 0 : (c3 as number),
    alpha as number
  ];
  const xyz = transformColorValueChannelsToXyz(
    normalizedChannels,
    opt
  ) as TriColorChannels;
  const [x, y, z] = xyz;
  return [
    d50 ? 'xyz-d50' : 'xyz-d65',
    roundToPrecision(x, HEX),
    roundToPrecision(y, HEX),
    roundToPrecision(z, HEX),
    alpha as number
  ];
};
