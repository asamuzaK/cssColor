/**
 * util.test
 */

/* api */
import { afterEach, assert, beforeEach, describe, it } from 'vitest';

/* test */
import { SyntaxFlag } from '@csstools/css-color-parser';
import {
  isFunctionNode,
  parseComponentValue
} from '@csstools/css-parser-algorithms';
import { tokenize } from '@csstools/css-tokenizer';
import { lruCache } from '../src/utils/cache';
import {
  MAX_LENGTH,
  MAX_LENGTH_EXTEND,
  NONE,
  VAL_MIX,
  VAL_SPEC
} from '../src/utils/constant';
import * as util from '../src/utils/util';

beforeEach(() => {
  lruCache.clear();
});

afterEach(() => {
  lruCache.clear();
});

describe('get max length', () => {
  const func = util.getMaxLength;

  it('should return default max length when value is not a string', () => {
    assert.strictEqual(func(), MAX_LENGTH);
  });

  it('should return default max length when maxLength exceeds', () => {
    const opt = { maxLength: 1025 };
    assert.strictEqual(func(opt), MAX_LENGTH);
  });

  it('should return default max length when maxLength equals default', () => {
    const opt = { maxLength: 1024 };
    assert.strictEqual(func(opt), MAX_LENGTH);
  });

  it('should respect maxLength option when within limit', () => {
    const opt = { maxLength: 1023 };
    assert.strictEqual(func(opt), 1023);
  });

  it('should return extended max length when extend is true and value is not a string', () => {
    assert.strictEqual(func({}, true), MAX_LENGTH_EXTEND);
  });

  it('should return extended max length when extend is true and maxLength exceeds or equals limit', () => {
    const optExceeds = { maxLength: MAX_LENGTH_EXTEND + 1 };
    assert.strictEqual(func(optExceeds, true), MAX_LENGTH_EXTEND);

    const optEquals = { maxLength: MAX_LENGTH_EXTEND };
    assert.strictEqual(func(optEquals, true), MAX_LENGTH_EXTEND);
  });

  it('should respect maxLength option when within extended limit', () => {
    const opt = { maxLength: MAX_LENGTH_EXTEND - 1 };
    assert.strictEqual(func(opt, true), MAX_LENGTH_EXTEND - 1);
  });
});

describe('split value', () => {
  const func = util.splitValue;

  it('should throw TypeError if value is not a string', () => {
    assert.throws(() => func(123 as any), TypeError);
  });

  it('should return empty array if value exceeds extended max length', () => {
    const value = 'a'.repeat(MAX_LENGTH_EXTEND + 1);
    const res = func(value);
    assert.deepEqual(res, []);
  });

  it('should return array if value is within extended max length', () => {
    const value = 'a'.repeat(MAX_LENGTH_EXTEND - 1);
    const res = func(value, { maxLength: MAX_LENGTH_EXTEND - 1 });
    assert.deepEqual(res, [value]);
  });

  it('should split value by whitespace by default', () => {
    const res = func('10px 20px 30px');
    assert.deepEqual(res, ['10px', '20px', '30px']);
  });

  it('should split value by comma delimiter', () => {
    const res = func('red, green, blue', { delimiter: ',' });
    assert.deepEqual(res, ['red', 'green', 'blue']);
  });

  it('should split value by slash delimiter', () => {
    const res = func('10px / 20px', { delimiter: '/' });
    assert.deepEqual(res, ['10px', '20px']);
  });

  it('should not split inside nested parenthesis or function calls', () => {
    const res = func('rgb(255, 0, 0) calc(100% - 10px)');
    assert.deepEqual(res, ['rgb(255, 0, 0)', 'calc(100% - 10px)']);
  });

  it('should strip comments by default', () => {
    const res = func('/* comment */ 10px 20px');
    assert.deepEqual(res, ['10px', '20px']);
  });

  it('should preserve comments when preserveComment is true', () => {
    const resComma = func('10px /* c */, 20px', {
      delimiter: ',',
      preserveComment: true
    });
    assert.deepEqual(resComma, ['10px /* c */', '20px']);

    const resSlash = func('10px /* c */ / 20px', {
      delimiter: '/',
      preserveComment: true
    });
    assert.deepEqual(resSlash, ['10px /* c */', '20px']);
  });

  it('should ignore preserveComment if delimiter is invalid', () => {
    const resSpace = func('10px /* c */ 20px', {
      delimiter: ' ',
      preserveComment: true
    });
    assert.deepEqual(resSpace, ['10px', '20px']);
  });

  it('should not preserve comments if preserveComment is false', () => {
    const resComma = func('10px /* c */, 20px', {
      delimiter: ',',
      preserveComment: false
    });
    assert.deepEqual(resComma, ['10px', '20px']);
  });

  it('should skip whitespace when currentStr already ends with space', () => {
    const res = func('a /* c */  b, d', { delimiter: ',' });
    assert.deepEqual(res, ['a b', 'd']);
  });

  it('should return cached result on second call with same params', () => {
    const res1 = func('10px 20px');
    const res2 = func('10px 20px');
    assert.deepEqual(res1, res2, 'should return cached instance');
  });
});

