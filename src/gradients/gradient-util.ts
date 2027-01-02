/**
 * Utilities for parsing and validating CSS gradients.
 */

import { TokenType, tokenize } from '@csstools/css-tokenizer';
import { isValidColor, resolveColor } from '../resolvers/resolve-color';
import { Options, ValidateGradientLine, ValidateColorStops } from '../typedef';
import { isString } from '../utils/common';
import { cssCalc } from '../utils/css-calc-var';
import {
  isAngleCalculation,
  isAnglePercentageCalculation,
  isLengthPercentageCalculation
} from '../utils/length-percentage';
import { parseComponents, splitValue } from '../utils/util';

/* Constants */
import {
  ANGLE,
  CS_HUE,
  CS_RECT,
  FN_CALC,
  GRADIENT,
  LENGTH,
  NUM,
  NUM_POSITIVE,
  PCT,
  VAL_SPEC
} from '../utils/constant';
const { Function: FUNC } = TokenType;
const DIM_ANGLE = `${NUM}(?:${ANGLE})|0`;
const DIM_LEN = `${NUM}(?:${LENGTH})|0`;
const DIM_LEN_PCT = `${DIM_LEN}|${PCT}`;
const DIM_LEN_PCT_POSI = `${NUM_POSITIVE}(?:${LENGTH}|%)|0`;
const DIM_LEN_POSI = `${NUM_POSITIVE}(?:${LENGTH})|0`;
const CTR = 'center';
const L_R = 'left|right';
const T_B = 'top|bottom';
const S_E = 'start|end';
const AXIS_X = `${L_R}|x-(?:${S_E})`;
const AXIS_Y = `${T_B}|y-(?:${S_E})`;
const BLOCK = `block-(?:${S_E})`;
const INLINE = `inline-(?:${S_E})`;
const POS_1 = `${CTR}|${AXIS_X}|${AXIS_Y}|${BLOCK}|${INLINE}|${DIM_LEN_PCT}`;
const POS_2 = [
  `(?:${CTR}|${AXIS_X})\\s+(?:${CTR}|${AXIS_Y})`,
  `(?:${CTR}|${AXIS_Y})\\s+(?:${CTR}|${AXIS_X})`,
  `(?:${CTR}|${AXIS_X}|${DIM_LEN_PCT})\\s+(?:${CTR}|${AXIS_Y}|${DIM_LEN_PCT})`,
  `(?:${CTR}|${BLOCK})\\s+(?:${CTR}|${INLINE})`,
  `(?:${CTR}|${INLINE})\\s+(?:${CTR}|${BLOCK})`,
  `(?:${CTR}|${S_E})\\s+(?:${CTR}|${S_E})`
].join('|');
const POS_4 = [
  `(?:${AXIS_X})\\s+(?:${DIM_LEN_PCT})\\s+(?:${AXIS_Y})\\s+(?:${DIM_LEN_PCT})`,
  `(?:${AXIS_Y})\\s+(?:${DIM_LEN_PCT})\\s+(?:${AXIS_X})\\s+(?:${DIM_LEN_PCT})`,
  `(?:${BLOCK})\\s+(?:${DIM_LEN_PCT})\\s+(?:${AXIS_Y})\\s+(?:${DIM_LEN_PCT})`,
  `(?:${INLINE})\\s+(?:${DIM_LEN_PCT})\\s+(?:${BLOCK})\\s+(?:${DIM_LEN_PCT})`,
  `(?:${S_E})\\s+(?:${DIM_LEN_PCT})\\s+(?:${S_E})\\s+(?:${DIM_LEN_PCT})`
].join('|');
const RAD_EXTENT = '(?:clos|farth)est-(?:corner|side)';
const RAD_SIZE = [
  `${RAD_EXTENT}(?:\\s+${RAD_EXTENT})?`,
  `${DIM_LEN_POSI}`,
  `(?:${DIM_LEN_PCT_POSI})\\s+(?:${DIM_LEN_PCT_POSI})`
].join('|');
const RAD_SHAPE = 'circle|ellipse';
const FROM_ANGLE = `from\\s+(?:${DIM_ANGLE})`;
const AT_POSITION = `at\\s+(?:${POS_1}|${POS_2}|${POS_4})`;
const TO_SIDE_CORNER = `to\\s+(?:(?:${L_R})(?:\\s(?:${T_B}))?|(?:${T_B})(?:\\s(?:${L_R}))?)`;
const IN_COLOR_SPACE = `in\\s+(?:${CS_RECT}|${CS_HUE})`;
const INVALID_COLOR_FALLBACK = 'color(srgb none none none / none)';
const COLOR_OPT = {
  format: VAL_SPEC,
  nullable: true
};

