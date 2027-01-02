/**
 * CSS gradient parsing functionality.
 */

import {
  ComponentValue,
  isFunctionNode,
  isSimpleBlockNode,
  parseListOfComponentValues
} from '@csstools/css-parser-algorithms';
import { tokenize } from '@csstools/css-tokenizer';
import { isValidColor } from '../resolvers/resolve-color';
import {
  ColorStopList,
  Gradient,
  GradientType,
  Options,
  SplitValueOptions
} from '../typedef';
import { createCacheKey, getCache, setCache } from '../utils/cache';
import { isString } from '../utils/common';
import { splitValue } from '../utils/util';
import {
  splitColorStop,
  validateColorStopList,
  validateGradientLine
} from './gradient-util';

/* Constants */
import { GRADIENT, VAL_SPEC } from '../utils/constant';
const NAMESPACE = 'gradient';
const COLOR_OPT = {
  format: VAL_SPEC,
  nullable: true
};

/* Regular expressions */
const IS_GRADIENT = new RegExp(`^${GRADIENT}$`, 'i');

/**
 * Checks whether a list of CSS component values contains a `var()` function.
 * @param nodes - The component value nodes to inspect.
 * @returns True if a `var()` function is found, otherwise false.
 */
const hasVarFunction = (nodes: ComponentValue[]): boolean => {
  for (const node of nodes) {
    if (isFunctionNode(node)) {
      if (node.getName().toLowerCase() === 'var') {
        return true;
      }
      if (hasVarFunction(node.value)) {
        return true;
      }
    } else if (isSimpleBlockNode(node) && hasVarFunction(node.value)) {
      return true;
    }
  }
  return false;
};

/**
 * Parses a CSS gradient value into a structured gradient object.
 * @param value - The CSS gradient string to parse.
 * @param [opt] - The parsing options.
 * @returns A structured Gradient object, or null if parsing fails.
 */
export const parseGradient = (
  value: string,
  opt: Options = {}
): Gradient | null => {
  if (!isString(value)) {
    return null;
  }
  const trimmedValue = value.trim();
  const options: Options = {
    ...opt
  };
  const cacheKey: string = createCacheKey(
    { namespace: NAMESPACE, name: 'parseGradient', value: trimmedValue },
    options
  );
  const cachedResult = getCache(cacheKey);
  if (cachedResult !== false) {
    return cachedResult.item as Gradient | null;
  }
  // Tokenize and parse component values to extract the gradient function node
  const tokens = tokenize({ css: trimmedValue });
  const componentValues = parseListOfComponentValues(tokens);
  if (componentValues.length !== 1 || !isFunctionNode(componentValues[0])) {
    setCache(cacheKey, null);
    return null;
  }
  const fnNode = componentValues[0];
  const rawType = fnNode.getName();
  const normalizedType = rawType.toLowerCase();
  if (!IS_GRADIENT.test(normalizedType)) {
    setCache(cacheKey, null);
    return null;
  }
  const hasVar = hasVarFunction(fnNode.value);
  const preserveCase = options.format === VAL_SPEC && hasVar;
  const type = preserveCase ? rawType : normalizedType;
  // Extract the inner value of the gradient function from its node children
  const gradValue = fnNode.value.map(node => node.toString()).join('');
  if (gradValue) {
    const [lineOrColorStop, ...itemList] = splitValue(gradValue, {
      delimiter: ',',
      preserveComment: true
    } as SplitValueOptions);
    if (!lineOrColorStop) {
      setCache(cacheKey, null);
      return null;
    }
    const [firstPart] = splitColorStop(lineOrColorStop);
    if (firstPart && isValidColor(splitValue(firstPart).join(' '), COLOR_OPT)) {
      itemList.unshift(lineOrColorStop);
      const { colorStops, valid } = validateColorStopList(
        itemList,
        normalizedType,
        options
      );
      if (valid) {
        const res: Gradient = {
          value: trimmedValue,
          type: type as GradientType,
          colorStopList: colorStops as ColorStopList
        };
        setCache(cacheKey, res);
        return res;
      }
    } else if (itemList.length > 1) {
      const lineOpt: Options = preserveCase
        ? { ...options, preserveCase: true }
        : options;
      const { line: gradientLine, valid: validLine } = validateGradientLine(
        splitValue(lineOrColorStop).join(' '),
        normalizedType,
        lineOpt
      );
      const { colorStops, valid: validColorStops } = validateColorStopList(
        itemList,
        normalizedType,
        options
      );
      if (validLine && validColorStops) {
        const res: Gradient = {
          value: trimmedValue,
          type: type as GradientType,
          gradientLine,
          colorStopList: colorStops as ColorStopList
        };
        setCache(cacheKey, res);
        return res;
      }
    }
  }
  setCache(cacheKey, null);
  return null;
};