describe('extract dashed ident', () => {
  const func = util.extractDashedIdent;

  it('should throw TypeError if value is not a string', () => {
    assert.throws(() => func(123 as any), TypeError);
  });

  it('should return empty array if value is trimmed to empty string', () => {
    const res = func(' ');
    assert.deepEqual(res, []);
  });

  it('should extract dashed idents from string', () => {
    const res = func('var(--foo) var(--bar)');
    assert.deepEqual(res, ['--foo', '--bar']);
  });

  it('should remove duplicate dashed idents', () => {
    const res = func('--foo --bar --foo --baz');
    assert.deepEqual(res, ['--foo', '--bar', '--baz']);
  });

  it('should return empty array if no dashed idents found', () => {
    const res = func('foo bar baz');
    assert.deepEqual(res, []);
  });

  it('should return cached result on second call', () => {
    const res1 = func('var(--test)');
    const res2 = func('var(--test)');
    assert.deepEqual(res1, res2, 'should return cached instance');
  });
});

describe('round to precision', () => {
  const func = util.roundToPrecision;

  it('should throw TypeError if value is not a finite number', () => {
    assert.throws(() => func(NaN), TypeError);
  });

  it('should throw TypeError if bit is not a finite number', () => {
    assert.throws(() => func(1.234, NaN), TypeError);
  });

  it('should throw RangeError if bit is out of range', () => {
    assert.throws(() => func(1.234, -1), RangeError);
    assert.throws(() => func(1.234, 17), RangeError);
  });

  it('should round to nearest integer when bit is 0', () => {
    assert.strictEqual(func(1.4), 1);
    assert.strictEqual(func(1.5), 2);
  });

  it('should format precision based on bit value', () => {
    assert.strictEqual(func(12.34567, 8), 12.3);
    assert.strictEqual(func(12.34567, 10), 12.35);
    assert.strictEqual(func(12.34567, 12), 12.346);
    assert.strictEqual(func(12.34567, 16), 12.3457);
  });
});