/* Regular expressions */
const REG_CONIC = /^(?:repeating-)?conic-gradient$/i;
const REG_LINEAR = /^(?:repeating-)?linear-gradient$/i;
const REG_RADIAL = /^(?:repeating-)?radial-gradient$/i;
const REG_GRADIENT = new RegExp(`^${GRADIENT}$`, 'i');
const REG_DEFAULT_POSITION = /at\s+center(?:\s+center)?(?=$|\s+in\s)/i;
const REG_DEFAULT_RADIAL = [
  /ellipse/i,
  /farthest-corner/i,
  REG_DEFAULT_POSITION
];
const REG_DEFAULT_CONIC = [REG_DEFAULT_POSITION];
const REG_DEFAULT_LINEAR = [/^to\s+bottom(?:\s|$)/i, /\sto\s+bottom$/i];
const REG_LINE_CONIC = [
  new RegExp(
    `^${FROM_ANGLE}(?:\\s+${AT_POSITION})?(?:\\s+${IN_COLOR_SPACE})?$`,
    'i'
  ),
  new RegExp(`^${AT_POSITION}(?:\\s+${IN_COLOR_SPACE})?$`, 'i'),
  new RegExp(
    `^${IN_COLOR_SPACE}(?:\\s+${FROM_ANGLE})?(?:\\s+${AT_POSITION})?$`,
    'i'
  )
];
const REG_LINE_LINEAR = [
  new RegExp(
    `^(?:${DIM_ANGLE}|${TO_SIDE_CORNER})(?:\\s+${IN_COLOR_SPACE})?$`,
    'i'
  ),
  new RegExp(
    `^${IN_COLOR_SPACE}(?:\\s+(?:${DIM_ANGLE}|${TO_SIDE_CORNER}))?$`,
    'i'
  )
];
const REG_LINE_RADIAL = [
  new RegExp(
    `^(?:${RAD_SHAPE})(?:\\s+(?:${RAD_SIZE}))?(?:\\s+${AT_POSITION})?(?:\\s+${IN_COLOR_SPACE})?$`,
    'i'
  ),
  new RegExp(
    `^(?:${RAD_SIZE})(?:\\s+(?:${RAD_SHAPE}))?(?:\\s+${AT_POSITION})?(?:\\s+${IN_COLOR_SPACE})?$`,
    'i'
  ),
  new RegExp(`^${AT_POSITION}(?:\\s+${IN_COLOR_SPACE})?$`, 'i'),
  new RegExp(
    `^${IN_COLOR_SPACE}(?:\\s+${RAD_SHAPE})(?:\\s+(?:${RAD_SIZE}))?(?:\\s+${AT_POSITION})?$`,
    'i'
  ),
  new RegExp(
    `^${IN_COLOR_SPACE}(?:\\s+${RAD_SIZE})(?:\\s+(?:${RAD_SHAPE}))?(?:\\s+${AT_POSITION})?$`,
    'i'
  ),
  new RegExp(`^${IN_COLOR_SPACE}(?:\\s+${AT_POSITION})?$`, 'i')
];
const REG_COLOR_SPACE_LOWER = new RegExp(
  `\\b(?:${CS_RECT}|${CS_HUE})\\b`,
  'gi'
);
const REG_DIM_UNIT_LOWER = new RegExp(
  `(${NUM.replace(/^\[\+-\]\?/, '')})(?:${ANGLE}|${LENGTH})\\b`,
  'gi'
);
const REG_MATH_FN_LOWER = new RegExp(`\\b(?:${FN_CALC})(?=\\()`, 'gi');
const REG_LINE_TOKEN_LOWER =
  /\b(?:to|left|right|top|bottom|circle|ellipse|closest-side|farthest-side|closest-corner|farthest-corner|from|at|center)\b/gi;