describe('resolve length in pixels', () => {
  const func = util.resolveLengthInPixels;

  it('should return NaN if value exceeds max length', () => {
    const value = 'a'.repeat(11);
    const res = func(value, null, { maxLength: 10 });
    assert.strictEqual(Number.isNaN(res), true);
  });

  it('should resolve absolute font size keywords', () => {
    const opt = { dimension: { rem: 16 } } as any;
    assert.strictEqual(func('medium', undefined, opt), 16);
    assert.strictEqual(func('large', undefined, opt), 18);
  });

  it('should resolve relative font size keywords', () => {
    const opt = { dimension: { em: 16 } } as any;
    assert.strictEqual(func('larger', undefined, opt), 19.2);
  });

  it('should return NaN for unknown string keywords', () => {
    assert.isNaN(func('unknown', undefined));
  });

  it('should resolve absolute length units', () => {
    assert.strictEqual(func(10, 'px'), 10);
    assert.strictEqual(func(1, 'in'), 96);
    assert.strictEqual(func(1, 'pt'), 96 / 72);
  });

  it('should resolve relative length units using dimension options', () => {
    const opt = { dimension: { em: 16, rem: 16 } } as any;
    assert.strictEqual(func(2, 'rem', opt), 32);
    assert.strictEqual(func(2, 'em', opt), 32);
    assert.strictEqual(func(2, 'ex', opt), 16);
  });

  it('should resolve viewport length units', () => {
    const opt = { dimension: { vh: 100, vw: 200 } } as any;
    assert.strictEqual(func(10, 'vh', opt), 1000);
    assert.strictEqual(func(10, 'vw', opt), 2000);
    assert.strictEqual(func(10, 'vmin', opt), 1000);
    assert.strictEqual(func(10, 'vmax', opt), 2000);
    assert.strictEqual(func(10, 'vb', opt), 1000);
    assert.strictEqual(func(10, 'vi', opt), 2000);
  });

  it('should use callback in dimension options if provided', () => {
    const opt = {
      dimension: {
        callback: (unit: string) => (unit === 'custom' ? 10 : NaN)
      }
    } as any;
    assert.strictEqual(func(2, 'custom', opt), 20);
  });

  it('should return NaN for unsupported units or invalid values', () => {
    assert.isNaN(func(10, 'unknown_unit'));
    assert.isNaN(func(NaN, 'px'));
  });

  it('should resolve relative length units scaled by rem option', () => {
    const opt = { dimension: { rem: 16 } } as any;
    assert.strictEqual(func(2, 'rch', opt), 16);
    assert.strictEqual(func(2, 'rlh', opt), 38.4);
  });

  it('should call callback function and handle fallback to NaN', () => {
    const optValid = {
      dimension: {
        callback: (u: string) => (u === 'custom' ? 10 : Number.NaN)
      }
    } as any;
    assert.strictEqual(func(2, 'custom', optValid), 20);

    const optNull = {
      dimension: {
        callback: () => null
      }
    } as any;
    assert.isNaN(func(2, 'unknown', optNull));
    const optUndefined = {
      dimension: {
        callback: () => undefined
      }
    } as any;
    assert.isNaN(func(2, 'unknown', optUndefined));
  });

  it('should resolve length when dimension has a matching unit', () => {
    const opt = {
      dimension: {
        pt: 2,
        custom: 10
      }
    };
    assert.strictEqual(func(2, 'custom', opt), 20);
    assert.strictEqual(func(5, 'pt', opt), 10);
  });

  it('should handle case-insensitive unit lookup in dimension object', () => {
    const opt = {
      dimension: {
        rem: 20
      }
    };
    assert.strictEqual(func(3, 'REM', opt), 60);
  });

  it('should return NaN when the dimension value is not a number', () => {
    const opt = {
      dimension: {
        custom: '10px',
        invalid: null
      }
    } as any;
    assert.isNaN(func(2, 'custom', opt));
    assert.isNaN(func(2, 'invalid', opt));
  });

  it('should resolve "vb" when vh is a number, otherwise return NaN', () => {
    const optValid = { dimension: { vh: 10 } };
    const optInvalid = { dimension: {} };
    assert.strictEqual(func(2, 'vb', optValid), 20);
    assert.isNaN(func(2, 'vb', optInvalid));
  });

  it('should resolve "vi" when vw is a number, otherwise return NaN', () => {
    const optValid = { dimension: { vw: 15 } };
    const optInvalid = { dimension: {} };
    assert.strictEqual(func(2, 'vi', optValid), 30);
    assert.isNaN(func(2, 'vi', optInvalid));
  });

  it('should resolve "vmax" unit using the larger dimension', () => {
    const optValid = { dimension: { vh: 10, vw: 20 } };
    const optMissingVh = { dimension: { vw: 20 } };
    const optMissingVw = { dimension: { vh: 10 } };
    assert.strictEqual(func(2, 'vmax', optValid), 40);
    assert.isNaN(func(2, 'vmax', optMissingVh));
    assert.isNaN(func(2, 'vmax', optMissingVw));
  });

  it('should resolve "vmin" unit using the smaller dimension', () => {
    const optValid = { dimension: { vh: 10, vw: 20 } };
    const optMissingVh = { dimension: { vw: 20 } };
    const optMissingVw = { dimension: { vh: 10 } };
    assert.strictEqual(func(2, 'vmin', optValid), 20);
    assert.isNaN(func(2, 'vmin', optMissingVh));
    assert.isNaN(func(2, 'vmin', optMissingVw));
  });
});

describe('number to hex string', () => {
  const func = util.numberToHexString;

  it('should throw TypeError if value is not a finite number', () => {
    assert.throws(() => func(NaN), TypeError);
  });

  it('should throw RangeError if value is out of 0-255 range', () => {
    assert.throws(() => func(-1), RangeError);
    assert.throws(() => func(256), RangeError);
  });

  it('should convert number to 2-digit hex string', () => {
    assert.strictEqual(func(0), '00');
    assert.strictEqual(func(15), '0f');
    assert.strictEqual(func(16), '10');
    assert.strictEqual(func(255), 'ff');
  });
});