const REG_AT_PREFIX = /\bat\s+/i;
const REG_CONIC_DEFAULT_COMPUTED_POS = /(?:^|\s)at\s+50%\s+50%(?=$|\s+in\s)/i;
const REG_IN_BOUNDARY = /\s+in(?=\s|$)/i;
const REG_LENGTH = new RegExp(`^(?:${LENGTH})$`, 'i');
const REG_LINE_CALC = /^(?:calc|min|max|clamp)\(/i;
const REG_NEGATIVE_RADIUS = /^(?:-[\d.]\S*|calc\([^()]*- ?infinity[^()]*\))$/i;
const REG_NONE_KEYWORD = /\bnone\b/i;
const REG_PCT_NUM = /^([+-]?(?:\d+(?:\.\d*)?|\.\d+))%$/;
const REG_RADIUS = new RegExp(`^(?:${DIM_LEN_PCT})$`, 'i');
const REG_VAR_FUNC = /\bvar\(/i;

/**
 * Determines whether gradient casing should be preserved based on options and `var()` usage.
 * @param opt - The conversion or validation options.
 * @param text - The gradient text to inspect for `var()` usage.
 * @returns True if casing should be preserved, otherwise false.
 */
const shouldPreserveGradientCase = (opt: Options, text: string): boolean =>
  opt.format === VAL_SPEC &&
  (Boolean(opt.preserveCase) || REG_VAR_FUNC.test(text));

/**
 * Converts a side-relative offset into a computed coordinate expression.
 * @param side - Axis keyword (`left`, `right`, `top`, or `bottom`).
 * @param offset - Length or percentage offset token.
 * @returns Computed coordinate string for that axis.
 */
const resolveSideOffset = (side: string, offset: string): string => {
  const lowerSide = side.toLowerCase();
  if (lowerSide === 'left' || lowerSide === 'top') {
    return offset;
  }
  const pctMatch = REG_PCT_NUM.exec(offset);
  if (pctMatch?.[1] !== undefined) {
    const num = Number(pctMatch[1]);
    return `${100 - num}%`;
  }
  return `calc(100% - ${offset})`;
};

/**
 * Normalizes a gradient `at` position expression so horizontal axis keywords
 * precede vertical axis keywords when applicable.
 * @param pos - The position component string following `at`.
 * @returns The normalized position string.
 */
const normalizeAtPosition = (pos: string): string => {
  const parts = parseComponents(pos);
  if (parts.length === 4) {
    const [a0, a1, b0, b1] = parts as [string, string, string, string];
    const first = `${a0} ${a1}`;
    const second = `${b0} ${b1}`;
    const isHoriz1 =
      a0.toLowerCase() === 'left' || a0.toLowerCase() === 'right';
    const isHoriz2 =
      b0.toLowerCase() === 'left' || b0.toLowerCase() === 'right';
    if (!isHoriz1 && isHoriz2) {
      return `${second} ${first}`;
    }
  }
  if (parts.length === 2) {
    const [a, b] = parts as [string, string];
    const pair = `${a.toLowerCase()} ${b.toLowerCase()}`;
    const swapPairs = new Set([
      'bottom right',
      'top left',
      'center left',
      'top center'
    ]);
    if (swapPairs.has(pair)) {
      return `${b} ${a}`;
    }
  }
  return pos;
};

/**
 * Resolves a gradient `at` position expression into a computed `x y` pair.
 * @param pos - The position component string following `at`.
 * @returns The computed position string.
 */
const resolveComputedAtPosition = (pos: string): string => {
  const parts = parseComponents(pos);
  const lowerParts = parts.map(p => p.toLowerCase());
  if (parts.length === 1) {
    const [p0] = lowerParts;
    if (p0 === 'left') {
      return '0% 50%';
    }
    if (p0 === 'right') {
      return '100% 50%';
    }
    if (p0 === 'top') {
      return '50% 0%';
    }
    if (p0 === 'bottom') {
      return '50% 100%';
    }
    return `${parts[0]} 50%`;
  }
  if (parts.length === 2) {
    const [a, b] = parts as [string, string];
    const [la, lb] = lowerParts as [string, string];
    const isVertA = la === 'top' || la === 'bottom';
    const isHorizB = lb === 'left' || lb === 'right';
    const x = isVertA || isHorizB ? b : a;
    const y = isVertA || isHorizB ? a : b;
    const resolveAxis = (val: string, fallback: string): string => {
      const lv = val.toLowerCase();
      if (lv === CTR) {
        return fallback;
      }
      if (lv === 'left' || lv === 'top') {
        return '0%';
      }
      if (lv === 'right' || lv === 'bottom') {
        return '100%';
      }
      return val;
    };
    return `${resolveAxis(x, '50%')} ${resolveAxis(y, '50%')}`;
  }
  const [s1, o1, s2, o2] = parts as [string, string, string, string];
  const c1 = resolveSideOffset(s1, o1);
  const c2 = resolveSideOffset(s2, o2);
  const isHoriz1 = s1.toLowerCase() === 'left' || s1.toLowerCase() === 'right';
  return isHoriz1 ? `${c1} ${c2}` : `${c2} ${c1}`;
};

/**
 * Normalizes the `at <position>` segment within a gradient line while keeping
 * any trailing `in <color-space>` clause intact.
 * @param line - The whitespace-collapsed gradient line string.
 * @param opt - The conversion or validation options.
 * @returns The line string with its `at` position normalized.
 */
const normalizeAtInLine = (line: string, opt: Options): string => {
  const atMatch = REG_AT_PREFIX.exec(line);
  if (!atMatch || atMatch.index === undefined) {
    return line;
  }
  const valueStart = atMatch.index + atMatch[0].length;
  const rest = line.slice(valueStart);
  const inMatch = REG_IN_BOUNDARY.exec(rest);
  const valueEnd =
    inMatch && inMatch.index !== undefined ? inMatch.index : rest.length;
  const pos = rest.slice(0, valueEnd).trim();
  const normalizedPos =
    opt.format !== VAL_SPEC
      ? resolveComputedAtPosition(pos)
      : normalizeAtPosition(pos);
  return line.slice(0, valueStart) + normalizedPos + rest.slice(valueEnd);
};

/**
 * Normalizes whitespace, keywords, color spaces, units, and math function names
 * in a validated gradient line unless casing preservation is requested.
 * @param line - The gradient line string to normalize.
 * @param opt - The conversion or validation options.
 * @returns The normalized gradient line string.
 */
const normalizeGradientLineText = (line: string, opt: Options): string => {
  const collapsed = line.replace(/\s+/g, ' ').trim();
  if (!collapsed || shouldPreserveGradientCase(opt, collapsed)) {
    return collapsed;
  }
  return normalizeAtInLine(collapsed, opt)
    .replace(REG_LINE_TOKEN_LOWER, match => match.toLowerCase())
    .replace(REG_COLOR_SPACE_LOWER, match => match.toLowerCase())
    .replace(REG_DIM_UNIT_LOWER, (match, num) => {
      const unit = match.slice(num.length).toLowerCase();
      return `${num}${unit}`;
    });
};

/**
 * Normalizes math function names and dimension units in a gradient stop position.
 * @param pos - The position string to normalize.
 * @param opt - The conversion or validation options.
 * @returns The normalized position string.
 */
const normalizeStopPosition = (pos: string, opt: Options): string => {
  const trimmed = pos.replace(/\s+/g, ' ').trim();
  if (!trimmed || shouldPreserveGradientCase(opt, trimmed)) {
    return trimmed;
  }
  return trimmed
    .replace(REG_MATH_FN_LOWER, match => match.toLowerCase())
    .replace(REG_DIM_UNIT_LOWER, (match, num) => {
      const unit = match.slice(num.length).toLowerCase();
      return `${num}${unit}`;
    });
};

/**
 * Extracts and returns the gradient type from a CSS value.
 * @param value - The CSS gradient value.
 * @returns The gradient type function name, or an empty string if invalid.
 */
export const getGradientType = (value: string): string => {
  if (!isString(value)) {
    return '';
  }
  const trimmed = value.trim();
  if (trimmed) {
    const tokens = tokenize({ css: trimmed });
    const [firstToken] = tokens;
    if (firstToken && firstToken[0] === FUNC) {
      const fnName = firstToken[1].slice(0, -1).toLowerCase();
      if (REG_GRADIENT.test(fnName)) {
        return fnName;
      }
    }
  }
  return '';
};

/**
 * Validates the line grammar with dimensions in place of calculations.
 * @param value - The gradient line to validate.
 * @param rules - The gradient line grammar.
 * @param defaults - Patterns for removing default values.
 * @param opt - The conversion options.
 * @returns The normalized line and its validity.
 */
const validateLine = (
  value: string,
  rules: RegExp[],
  defaults: RegExp[],
  opt: Options
): ValidateGradientLine => {
  if (!isString(value)) {
    return { line: '', valid: false };
  }
  const trimmed = value.trim();
  if (!trimmed) {
    return { line: '', valid: true };
  }
  const parts = parseComponents(trimmed);
  const lowerParts = parts.map(part => part.toLowerCase());
  const atIndex = lowerParts.indexOf('at');
  const sizeParts =
    rules === REG_LINE_RADIAL
      ? lowerParts.slice(0, atIndex < 0 ? undefined : atIndex)
      : [];
  const radiusCount = sizeParts.filter(
    part => REG_RADIUS.test(part) || REG_LINE_CALC.test(part)
  ).length;
  const invalidShape =
    (radiusCount === 1 && sizeParts.includes('ellipse')) ||
    (radiusCount === 2 && sizeParts.includes('circle'));
  const calculations: { index: number; angle: boolean; radius: boolean }[] = [];
  const dimensions = [...parts];
  for (const [index, part] of parts.entries()) {
    if (!REG_LINE_CALC.test(part)) {
      continue;
    }
    const angle =
      rules === REG_LINE_LINEAR ||
      (rules === REG_LINE_CONIC && lowerParts[index - 1] === 'from');
    const radius = index < sizeParts.length;
    const valid = angle
      ? isAngleCalculation(part)
      : isLengthPercentageCalculation(part, !radius || radiusCount === 2);
    if (!valid || invalidShape) {
      return { line: value, valid: false };
    }
    calculations.push({ index, angle, radius });
    dimensions[index] = angle ? '1deg' : '1px';
  }
  if (!rules.some(reg => reg.test(dimensions.join(' ')))) {
    return { line: value, valid: false };
  }

  for (const { index, angle, radius } of calculations) {
    const calcOpt = angle ? { ...opt, dimension: {} } : opt;
    const result = cssCalc(parts[index]!, calcOpt);
    if (!result) {
      return { line: value, valid: false };
    }
    const size =
      radius && opt.format !== VAL_SPEC && REG_NEGATIVE_RADIUS.test(result)
        ? result.includes('%')
          ? '0%'
          : '0px'
        : result;
    parts[index] = normalizeStopPosition(size, opt);
  }
  let line = parts.join(' ');
  for (const defaultValue of defaults) {
    line = line.replace(defaultValue, '');
  }
  line = normalizeGradientLineText(line, opt);
  if (rules === REG_LINE_CONIC && opt.format !== VAL_SPEC) {
    line = line
      .replace(REG_CONIC_DEFAULT_COMPUTED_POS, ' ')
      .replace(/\s{2,}/g, ' ')
      .trim();
  }
  return { line, valid: true };
};

/**
 * Validates and normalizes a linear-gradient line definition.
 * @param value - The gradient line value to validate.
 * @param [opt] - The conversion or validation options.
 * @returns An object containing the normalized line and a validity boolean.
 */
export const validateLinearGradientLine = (
  value: string,
  opt: Options = {}
): ValidateGradientLine =>
  validateLine(value, REG_LINE_LINEAR, REG_DEFAULT_LINEAR, opt);

/**
 * Validates and normalizes a radial-gradient line definition.
 * @param value - The gradient line value to validate.
 * @param [opt] - The conversion or validation options.
 * @returns An object containing the normalized line and a validity boolean.
 */
export const validateRadialGradientLine = (
  value: string,
  opt: Options = {}
): ValidateGradientLine =>
  validateLine(value, REG_LINE_RADIAL, REG_DEFAULT_RADIAL, opt);

/**
 * Validates and normalizes a conic-gradient line definition.
 * @param value - The gradient line value to validate.
 * @param [opt] - The conversion or validation options.
 * @returns An object containing the normalized line and a validity boolean.
 */
export const validateConicGradientLine = (
  value: string,
  opt: Options = {}
): ValidateGradientLine =>
  validateLine(value, REG_LINE_CONIC, REG_DEFAULT_CONIC, opt);

/**
 * Validates a gradient line based on the specified gradient type.
 * @param value - The gradient line value to validate.
 * @param type - The type of the gradient.
 * @param [opt] - The conversion or validation options.
 * @returns An object containing the normalized line and a validity boolean.
 */
export const validateGradientLine = (
  value: string,
  type: string,
  opt: Options = {}
): ValidateGradientLine => {
  if (isString(value) && isString(type)) {
    const trimmedValue = value.trim();
    const trimmedType = type.trim();
    if (REG_LINEAR.test(trimmedType)) {
      return validateLinearGradientLine(trimmedValue, opt);
    }
    if (REG_RADIAL.test(trimmedType)) {
      return validateRadialGradientLine(trimmedValue, opt);
    }
    if (REG_CONIC.test(trimmedType)) {
      return validateConicGradientLine(trimmedValue, opt);
    }
  }
  return { line: value, valid: false };
};

/**
 * Splits a color stop or transition hint into its component parts.
 * @param value - The color stop or transition hint string.
 * @returns An array of component parts, retaining comments inside functions.
 */
export const splitColorStop = (value: string): string[] => {
  const parts = parseComponents(value);
  return parts;
};

/**
 * Validates a position value within a gradient color stop or transition hint.
 * @param value - The position component string.
 * @param isConic - Whether the gradient uses angle-percentage positions (conic gradient).
 * @returns True if the position is valid for the given context, otherwise false.
 */
export const isValidPosition = (value: string, isConic: boolean): boolean => {
  if (!isString(value)) {
    return false;
  }
  const trimmed = value.trim();
  if (!trimmed) {
    return false;
  }
  const tokens = tokenize({ css: trimmed });
  const meaningfulTokens = tokens.filter(
    token =>
      token[0] !== TokenType.Whitespace &&
      token[0] !== TokenType.Comment &&
      token[0] !== TokenType.EOF
  );
  if (meaningfulTokens.length === 1) {
    const token = meaningfulTokens[0]!;
    const [type, val, , , detail] = token;
    if (type === TokenType.Number) {
      return Number(val) === 0;
    }
    if (type === TokenType.Percentage) {
      return true;
    }
    if (type === TokenType.Dimension) {
      const unit = (detail as { unit: string }).unit.toLowerCase();
      if (isConic) {
        return ANGLE.split('|').some(u => new RegExp(`^${u}$`, 'i').test(unit));
      }
      return REG_LENGTH.test(unit);
    }
    return false;
  }
  return isConic
    ? isAnglePercentageCalculation(trimmed)
    : isLengthPercentageCalculation(trimmed);
};

/**
 * Validates and resolves a list of gradient color stops and hints.
 * @param list - The array of color stop strings.
 * @param type - The type of the gradient.
 * @param [opt] - The conversion options.
 * @returns An object containing the resolved color stop list and a validity boolean.
 */
export const validateColorStopList = (
  list: string[],
  type: string,
  opt: Options = {}
): ValidateColorStops => {
  if (!Array.isArray(list) || list.length <= 1) {
    return { colorStops: list, valid: false };
  }
  const isConic = REG_CONIC.test(type);
  const isPositionCalculation = isConic
    ? isAnglePercentageCalculation
    : isLengthPercentageCalculation;
  // The dimension option converts lengths to pixels, which conic stops lack
  const calcOpt: Options = isConic ? { ...opt, dimension: {} } : opt;
  const valueList: string[] = [];
  // State tracker: 'color' or 'hint'
  let prevType = '';
  for (const [i, item] of list.entries()) {
    if (!isString(item)) {
      return { colorStops: list, valid: false };
    }
    const parts = splitColorStop(item);
    const [firstPart, ...posParts] = parts;
    if (!firstPart || parts.length > 3) {
      return { colorStops: list, valid: false };
    }
    if (parts.length === 1 && isValidPosition(firstPart, isConic)) {
      // Color hint
      if (i === 0 || prevType === 'hint') {
        return { colorStops: list, valid: false };
      }
      prevType = 'hint';
      // Resolve calc() expressions and clean up comments
      const resolvedHint = isPositionCalculation(firstPart)
        ? cssCalc(firstPart, calcOpt)
        : firstPart;
      valueList.push(normalizeStopPosition(resolvedHint, opt));
      continue;
    }
    // Color stop (1 color + 0 to 2 stop positions)
    const resolvedPosParts: string[] = [];
    for (const position of posParts) {
      if (!isValidPosition(position, isConic)) {
        return { colorStops: list, valid: false };
      }
      // Resolve calc() expressions and clean up comments
      const resolvedPosition = isPositionCalculation(position)
        ? cssCalc(position, calcOpt)
        : position;
      resolvedPosParts.push(normalizeStopPosition(resolvedPosition, opt));
    }
    const color = splitValue(firstPart).join(' ');
    if (!isValidColor(color, COLOR_OPT)) {
      return { colorStops: list, valid: false };
    }
    const resolvedColor = resolveColor(color, opt);
    const isUnresolvedFallback =
      resolvedColor === INVALID_COLOR_FALLBACK && !REG_NONE_KEYWORD.test(color);
    if (
      !resolvedColor ||
      isUnresolvedFallback ||
      !isValidColor(resolvedColor, COLOR_OPT)
    ) {
      return { colorStops: list, valid: false };
    }
    prevType = 'color';
    const resolvedItem =
      resolvedPosParts.length > 0
        ? `${resolvedColor} ${resolvedPosParts.join(' ')}`
        : resolvedColor;
    valueList.push(resolvedItem);
  }
  // The last item must be a color, not a hint
  if (prevType !== 'color') {
    return { colorStops: list, valid: false };
  }
  return { colorStops: valueList, valid: true };
};