describe('parse hex alpha', () => {
  const func = util.parseHexAlpha;

  it('should throw TypeError if input is not a string', () => {
    assert.throws(() => func(123 as any), TypeError);
  });

  it('should throw SyntaxError if input is an empty string', () => {
    assert.throws(() => func(''), SyntaxError);
  });

  it('should return 0 for hex values representing 0 or less', () => {
    assert.strictEqual(func('00'), 0);
  });

  it('should return 1 for hex values representing 255 or more', () => {
    assert.strictEqual(func('ff'), 1);
    assert.strictEqual(func('FF'), 1);
  });

  it('should parse mapped exact percentage hex values correctly', () => {
    assert.strictEqual(func('80'), 0.5);
    assert.strictEqual(func('40'), 0.25);
  });

  it('should parse non-mapped hex values rounded to PPTH precision', () => {
    assert.strictEqual(func('41'), 0.255);
  });
});

describe('has zero division in calc', () => {
  const func = util.hasZeroDivisionInCalc;

  const getFuncValues = (css: string) => {
    const component = parseComponentValue(tokenize({ css }));
    assert.isTrue(isFunctionNode(component));
    return isFunctionNode(component) ? component.value : [];
  };

  it('should return true for direct division by zero', () => {
    assert.strictEqual(func(getFuncValues('calc(0 / 0)')), true);
    assert.strictEqual(func(getFuncValues('calc(1 / 0)')), true);
    assert.strictEqual(func(getFuncValues('calc(10 / 0.0)')), true);
    assert.strictEqual(func(getFuncValues('calc(1/0)')), true);
  });

  it('should return true for nested calc() or math function containing division by zero', () => {
    assert.strictEqual(func(getFuncValues('calc(1 + calc(0 / 0))')), true);
    assert.strictEqual(func(getFuncValues('calc(1 + min(1, 0 / 0))')), true);
    assert.strictEqual(func(getFuncValues('calc(1 + max(0, 1 / 0))')), true);
  });

  it('should return false for valid non-zero division', () => {
    assert.strictEqual(func(getFuncValues('calc(1 / 2)')), false);
    assert.strictEqual(func(getFuncValues('calc(0 / 1)')), false);
    assert.strictEqual(func(getFuncValues('calc(10 / 0.5)')), false);
  });

  it('should return false when there is no division operator', () => {
    assert.strictEqual(func(getFuncValues('calc(1 + 0)')), false);
    assert.strictEqual(func(getFuncValues('calc(1 * 0)')), false);
    assert.strictEqual(func(getFuncValues('calc(NaN)')), false);
  });

  it('should return false for non-calc nested functions containing division by zero', () => {
    assert.strictEqual(func(getFuncValues('calc(foo(1 / 0))')), false);
  });

  it('should return false for empty values array', () => {
    assert.strictEqual(func([]), false);
  });
});

describe('parse color generic', () => {
  const func = util.parseColorGeneric;

  it('should parse valid color string into color data', () => {
    const res = func('rgb(255, 0, 0)');
    assert.isNotNull(res);
    assert.strictEqual(res?.colorNotation, 'rgb');
  });

  it('should parse valid color string into color data', () => {
    const res = func('RGB(255, 0, 0)');
    assert.isNotNull(res);
    assert.strictEqual(res?.colorNotation, 'rgb');
  });

  it('should parse valid legacy color string into color data with alpha', () => {
    const res = func('rgba(255, 0, 0, 12.3456789%)');
    assert.isNotNull(res);
    assert.strictEqual(res?.colorNotation, 'rgb');
    assert.strictEqual(res?.alpha, 0.123456789);
  });

  it('should parse valid color string into color data with alpha', () => {
    const res = func('rgb(255 0 0 / 12.3456789%)');
    assert.isNotNull(res);
    assert.strictEqual(res?.colorNotation, 'rgb');
    assert.strictEqual(res?.alpha, 0.123456789);
  });

  it('should parse valid color function', () => {
    const res = func('oklab(0.5 0.1 0.1)');
    assert.isNotNull(res);
    assert.strictEqual(res?.colorNotation, 'oklab');
  });

  it('should parse valid color function with none', () => {
    const res = func('oklab(0.5 none 0.1)');
    assert.isNotNull(res);
    assert.strictEqual(res?.colorNotation, 'oklab');
    assert.deepEqual(res?.channels, [0.5, NaN, 0.1]);
    assert.strictEqual(res?.syntaxFlags?.has(SyntaxFlag.HasNoneKeywords), true);
  });

  it('should parse valid color() function ', () => {
    const res = func('color(srgb 0.5 0.1 0.1 / 0.3)');
    assert.isNotNull(res);
    assert.strictEqual(res?.colorNotation, 'srgb');
    assert.deepEqual(res?.channels, [0.5, 0.1, 0.1]);
    assert.strictEqual(res?.alpha, 0.3);
  });

  it('should return null when components cannot be parsed', () => {
    assert.isNull(func(''));
    assert.isNull(func('   '));
  });

  it('should return null for invalid color string', () => {
    const res = func('invalid-color-value');
    assert.isNull(res);
  });

  it('should return null when parsing an invalid syntax', () => {
    const res = func(')');
    assert.isNull(res);
  });

  it('should return null for VAL_SPEC when non-legacy function contains calc(NaN)', () => {
    const res = func('oklch(0.5 0.1 calc(NaN))', { format: VAL_SPEC });
    assert.isNull(res);
  });

  it('should return null for VAL_SPEC when non-legacy function contains calc(infinity)', () => {
    assert.isNull(func('oklch(0.5 0.1 calc(infinity))', { format: VAL_SPEC }));
    assert.isNull(
      func('color(srgb calc(-Infinity) 0 0)', { format: VAL_SPEC })
    );
  });

  it('should return null for VAL_SPEC when non-legacy function contains calc(0 / 0)', () => {
    assert.isNull(func('oklch(0.5 0.1 calc(0 / 0))', { format: VAL_SPEC }));
  });

  it('should not abort for VAL_SPEC on legacy rgb/rgba/hsl/hsla/hwb functions', () => {
    const res = func('rgba(0, 0, 0, calc(NaN))', { format: VAL_SPEC });
    assert.isNotNull(res);
    assert.strictEqual(res?.colorNotation, 'rgb');
    assert.deepEqual(res?.channels, [0, 0, 0]);
    assert.strictEqual(res?.alpha, 0);
  });

  it('should not abort when format is not VAL_SPEC', () => {
    const res = func('oklch(0.5 0.1 calc(NaN))');
    assert.isNotNull(res);
    assert.strictEqual(res?.colorNotation, 'oklch');
    assert.deepEqual(res?.channels, [0.5, 0.1, 0]);
    assert.strictEqual(res?.alpha, 1);
  });

  it('should parse normally for VAL_SPEC when calc() has no NaN or infinity', () => {
    const res = func('oklch(0.5 0.1 calc(0.2 + 0.1))', { format: VAL_SPEC });
    assert.isNotNull(res);
    assert.strictEqual(res?.colorNotation, 'oklch');
    assert.strictEqual(res?.channels[0], 0.5);
    assert.strictEqual(res?.channels[1], 0.1);
    assert.closeTo(res?.channels[2], 0.3, 1e-12);
    assert.strictEqual(res?.alpha, 1);
  });

  it('should parse color-mix() in hwb channels without clamp', () => {
    const res = func(
      'color-mix(in hwb, oklch(1 0.399 336.3) 100%, rgb(0, 0, 0) 0%)'
    );
    assert.deepEqual(res, {
      alpha: 1,
      channels: [310.05096385, 35.85635794, -59.33058933],
      colorNotation: 'hwb',
      syntaxFlags: new Set(['color-mix'])
    });
  });

  it('should parse color-mix() in hsl channels without clamp', () => {
    const res = func(
      'color-mix(in hsl, color(display-p3 0 1 0) 100%, rgb(0, 0, 0) 0%)'
    );
    assert.deepEqual(res, {
      alpha: 1,
      channels: [127.88028828, 301.9517233, 25.33303377],
      colorNotation: 'hsl',
      syntaxFlags: new Set(['color-mix'])
    });
  });

  it('should parse color-mix() in hsl channel when hsl hue is none', () => {
    const res = func(
      'color-mix(in hsl, hwb(none none none), hsl(none 0.2 0.4))'
    );
    assert.deepEqual(res, {
      alpha: 1,
      channels: [Number.NaN, 0.2, 0.4],
      colorNotation: 'hsl',
      syntaxFlags: new Set(['color-mix'])
    });
  });

  it('should parse color-mix() in hwb channel when hwb hue is none', () => {
    const res = func(
      'color-mix(in hwb, hsl(none none none), hwb(none 0.2 0.4))'
    );
    assert.deepEqual(res, {
      alpha: 1,
      channels: [Number.NaN, 0.2, 0.4],
      colorNotation: 'hwb',
      syntaxFlags: new Set(['color-mix'])
    });
  });
});

describe('parse channel value', () => {
  const func = util.parseChannelValue;

  it('should return finite numbers as-is and fallback non-finite numbers to 0', () => {
    assert.strictEqual(func(0), 0);
    assert.strictEqual(func(120), 120);
    assert.strictEqual(func(-12.5), -12.5);
    assert.strictEqual(func(Number.NaN), 0);
    assert.strictEqual(func(Number.POSITIVE_INFINITY), 0);
    assert.strictEqual(func(Number.NEGATIVE_INFINITY), 0);
  });

  it('should return 0 for empty, whitespace-only, or none strings', () => {
    assert.strictEqual(func(''), 0);
    assert.strictEqual(func('   '), 0);
    assert.strictEqual(func(NONE), 0);
    assert.strictEqual(func('NONE'), 0);
    assert.strictEqual(func(' none '), 0);
  });

  it('should parse percentage strings into numeric values and fallback invalid ones to 0', () => {
    assert.strictEqual(func('0%'), 0);
    assert.strictEqual(func('50%'), 50);
    assert.strictEqual(func(' 33.3333% '), 33.3333);
    assert.strictEqual(func('-20%'), -20);
    assert.strictEqual(func('NaN%'), 0);
    assert.strictEqual(func('abc%'), 0);
  });

  it('should parse numeric strings and fallback invalid ones to 0', () => {
    assert.strictEqual(func('128'), 128);
    assert.strictEqual(func(' 0.5 '), 0.5);
    assert.strictEqual(func('NaN'), 0);
    assert.strictEqual(func('Infinity'), 0);
    assert.strictEqual(func('abc'), 0);
  });
});

describe('normalize hex color channels', () => {
  const func = util.normalizeHexColorChannels;

  it('should keep numeric channels and preserve color space', () => {
    const res = func(['srgb', 0.2, 0.4, 0.6, 0.8]);
    assert.deepEqual(res, ['srgb', 0.2, 0.4, 0.6, 0.8]);
  });

  it('should normalize none and percentage strings into finite numbers', () => {
    assert.deepEqual(func(['hsl', NONE, '0%', '100%', 1]), [
      'hsl',
      0,
      0,
      100,
      1
    ]);
    assert.deepEqual(func(['hwb', '180', '50.1961%', NONE, 0.5]), [
      'hwb',
      180,
      50.1961,
      0,
      0.5
    ]);
  });

  it('should fallback non-finite numbers and invalid strings to 0', () => {
    assert.deepEqual(
      func(['hsl', Number.NaN, 'abc%', 'Infinity', Number.NEGATIVE_INFINITY]),
      ['hsl', 0, 0, 0, 0]
    );
  });
});

describe('normalize color channels', () => {
  const func = util.normalizeColorChannels;

  it('should keep each channel values', () => {
    const res = func(['srgb', 0.2, 0.4, 0.6, 0.8]);
    assert.deepEqual(res, ['srgb', 0.2, 0.4, 0.6, 0.8]);
  });

  it('should convert none to 0 in each channels', () => {
    const res = func(['srgb', NONE, NONE, NONE, NONE]);
    assert.deepEqual(res, ['srgb', 0, 0, 0, 0]);
  });
});

describe('resolve invalid color value', () => {
  const func = util.resolveInvalidColorValue;

  it('should return null for hex, hexAlpha, hsl, hwb, or VAL_MIX formats', () => {
    assert.isNull(func('hex'));
    assert.isNull(func('hexAlpha'));
    assert.isNull(func('hsl'));
    assert.isNull(func('hwb'));
    assert.isNull(func(VAL_MIX));
  });

  it('should return empty string when format is VAL_SPEC', () => {
    assert.strictEqual(func(VAL_SPEC), '');
  });

  it('should return null for default format when nullable is true', () => {
    assert.isNull(func('rgb', true));
  });

  it('should return fallback channels for non-nullable format', () => {
    assert.deepEqual(func('rgb', false), ['srgb', NONE, NONE, NONE, NONE]);
  });

  it('should return fallback channels in string when stringify is true', () => {
    assert.strictEqual(
      func('rgb', false, true),
      'color(srgb none none none / none)'
    );
  });
});

describe('parse components', () => {
  const func = util.parseComponents;

  it('should return component parts ignoring comments and whitespace', () => {
    const res = func('/* comment */ 10px   20px /* another */');
    assert.deepEqual(res, ['10px', '20px']);
  });

  it('should handle single value correctly', () => {
    const res = func('100px');
    assert.deepEqual(res, ['100px']);
  });
});
