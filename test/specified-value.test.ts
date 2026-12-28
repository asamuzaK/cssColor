/**
 * specified-value.test
 */

/* api */
import { afterEach, assert, beforeEach, describe, it } from 'vitest';
import { TokenType, tokenize } from '@csstools/css-tokenizer';

/* test */
import { lruCache } from '../src/utils/cache';
import { NONE, VAL_COMP, VAL_SPEC } from '../src/utils/constant';
import * as specifiedValue from '../src/resolvers/specified-value';

beforeEach(() => {
  lruCache.clear();
});

afterEach(() => {
  lruCache.clear();
});

describe('has non finite calc', () => {
  const func = (css: string) =>
    specifiedValue.hasNonFiniteCalc(tokenize({ css }));

  it('should return true for NaN or infinity inside calc()', () => {
    assert.isTrue(func('rgb(calc(NaN) 0 0)'));
    assert.isTrue(func('rgb(calc(infinity) 0 0)'));
    assert.isTrue(func('color(srgb calc(-infinity) 0 0)'));
    assert.isTrue(func('color-mix(in oklch, red calc(NaN * 1%), blue)'));
  });

  it('should handle nested calc() and inner non-calc functions', () => {
    assert.isTrue(func('rgb(calc(1 + calc(infinity)) 0 0)'));
    assert.isFalse(func('rgb(calc(1 + min(10, 20)) 0 0)'));
  });

  it('should ignore NaN or infinity outside calc()', () => {
    assert.isFalse(func('rgb(100 0 0)'));
    assert.isFalse(func('color(srgb 0.5 0.2 0.1)'));
    assert.isFalse(func('oklab(1 0.365 -0.16)'));
  });

  it('should return false for empty or non-array token inputs', () => {
    assert.isFalse(specifiedValue.hasNonFiniteCalc([]));
    assert.isFalse(
      specifiedValue.hasNonFiniteCalc(
        null as unknown as ReturnType<typeof tokenize>
      )
    );
  });
});

describe('has preserved calc', () => {
  const func = (css: string) =>
    specifiedValue.hasPreservedCalc(tokenize({ css }));

  it('should return true for non-legacy color functions containing calc()', () => {
    assert.isTrue(func('color(srgb calc(0.1 + 0.2) 0.5 1)'));
    assert.isTrue(func('oklch(0.6 0.15 calc(180deg + 30deg))'));
    assert.isTrue(func('color-mix(in oklch, red calc(10% + 20%), blue)'));
  });

  it('should return false for legacy color functions even with calc()', () => {
    assert.isFalse(func('rgb(calc(100 + 55), 0, 0)'));
    assert.isFalse(func('rgba(calc(50% + 10%), 400%, -400%, 0.5)'));
    assert.isFalse(func('hsl(calc(120deg + 60deg) 100% 50%)'));
    assert.isFalse(func('hsla(0, 100%, 50%, calc(0.2 + 0.3))'));
    assert.isFalse(func('hwb(calc(120deg + 10deg) 0% 0%)'));
  });

  it('should return true for non-legacy color functions with math functions', () => {
    assert.isTrue(func('oklch(0.6 0.15 min(180deg, 200deg))'));
  });

  it('should return false for non-function inputs or functions without calc()', () => {
    assert.isFalse(func('red'));
    assert.isFalse(func('#ff0000'));
    assert.isFalse(func('color(srgb 0.1 0.5 1)'));
    assert.isFalse(func('oklch(0.6 0.15 180deg)'));
  });

  it('should return false for empty or non-array token inputs', () => {
    assert.isFalse(specifiedValue.hasPreservedCalc([]));
    assert.isFalse(
      specifiedValue.hasPreservedCalc(
        null as unknown as ReturnType<typeof tokenize>
      )
    );
  });
});

describe('has unresolved value', () => {
  const func = (css: string) =>
    specifiedValue.hasUnresolvedValue(tokenize({ css }));

  it('should return false for empty or non-array token inputs', () => {
    assert.isFalse(specifiedValue.hasUnresolvedValue([]));
    assert.isFalse(
      specifiedValue.hasUnresolvedValue(
        null as unknown as ReturnType<typeof tokenize>
      )
    );
    assert.isFalse(
      specifiedValue.hasUnresolvedValue(
        undefined as unknown as ReturnType<typeof tokenize>
      )
    );
  });

  it('should return true for unresolved math and CSS functions', () => {
    assert.isTrue(func('var(--foo)'));
    assert.isTrue(func('env(safe-area-inset-top)'));
    assert.isTrue(func('attr(data-color)'));
    assert.isTrue(func('sign(10px - 5px)'));
    assert.isTrue(func('calc(50% + 10%)'));
  });

  it('should return true for relative length units', () => {
    assert.isTrue(func('1.5rem'));
    assert.isTrue(func('2em'));
    assert.isTrue(func('50vw'));
    assert.isTrue(func('10dvh'));
    assert.isTrue(func('25cqw'));
  });

  it('should return false for resolved values and non-unresolved tokens', () => {
    assert.isFalse(func('0'));
    assert.isFalse(func('50%'));
    assert.isFalse(func('16px'));
    assert.isFalse(func('120deg'));
    assert.isFalse(func('none'));
    assert.isFalse(func('min(10, 20)'));
  });
});

describe('has invalid math expression', () => {
  const func = (css: string) =>
    specifiedValue.hasInvalidMathExpression(tokenize({ css }));

  it('should return true for invalid angle products in math functions', () => {
    assert.isTrue(func('calc(0.56turn * -0.43turn)'));
    assert.isTrue(func('hsl(calc(0.56turn * -0.43turn), 47%, 4884.6%)'));
    assert.isTrue(func('calc(90deg * 2deg)'));
  });

  it('should return true for mixed percentage and length arithmetic', () => {
    assert.isTrue(func('sign(0% - 0px)'));
    assert.isTrue(func('rgb(sign(0% - 0px), 0, 0)'));
    assert.isTrue(func('calc(50% + 10rem)'));
  });

  it('should return false for valid math expressions and same-unit arithmetic', () => {
    assert.isFalse(func('calc(100 + 55)'));
    assert.isFalse(func('calc(180deg + 60deg)'));
    assert.isFalse(func('calc(50% + (sign(1em - 10px) * 10%))'));
    assert.isFalse(func('min(10, 20)'));
    assert.isFalse(func('rgb(255, 0, 0)'));
  });

  it('should return false for empty, non-array, or non-math token inputs', () => {
    assert.isFalse(specifiedValue.hasInvalidMathExpression([]));
    assert.isFalse(
      specifiedValue.hasInvalidMathExpression(
        null as unknown as ReturnType<typeof tokenize>
      )
    );
    assert.isFalse(func('100px'));
    assert.isFalse(func('0.5turn'));
  });

  it('should skip operators without adjacent prev or next tokens', () => {
    const trailingOpTokens: CSSToken[] = [
      [TokenType.Function, 'calc(', 0, 5, undefined],
      [TokenType.Number, '1', 5, 6, undefined],
      [TokenType.CloseParen, ')', 6, 7, undefined],
      [TokenType.Delim, '*', 7, 8, undefined]
    ];
    assert.isFalse(specifiedValue.hasInvalidMathExpression(trailingOpTokens));

    const leadingOpTokens: CSSToken[] = [
      [TokenType.Delim, '-', 0, 1, undefined],
      [TokenType.Function, 'calc(', 1, 6, undefined],
      [TokenType.Number, '1', 6, 7, undefined],
      [TokenType.CloseParen, ')', 7, 8, undefined]
    ];
    assert.isFalse(specifiedValue.hasInvalidMathExpression(leadingOpTokens));
  });
});

describe('has mixed rgb channels', () => {
  const func = specifiedValue.hasMixedRgbChannels;

  it('should return true when plain numbers and percentages are mixed', () => {
    assert.isTrue(func(['10%', '20', '30%']));
    assert.isTrue(func(['300', '255', '400%']));
    assert.isTrue(func(['0', 'none', '50%']));
  });

  it('should return false when all channels are percentages or plain numbers', () => {
    assert.isFalse(func(['10%', '20%', '30%']));
    assert.isFalse(func(['0', '128', '255']));
    assert.isFalse(func(['none', 'none', 'none']));
  });

  it('should ignore whitespace, empty strings, and non-numeric expressions', () => {
    assert.isFalse(func([' 10% ', '  ', ' 30% ']));
    assert.isFalse(func(['calc(50% + 10%)', '400%', '-400%']));
    assert.isFalse(func(['calc(100 + 55)', '0', '0']));
    assert.isFalse(func([]));
  });
});

describe('is mixed legacy rgb', () => {
  const func = specifiedValue.isMixedLegacyRgb;

  it('should return true for comma-separated legacy rgb/rgba with mixed channels', () => {
    assert.isTrue(func('rgb(10%, 20, 30%)'));
    assert.isTrue(func('rgba(-2, 300, 400%, -0.5)'));
    assert.isTrue(func('RGB(0, none, 50%)'));
  });

  it('should return false for valid legacy rgb/rgba without mixing', () => {
    assert.isFalse(func('rgb(10%, 20%, 30%)'));
    assert.isFalse(func('rgb(0, 128, 255)'));
    assert.isFalse(func('rgba(255, 0, 0, 0.5)'));
    assert.isFalse(
      func('rgba(calc(50% + (sign(1em - 10px) * 10%)), 400%, -400%, 0.5)')
    );
  });

  it('should return false for space-separated, non-rgb, or malformed inputs', () => {
    assert.isFalse(func('rgb(10% 20 30%)'));
    assert.isFalse(func('hsl(120, 100%, 50%)'));
    assert.isFalse(func('hsla(120, 50, 50%, 0.5)'));
    assert.isFalse(func('color(srgb 1 0 0)'));
    assert.isFalse(func('rgb(10%, 20)'));
    assert.isFalse(func('rgb(1, 2, 3, 4, 5)'));
    assert.isFalse(func('not a color'));
  });
});

describe('is valid legacy rgb', () => {
  const func = (css: string) =>
    specifiedValue.isValidLegacyRgb(tokenize({ css }));

  it('should return false for empty, non-array, or non-legacy function inputs', () => {
    assert.isFalse(specifiedValue.isValidLegacyRgb([]));
    assert.isFalse(
      specifiedValue.isValidLegacyRgb(null as unknown as CSSToken[])
    );
    assert.isFalse(func('red'));
    assert.isFalse(func('#ff0000'));
    assert.isFalse(func('color(srgb 1 0 0)'));
    assert.isFalse(func('oklch(0.6 0.15 180deg)'));
  });

  it('should return false when a non-math rgb channel contains multiple tokens', () => {
    assert.isFalse(func('rgb(255 0, 0, 0)'));
    assert.isFalse(func('rgba(0, 128 255, 0, 0.5)'));

    const multiTokenChannel: CSSToken[] = [
      [TokenType.Function, 'rgb(', 0, 4, undefined],
      [TokenType.Number, '1', 4, 5, undefined],
      [TokenType.Number, '2', 5, 6, undefined],
      [TokenType.Comma, ',', 6, 7, undefined],
      [TokenType.Number, '0', 7, 8, undefined],
      [TokenType.Comma, ',', 8, 9, undefined],
      [TokenType.Number, '0', 9, 10, undefined],
      [TokenType.CloseParen, ')', 10, 11, undefined]
    ];
    assert.isFalse(specifiedValue.isValidLegacyRgb(multiTokenChannel));
  });

  it('should return false when a non-math alpha channel contains multiple tokens', () => {
    assert.isFalse(func('rgba(255, 0, 0, 0.5 1)'));

    const multiTokenAlpha: CSSToken[] = [
      [TokenType.Function, 'rgba(', 0, 5, undefined],
      [TokenType.Number, '255', 5, 8, undefined],
      [TokenType.Comma, ',', 8, 9, undefined],
      [TokenType.Number, '0', 9, 10, undefined],
      [TokenType.Comma, ',', 10, 11, undefined],
      [TokenType.Number, '0', 11, 12, undefined],
      [TokenType.Comma, ',', 12, 13, undefined],
      [TokenType.Number, '0', 13, 14, undefined],
      [TokenType.Percentage, '50%', 14, 17, undefined],
      [TokenType.CloseParen, ')', 17, 18, undefined]
    ];
    assert.isFalse(specifiedValue.isValidLegacyRgb(multiTokenAlpha));
  });

  it('should return true for valid legacy color functions and space-separated rgb', () => {
    assert.isTrue(func('rgb(255, 0, 0)'));
    assert.isTrue(func('rgba(255, 0, 0, 0.5)'));
    assert.isTrue(func('rgb(10%, 20%, 30%)'));
    assert.isTrue(func('rgb(calc(0 / 0), 0, 0)'));
    assert.isTrue(func('rgb(255 128 0 / 50%)'));
    assert.isTrue(func('hsl(120, 100%, 50%)'));
    assert.isTrue(func('hsla(120, 100%, 50%, 0.5)'));
    assert.isTrue(func('hwb(120 0% 0%)'));
    assert.isTrue(
      func('rgba(calc(50% + (sign(1em - 10px) * 10%)), 400%, -400%, 0.5)')
    );
  });

  it('should return false for invalid comma-separated rgb/rgba syntax', () => {
    assert.isFalse(func('rgb(0, 0, 0,)'));
    assert.isFalse(func('rgb(257, 0, 5 / 0)'));
    assert.isFalse(func('rgb(255, 0)'));
    assert.isFalse(func('rgb(255, 0, 0, 1, 1)'));
    assert.isFalse(func('rgb(255, , 0)'));
    assert.isFalse(func('rgb(10%, 20, 30%)'));
    assert.isFalse(func('rgb(0, 0, 0deg)'));
    assert.isFalse(func('rgb(0, 0, light)'));
    assert.isFalse(func('rgba(0, 0, 0, 0deg)'));
    assert.isFalse(func('rgba(0, 0, 0, light)'));
    assert.isFalse(func('rgb(none, none, none)'));
  });

  it('should return false when rgb/rgba contains the alpha keyword', () => {
    assert.isFalse(func('rgb(0 0 0 / alpha)'));
    assert.isFalse(func('rgba(0 0 0 / ALPHA)'));
    assert.isFalse(func('rgb(0, 0, 0, alpha)'));

    const unclosedAlphaTokens: CSSToken[] = [
      [TokenType.Function, 'rgb(', 0, 4, undefined],
      [TokenType.Number, '0', 4, 5, undefined],
      [TokenType.Whitespace, ' ', 5, 6, undefined],
      [TokenType.Delim, '/', 6, 7, undefined],
      [TokenType.Whitespace, ' ', 7, 8, undefined],
      [TokenType.Ident, 'alpha', 8, 13, undefined]
    ];
    assert.isFalse(specifiedValue.isValidLegacyRgb(unclosedAlphaTokens));
  });

  it('should validate comma-separated hsl/hsla channels and alpha', () => {
    // valid: S/L are percentages, optional alpha is number or percentage
    assert.isTrue(func('hsl(120, 100%, 50%)'));
    assert.isTrue(func('hsla(120, 100%, 50%, 0.5)'));
    assert.isTrue(func('hsla(120, 100%, 50%, 50%)'));
    // valid: math functions in S/L or alpha skip the single-token check
    assert.isTrue(func('hsl(120, calc(50% + 10%), 50%)'));
    assert.isTrue(func('hsla(120, 100%, 50%, calc(0.2 + 0.3))'));

    // invalid: S or L is not a single percentage token
    assert.isFalse(func('hsl(10, 50%, 0)'));
    assert.isFalse(func('hsl(0, 50, 30%)'));
    assert.isFalse(func('hsl(0, 0%, light)'));
    assert.isFalse(func('hsl(0, 50% 10%, 30%)'));

    // invalid: alpha is not a single number or percentage token
    assert.isFalse(func('hsla(120, 100%, 50%, 0deg)'));
    assert.isFalse(func('hsla(120, 100%, 50%, light)'));
    assert.isFalse(func('hsla(120, 100%, 50%, 0.5 1)'));
  });

  it('should validate hue channel in comma-separated hsl/hsla', () => {
    // valid: number, angle dimension, or math function
    assert.isTrue(func('hsl(120, 100%, 50%)'));
    assert.isTrue(func('hsl(120deg, 100%, 50%)'));
    assert.isTrue(func('hsla(0.5turn, 100%, 50%, 0.5)'));
    assert.isTrue(func('hsl(calc(120deg + 60deg), 100%, 50%)'));

    // invalid: percentage, non-angle dimension, identifier, or multiple tokens
    assert.isFalse(func('hsl(50%, 50%, 0%)'));
    assert.isFalse(func('hsla(50%, 50%, 0%, 1)'));
    assert.isFalse(func('hsl(10px, 100%, 50%)'));
    assert.isFalse(func('hsl(red, 100%, 50%)'));
    assert.isFalse(func('hsl(120 10, 100%, 50%)'));
  });

  it('should validate alpha channel in comma-separated rgb/rgba', () => {
    // valid: number, percentage, or math/extended function
    assert.isTrue(func('rgb(255, 0, 0, 0.5)'));
    assert.isTrue(func('rgba(255, 0, 0, 50%)'));
    assert.isTrue(func('rgba(255, 0, 0, calc(0.2 + 0.3))'));
    assert.isTrue(func('rgba(255, 0, 0, var(--a))'));

    // invalid: non-math alpha with multiple tokens
    assert.isFalse(func('rgba(255, 0, 0, 0.5 1)'));
    assert.isFalse(func('rgba(255, 0, 0, 50% 0.5)'));

    // invalid: non-math single-token alpha that is neither number nor percentage
    assert.isFalse(func('rgba(255, 0, 0, 0deg)'));
    assert.isFalse(func('rgba(255, 0, 0, light)'));
    assert.isFalse(func('rgba(255, 0, 0, none)'));
  });
});

describe('is valid color func channel tokens', () => {
  const func = (css: string) =>
    specifiedValue.isValidColorFuncChannelTokens(tokenize({ css }));

  it('should return false for empty or trivia-only token groups', () => {
    assert.isFalse(specifiedValue.isValidColorFuncChannelTokens([]));
    assert.isFalse(func('   '));
    assert.isFalse(func('/* comment */'));
  });

  it('should return true for single number, percentage, or none tokens', () => {
    assert.isTrue(func('0'));
    assert.isTrue(func('0.5'));
    assert.isTrue(func('.25'));
    assert.isTrue(func('50%'));
    assert.isTrue(func('none'));
    assert.isTrue(func('NONE'));
    assert.isTrue(func(' /* comment */ 1 '));
  });

  it('should return false for invalid single identifiers or dimensions', () => {
    assert.isFalse(func('eggs'));
    assert.isFalse(func('bacon'));
    assert.isFalse(func('0deg'));
    assert.isFalse(func('10px'));
    assert.isFalse(func('1rem'));
  });

  it('should validate multi-token groups using math or extended functions', () => {
    assert.isTrue(func('calc(0.1 + 0.2)'));
    assert.isTrue(func('var(--r)'));
    assert.isTrue(func('env(safe-area-inset-top)'));
    assert.isTrue(func('attr(data-r)'));
    assert.isTrue(func('calc(1 + (sign(20cqw - 10px) * 0.5))'));
    assert.isFalse(func('1 2'));
    assert.isFalse(func('0.5 cucumber'));
    assert.isFalse(func('foo(1)'));
  });
});

describe('is valid color function tokens', () => {
  const func = (css: string) =>
    specifiedValue.isValidColorFunctionTokens(tokenize({ css }));

  it('should return false for empty or non-array token inputs', () => {
    assert.isFalse(specifiedValue.isValidColorFunctionTokens([]));
    assert.isFalse(
      specifiedValue.isValidColorFunctionTokens(null as unknown as CSSToken[])
    );
  });

  it('should return true for valid color() syntax with and without alpha', () => {
    assert.isTrue(func('color(srgb 1 0 0)'));
    assert.isTrue(func('color(srgb 1 0 0 / 0.5)'));
    assert.isTrue(func('color(xyz-d65 calc(0.1 + 0.2) 0.5 1 / 50%)'));
    assert.isTrue(func('color(display-p3 .1 .2 .3 / calc(0.2 + 0.3))'));
  });

  it('should return false when not wrapped as a complete function call', () => {
    assert.isFalse(func('srgb(1 0 0)'));
    assert.isFalse(func('color(srgb 1 0 0'));
    assert.isFalse(func('color()'));
  });

  it('should return false for comma-separated or multiple-slash syntax', () => {
    assert.isFalse(func('color(srgb 0, 0, 0)'));
    assert.isFalse(func('color(srgb 1 0 0 / 0.5 / 0.5)'));
  });

  it('should return false for invalid color channel or alpha token counts', () => {
    assert.isFalse(func('color(srgb 1 0)'));
    assert.isFalse(func('color(srgb 1 1 1 1)'));
    assert.isFalse(func('color(srgb 1 1 1 1 1)'));
    assert.isFalse(func('color(srgb 1 1 1 / 1 cucumber)'));
    assert.isFalse(func('color(srgb 1 1 1 /)'));
  });

  it('should validate alphaGroups count and channel tokens when slash is present', () => {
    // alphaGroups.length === 0
    assert.isFalse(func('color(srgb 1 1 1 /)'));
    assert.isFalse(func('color(srgb 1 1 1 / /* comment */)'));

    // alphaGroups.length > 1
    assert.isFalse(func('color(srgb 1 1 1 / 0.5 0.5)'));
    assert.isFalse(func('color(srgb 1 1 1 / 1 cucumber)'));

    // !isValidColorFuncChannelTokens(alphaGroups[0])
    assert.isFalse(func('color(srgb 1 1 1 / bacon)'));
    assert.isFalse(func('color(srgb 1 1 1 / 0deg)'));
    assert.isFalse(func('color(srgb 1 1 1 / foo(1))'));

    // valid alphaGroups
    assert.isTrue(func('color(srgb 1 1 1 / 0)'));
    assert.isTrue(func('color(srgb 1 1 1 / 50%)'));
    assert.isTrue(func('color(srgb 1 1 1 / none)'));
    assert.isTrue(func('color(srgb 1 1 1 / calc(0.2 + 0.3))'));
    assert.isTrue(func('color(srgb 1 1 1 / var(--a))'));
  });
});

describe('normalize color string', () => {
  const func = specifiedValue.normalizeColorString;

  it('should wrap srgb(...) strings with color()', () => {
    assert.strictEqual(func('srgb(1 0.5 0)'), 'color(srgb(1 0.5 0)');
    assert.strictEqual(
      func('srgb(0.2 0.4 0.6 / 0.5)'),
      'color(srgb(0.2 0.4 0.6 / 0.5)'
    );
  });

  it('should return other color strings unchanged', () => {
    assert.strictEqual(func('color(srgb 1 0.5 0)'), 'color(srgb 1 0.5 0)');
    assert.strictEqual(func('rgb(255, 0, 0)'), 'rgb(255, 0, 0)');
    assert.strictEqual(func('hsl(120 100% 50%)'), 'hsl(120 100% 50%)');
    assert.strictEqual(func('red'), 'red');
    assert.strictEqual(func(''), '');
  });
});

describe('format color channels', () => {
  const func = specifiedValue.formatColorChannels;

  it('should format srgb channels with color(srgb ...) notation', () => {
    assert.strictEqual(
      func(['srgb', 1, 0.5, 0, 1], false),
      'color(srgb 1 0.5 0)'
    );
    assert.strictEqual(
      func(['srgb', 0.2, 0.4, 0.6, 0.5], true),
      'color(srgb 0.2 0.4 0.6 / 0.5)'
    );
  });

  it('should format rgb and hsl as legacy comma-separated syntax when preferred and resolved', () => {
    assert.strictEqual(func(['rgb', 255, 0, 0, 1], true), 'rgb(255, 0, 0)');
    assert.strictEqual(
      func(['rgb', 255, 0, 0, 0.5], true),
      'rgba(255, 0, 0, 0.5)'
    );
    assert.strictEqual(
      func(['hsl', 120, 100, 50, 1], true),
      'hsl(120, 100, 50)'
    );
    assert.strictEqual(
      func(['hsl', 120, 100, 50, 0.25], true),
      'hsla(120, 100, 50, 0.25)'
    );
  });

  it('should fall back to space-separated syntax when preferLegacy is false or unresolved values exist', () => {
    assert.strictEqual(func(['rgb', 255, 0, 0, 1], false), 'rgb(255 0 0)');
    assert.strictEqual(func(['rgb', NONE, 0, 0, 1], true), 'rgb(none 0 0)');
    assert.strictEqual(
      func(['rgb', 'calc(50% + 10%)', 0, 0, 0.5], true),
      'rgb(calc(50% + 10%) 0 0 / 0.5)'
    );
    assert.strictEqual(
      func(['hsl', 120, 'var(--s)', 50, 1], true),
      'hsl(120 var(--s) 50)'
    );
  });

  it('should format non-legacy color spaces with space-separated syntax', () => {
    assert.strictEqual(func(['lab', 50, 20, 30, 1], false), 'lab(50 20 30)');
    assert.strictEqual(
      func(['oklch', 0.6, 0.15, 180, 0.5], false),
      'oklch(0.6 0.15 180 / 0.5)'
    );
  });

  it('should cover preferLegacy and !hasUnresolved branches for rgb, hsl, and fallback spaces', () => {
    // rgb with alpha === 1 and alpha !== 1
    assert.strictEqual(func(['rgb', 255, 128, 0, 1], true), 'rgb(255, 128, 0)');
    assert.strictEqual(
      func(['rgb', 255, 128, 0, 0.5], true),
      'rgba(255, 128, 0, 0.5)'
    );

    // hsl with alpha === 1 and alpha !== 1
    assert.strictEqual(
      func(['hsl', 120, 100, 50, 1], true),
      'hsl(120, 100, 50)'
    );
    assert.strictEqual(
      func(['hsl', 120, 100, 50, 0.25], true),
      'hsla(120, 100, 50, 0.25)'
    );

    // preferLegacy && !hasUnresolved, but rawCs is neither 'rgb' nor 'hsl'
    assert.strictEqual(func(['lab', 50, 20, 30, 1], true), 'lab(50 20 30)');
    assert.strictEqual(
      func(['lab', 50, 20, 30, 0.5], true),
      'lab(50 20 30 / 0.5)'
    );

    // preferLegacy === true, but hasUnresolved === true -> skips legacy formatting
    assert.strictEqual(func(['rgb', NONE, 0, 0, 1], true), 'rgb(none 0 0)');
    assert.strictEqual(
      func(['hsl', 120, 100, 50, NONE], true),
      'hsl(120 100 50 / none)'
    );
  });
});

describe('normalize angle to deg', () => {
  const func = specifiedValue.normalizeAngleToDeg;

  it('should return deg values unchanged and round to HEX precision', () => {
    assert.strictEqual(func(0, 'deg'), 0);
    assert.strictEqual(func(180, 'deg'), 180);
    assert.strictEqual(func(120.1234567, 'DEG'), 120.123);
  });

  it('should convert rad, grad, and turn units to degrees', () => {
    assert.strictEqual(func(Math.PI, 'rad'), 180);
    assert.strictEqual(func(Math.PI / 2, 'RAD'), 90);
    assert.strictEqual(func(200, 'grad'), 180);
    assert.strictEqual(func(100, 'GRAD'), 90);
    assert.strictEqual(func(0.5, 'turn'), 180);
    assert.strictEqual(func(1, 'TURN'), 360);
  });

  it('should treat unknown units as degrees', () => {
    assert.strictEqual(func(45, 'unknown'), 45);
    assert.strictEqual(func(-30, ''), -30);
  });
});

describe('clamp numeric channel', () => {
  const func = specifiedValue.clampNumericChannel;

  it('should clamp finite numeric channels per color space and index', () => {
    assert.strictEqual(func('hsl', 0, 120), 120);
    assert.strictEqual(func('hsl', 1, 150), 100);
    assert.strictEqual(func('hsl', 1, -10), 0);
    assert.strictEqual(func('hsl', 2, 150), 150);

    assert.strictEqual(func('hwb', 0, 120), 120);
    assert.strictEqual(func('hwb', 1, -10), 0);
    assert.strictEqual(func('hwb', 2, 150), 100);

    assert.strictEqual(func('lab', 0, 150), 100);
    assert.strictEqual(func('lab', 0, -20), 0);
    assert.strictEqual(func('lab', 1, 200), 200);
    assert.strictEqual(func('lab', 2, -200), -200);

    assert.strictEqual(func('lch', 0, 150), 100);
    assert.strictEqual(func('lch', 0, -10), 0);
    assert.strictEqual(func('lch', 1, -20), 0);
    assert.strictEqual(func('lch', 1, 200), 200);
    assert.strictEqual(func('lch', 2, -30), -30);

    assert.strictEqual(func('oklab', 0, 2), 1);
    assert.strictEqual(func('oklab', 0, -0.5), 0);
    assert.strictEqual(func('oklab', 1, -0.1), 0);
    assert.strictEqual(func('oklab', 1, 0.8), 0.8);
    assert.strictEqual(func('oklab', 2, -0.5), -0.5);

    assert.strictEqual(func('oklch', 0, 2), 1);
    assert.strictEqual(func('oklch', 0, -0.5), 0);
    assert.strictEqual(func('oklch', 1, -0.1), 0);
    assert.strictEqual(func('oklch', 1, 0.8), 0.8);
    assert.strictEqual(func('oklch', 2, 500), 500);

    assert.strictEqual(func('rgb', 0, 300), 255);
    assert.strictEqual(func('rgb', 1, -20), 0);
    assert.strictEqual(func('rgb', 2, 128), 128);

    assert.strictEqual(func('srgb', 0, 1.5), 1.5);
    assert.strictEqual(func('srgb', 1, -0.5), -0.5);
  });

  it('should return non-finite numbers unchanged', () => {
    assert.strictEqual(
      func('rgb', 0, Number.POSITIVE_INFINITY),
      Number.POSITIVE_INFINITY
    );
    assert.strictEqual(
      func('rgb', 0, Number.NEGATIVE_INFINITY),
      Number.NEGATIVE_INFINITY
    );
    assert.isNaN(func('hsl', 1, Number.NaN));
  });
});

describe('resolve percent channel', () => {
  const func = specifiedValue.resolvePercentChannel;

  it('should convert and clamp percentage channels per color space and index', () => {
    assert.strictEqual(func('hsl', 0, '50%'), '50%');
    assert.strictEqual(func('hsl', 1, '150%'), 100);
    assert.strictEqual(func('hsl', 1, '-10%'), 0);
    assert.strictEqual(func('hsl', 2, '50%'), 50);

    assert.strictEqual(func('hwb', 0, '33.3333%'), '33.3333%');
    assert.strictEqual(func('hwb', 1, '-10%'), 0);
    assert.strictEqual(func('hwb', 2, '120%'), 100);

    assert.strictEqual(func('lab', 0, '50%'), '50%');
    assert.strictEqual(func('lab', 1, '50%'), 62.5);
    assert.strictEqual(func('lab', 2, '-50%'), -62.5);

    assert.strictEqual(func('lch', 0, '50%'), '50%');
    assert.strictEqual(func('lch', 1, '50%'), 75);
    assert.strictEqual(func('lch', 1, '-20%'), 0);
    assert.strictEqual(func('lch', 2, '50%'), '50%');

    assert.strictEqual(func('oklab', 0, '50%'), '50%');
    assert.strictEqual(func('oklab', 1, '50%'), 0.2);
    assert.strictEqual(func('oklab', 1, '-20%'), 0);
    assert.strictEqual(func('oklab', 2, '50%'), '50%');

    assert.strictEqual(func('oklch', 0, '50%'), 0.5);
    assert.strictEqual(func('oklch', 0, '150%'), 1);
    assert.strictEqual(func('oklch', 0, '-20%'), 0);
    assert.strictEqual(func('oklch', 1, '50%'), 0.2);
    assert.strictEqual(func('oklch', 1, '-20%'), 0);
    assert.strictEqual(func('oklch', 2, '33.3333%'), '33.3333%');

    assert.strictEqual(func('rgb', 0, '0%'), 0);
    assert.strictEqual(func('rgb', 0, '-10%'), 0);
    assert.strictEqual(func('rgb', 1, '100%'), 255);
    assert.strictEqual(func('rgb', 1, '120%'), 255);
    assert.strictEqual(func('rgb', 2, '50%'), 127.5);

    assert.strictEqual(func('srgb', 0, '50%'), 0.5);
    assert.strictEqual(func('srgb', 1, '100%'), 1);
    assert.strictEqual(func('srgb', 2, '0%'), 0);
  });

  it('should round percentage values to HEX precision', () => {
    assert.strictEqual(func('hsl', 0, '33.33333%'), '33.3333%');
    assert.strictEqual(func('oklch', 0, '33.33333%'), 0.333333);
  });

  it('should return null for non-finite percentage values', () => {
    assert.isNull(func('rgb', 0, 'NaN%'));
    assert.isNull(func('hsl', 1, 'Infinity%'));
    assert.isNull(func('oklch', 0, '-Infinity%'));
  });
});

describe('resolve color channel', () => {
  const func = specifiedValue.resolveColorChannel;

  it('should clamp numeric strings and preserve non-finite numbers', () => {
    assert.strictEqual(func('rgb', 0, '300'), 255);
    assert.strictEqual(func('hsl', 1, '-20'), 0);
    assert.strictEqual(
      func('rgb', 0, String(Number.POSITIVE_INFINITY)),
      Number.POSITIVE_INFINITY
    );
    assert.strictEqual(func('rgb', 0, 'NaN'), 'NaN');
  });

  it('should resolve none keywords and delegate percentage channels', () => {
    assert.strictEqual(func('hsl', 0, 'none'), NONE);
    assert.strictEqual(func('hsl', 0, 'NONE'), NONE);
    assert.strictEqual(func('rgb', 1, '50%'), 127.5);
    assert.isNull(func('rgb', 0, 'NaN%'));
  });

  it('should normalize hue angle units only on matching hue channels without math expressions', () => {
    assert.strictEqual(func('hsl', 0, '0.5turn'), 180);
    assert.strictEqual(func('hwb', 0, '200grad'), 180);
    assert.strictEqual(func('lch', 2, '0.25turn'), 90);
    assert.strictEqual(func('oklch', 2, ' 180deg '), 180);
    assert.strictEqual(func('hsl', 1, '180deg'), '180deg');
    assert.strictEqual(func('rgb', 0, '180deg'), '180deg');
    assert.strictEqual(func('oklch', 2, 'Infinitydeg'), 'Infinitydeg');
    assert.strictEqual(func('oklch', 2, '1e999deg'), '1e999deg');
  });

  it('should resolve calc() and math expressions in channels', () => {
    assert.strictEqual(func('rgb', 0, 'calc(100 + 55)'), 'calc(155)');
    assert.strictEqual(func('rgb', 0, 'calc(0 / 0)'), 0);
    assert.strictEqual(func('hsl', 0, 'calc(180deg)'), 'calc(180deg)');
    assert.strictEqual(func('oklch', 2, 'calc(NaN)'), 'calc(NaN)');
  });

  it('should return null for non-string, non-numeric channel values', () => {
    assert.isNull(func('rgb', 0, {} as unknown as string));
    assert.isNull(func('rgb', 0, undefined as unknown as string));
  });

  it('should return null for invalid math expressions in channels', () => {
    assert.isNull(func('hsl', 0, 'calc(0.56turn * -0.43turn)'));
    assert.isNull(func('rgb', 0, 'sign(0% - 0px)'));
    assert.isNull(func('oklch', 1, 'calc(50% + 10rem)'));
  });

  it('should return null for angle dimensions in lab and oklab channels', () => {
    assert.isNull(func('lab', 2, '0deg'));
    assert.isNull(func('lab', 1, '90deg'));
    assert.isNull(func('oklab', 2, '0deg'));
    assert.isNull(func('oklab', 2, '0.5turn'));
  });
});

describe('resolve alpha channel', () => {
  const func = specifiedValue.resolveAlphaChannel;

  it('should normalize and clamp numeric alpha values', () => {
    assert.strictEqual(func(0), 0);
    assert.strictEqual(func(0.5), 0.5);
    assert.strictEqual(func(1), 1);
    assert.strictEqual(func(-1), 0);
    assert.strictEqual(func(2), 1);
    assert.strictEqual(func('0.25'), 0.25);
    assert.strictEqual(func(Number.POSITIVE_INFINITY), 1);
    assert.strictEqual(func(Number.NEGATIVE_INFINITY), 0);
  });

  it('should handle none keyword and percentage alpha values', () => {
    assert.strictEqual(func('none'), NONE);
    assert.strictEqual(func('NONE'), NONE);
    assert.strictEqual(func('50%'), 0.5);
    assert.strictEqual(func('0%'), 0);
    assert.strictEqual(func('100%'), 1);
    assert.isNull(func('NaN%'));
    assert.isNull(func('Infinity%'));
  });

  it('should resolve calc() expressions and normalize calc(NaN) to 0', () => {
    assert.strictEqual(func('calc(0.2 + 0.3)'), 'calc(0.5)');
    assert.strictEqual(func('calc(NaN)'), 0);
    assert.strictEqual(func('calc(-NaN)'), 0);
    assert.strictEqual(func('calc(+NaN)'), 0);
  });

  it('should return null for invalid math expressions in alpha', () => {
    assert.isNull(func('calc(0.56turn * -0.43turn)'));
    assert.isNull(func('sign(0% - 0px)'));
    assert.isNull(func('calc(50% + 10rem)'));
  });

  it('should return null for non-none single identifier alpha values', () => {
    assert.isNull(func('alpha'));
    assert.isNull(func('ALPHA'));
    assert.isNull(func('  /* comment */ alpha  '));
    assert.isNull(func('foo'));
    assert.strictEqual(func('none'), NONE);
    assert.strictEqual(func('  /* comment */ NONE  '), NONE);
  });
});

describe('generate specified color channels', () => {
  const func = specifiedValue.generateSpecifiedColorChannels;

  it('should clamp and normalize numeric channels per color space', () => {
    assert.deepEqual(func('hsl', ['120', '150', '50'], 1), [
      'hsl',
      120,
      100,
      50,
      1
    ]);
    assert.deepEqual(func('hwb', ['120', '-10', '150'], 0.5), [
      'hwb',
      120,
      0,
      100,
      0.5
    ]);
    assert.deepEqual(func('lab', ['150', '20', '-30'], 1), [
      'lab',
      100,
      20,
      -30,
      1
    ]);
    assert.deepEqual(func('lch', ['150', '-20', '180'], 1), [
      'lch',
      100,
      0,
      180,
      1
    ]);
    assert.deepEqual(func('oklab', ['2', '-0.1', '0.2'], 1), [
      'oklab',
      1,
      0,
      0.2,
      1
    ]);
    assert.deepEqual(func('oklch', ['2', '-0.1', '90'], 1), [
      'oklch',
      1,
      0,
      90,
      1
    ]);
    assert.deepEqual(func('rgb', ['300', '-20', '128'], 1), [
      'rgb',
      255,
      0,
      128,
      1
    ]);
    assert.deepEqual(func('srgb', ['0.2', '0.4', '0.6'], 1), [
      'srgb',
      0.2,
      0.4,
      0.6,
      1
    ]);
  });

  it('should handle percentage channels and none keywords', () => {
    assert.deepEqual(func('hsl', ['none', '150%', '50%'], 'none'), [
      'hsl',
      NONE,
      100,
      50,
      NONE
    ]);
    assert.deepEqual(func('hwb', ['120', '20%', '120%'], '50%'), [
      'hwb',
      120,
      20,
      100,
      0.5
    ]);
    assert.deepEqual(func('lab', ['50%', '50%', '-50%'], 1), [
      'lab',
      '50%',
      62.5,
      -62.5,
      1
    ]);
    assert.deepEqual(func('lch', ['50%', '50%', '180deg'], 1), [
      'lch',
      '50%',
      75,
      180,
      1
    ]);
    assert.deepEqual(func('oklab', ['50%', '50%', '0.1'], 1), [
      'oklab',
      '50%',
      0.2,
      0.1,
      1
    ]);
    assert.deepEqual(func('oklch', ['50%', '50%', '180deg'], 1), [
      'oklch',
      0.5,
      0.2,
      180,
      1
    ]);
    assert.deepEqual(func('rgb', ['0%', '100%', '50%'], 1), [
      'rgb',
      0,
      255,
      127.5,
      1
    ]);
    assert.deepEqual(func('srgb', ['50%', '100%', '0%'], 1), [
      'srgb',
      0.5,
      1,
      0,
      1
    ]);
  });

  it('should resolve angle units and calc() expressions in channels and alpha', () => {
    assert.deepEqual(func('hsl', ['0.5turn', '100%', '50%'], 1), [
      'hsl',
      180,
      100,
      50,
      1
    ]);
    assert.deepEqual(
      func('rgb', ['calc(100 + 55)', '0', '0'], 'calc(0.2 + 0.3)'),
      ['rgb', 'calc(155)', 0, 0, 'calc(0.5)']
    );
    assert.deepEqual(func('rgb', ['0', '0', '0'], 'calc(NaN)'), [
      'rgb',
      0,
      0,
      0,
      0
    ]);
    assert.deepEqual(func('rgb', [null as any, '0', '0'], 1), [
      'rgb',
      0,
      0,
      0,
      1
    ]);
  });

  it('should handle non-finite numbers, clamping on alpha, and invalid inputs', () => {
    assert.deepEqual(
      func('rgb', [String(Number.POSITIVE_INFINITY), '0', '0'], 2),
      ['rgb', Number.POSITIVE_INFINITY, 0, 0, 1]
    );
    assert.deepEqual(func('rgb', ['0', '0', '0'], -1), ['rgb', 0, 0, 0, 0]);
    assert.deepEqual(func('rgb', ['0', '0', '0'], Number.POSITIVE_INFINITY), [
      'rgb',
      0,
      0,
      0,
      1
    ]);
    assert.deepEqual(func('rgb', ['0', '0', '0'], Number.NEGATIVE_INFINITY), [
      'rgb',
      0,
      0,
      0,
      0
    ]);
    assert.isNull(func('rgb', ['NaN%', '0', '0'], 1));
    assert.isNull(func('rgb', ['0', '0', '0'], 'NaN%'));
  });

  it('should return null for non-number, non-string channel values', () => {
    assert.isNull(func('rgb', [{} as any, '0', '0'], 1));
    assert.isNull(func('rgb', ['0', '0', undefined as any], 1));
  });

  it('should normalize hue angle units only on matching hue channels without math expressions', () => {
    assert.deepEqual(func('hsl', ['0.5turn', '100%', '50%'], 1), [
      'hsl',
      180,
      100,
      50,
      1
    ]);
    assert.deepEqual(func('hwb', ['200grad', '10%', '20%'], 1), [
      'hwb',
      180,
      10,
      20,
      1
    ]);
    assert.deepEqual(func('lch', ['50%', '20', '0.25turn'], 1), [
      'lch',
      '50%',
      20,
      90,
      1
    ]);
    assert.deepEqual(func('oklch', ['0.6', '0.15', '180deg'], 1), [
      'oklch',
      0.6,
      0.15,
      180,
      1
    ]);
  });

  it('should keep non-angle hue values, non-finite angles, and non-hue channels as-is', () => {
    assert.deepEqual(func('hsl', ['none', '180deg', '50%'], 1), [
      'hsl',
      NONE,
      '180deg',
      50,
      1
    ]);
    assert.deepEqual(func('oklch', ['180deg', '90deg', 'Infinitydeg'], 1), [
      'oklch',
      '180deg',
      '90deg',
      'Infinitydeg',
      1
    ]);
    assert.deepEqual(func('rgb', ['180deg', '0', '0'], 1), [
      'rgb',
      '180deg',
      0,
      0,
      1
    ]);
  });

  it('should format oklch hue percentage channel in else branch when math flag is set', () => {
    assert.deepEqual(func('oklch', ['calc(0.6)', '0.15', '50%'], 1), [
      'oklch',
      'calc(0.6)',
      0.15,
      '50%',
      1
    ]);
    assert.deepEqual(func('oklch', ['calc(0.6)', '0.15', '33.3333%'], 1), [
      'oklch',
      'calc(0.6)',
      0.15,
      '33.3333%',
      1
    ]);
  });

  it('should format hwb hue percentage channel in else branch when math flag is set', () => {
    assert.deepEqual(func('hwb', ['50%', '10%', '20%'], 1), [
      'hwb',
      '50%',
      10,
      20,
      1
    ]);
    assert.deepEqual(func('hwb', ['33.3333%', '0%', '100%'], 1), [
      'hwb',
      '33.3333%',
      0,
      100,
      1
    ]);
  });

  it('should format hsl hue percentage channel in else branch', () => {
    assert.deepEqual(func('hsl', ['50%', '100%', '50%'], 1), [
      'hsl',
      '50%',
      100,
      50,
      1
    ]);
  });

  it('should normalize angle channels with REG_ANGLE and continue', () => {
    assert.deepEqual(func('hsl', [' 180deg ', '100%', '50%'], 1), [
      'hsl',
      180,
      100,
      50,
      1
    ]);
    assert.deepEqual(func('oklch', ['0.6', '0.15', '0.5turn'], 1), [
      'oklch',
      0.6,
      0.15,
      180,
      1
    ]);
  });

  it('should fall through when REG_ANGLE does not match or yields non-finite number', () => {
    assert.deepEqual(func('hsl', ['calc(180deg)', '100%', '50%'], 1), [
      'hsl',
      'calc(180deg)',
      100,
      50,
      1
    ]);
    assert.deepEqual(func('oklch', ['0.6', '0.15', '1e999deg'], 1), [
      'oklch',
      0.6,
      0.15,
      '1e999deg',
      1
    ]);
  });
});

describe('split top level', () => {
  const func = specifiedValue.splitTopLevel;
  const stringifyGroups = (groups: ReturnType<typeof func>) =>
    groups.map(group =>
      group
        .map(([, val]) => val)
        .join('')
        .trim()
    );

  it('should split comma-separated tokens only at depth 0', () => {
    const tokens = tokenize({
      css: 'calc(1, 2), rgb(10, 20), 30'
    }).filter(([type]) => type !== TokenType.EOF);

    const groups = func(tokens, ([type]) => type === TokenType.Comma);
    assert.strictEqual(groups.length, 3);
    assert.deepEqual(stringifyGroups(groups), [
      'calc(1, 2)',
      'rgb(10, 20)',
      '30'
    ]);
  });

  it('should split slash and whitespace delimiters while preserving nested parentheses', () => {
    const tokens = tokenize({
      css: 'calc(50% + (10% * sign(1em - 10px))) 400% -400% / calc(0.2 + 0.3)'
    }).filter(([type]) => type !== TokenType.EOF);

    const slashGroups = func(
      tokens,
      ([type, val]) => type === TokenType.Delim && val === '/'
    );
    assert.strictEqual(slashGroups.length, 2);
    assert.deepEqual(stringifyGroups(slashGroups), [
      'calc(50% + (10% * sign(1em - 10px))) 400% -400%',
      'calc(0.2 + 0.3)'
    ]);
  });

  it('should handle OpenParen and unmatched CloseParen safely', () => {
    const tokens: CSSToken[] = [
      [TokenType.OpenParen, '(', 0, 1, undefined],
      [TokenType.Number, '1', 1, 2, undefined],
      [TokenType.Comma, ',', 2, 3, undefined],
      [TokenType.Number, '2', 3, 4, undefined],
      [TokenType.CloseParen, ')', 4, 5, undefined],
      [TokenType.CloseParen, ')', 5, 6, undefined],
      [TokenType.Comma, ',', 6, 7, undefined],
      [TokenType.Number, '3', 7, 8, undefined]
    ];

    const groups = func(tokens, ([type]) => type === TokenType.Comma);
    assert.strictEqual(groups.length, 2);
    assert.deepEqual(stringifyGroups(groups), ['(1,2))', '3']);
  });

  it('should return a single group when no delimiter matches or input is empty', () => {
    const emptyGroups = func([], ([type]) => type === TokenType.Comma);
    assert.deepEqual(emptyGroups, [[]]);

    const tokens = tokenize({ css: '255 128 0' }).filter(
      ([type]) => type !== TokenType.EOF
    );
    const groups = func(tokens, ([type]) => type === TokenType.Comma);
    assert.strictEqual(groups.length, 1);
    assert.deepEqual(stringifyGroups(groups), ['255 128 0']);
  });
});

describe('stringify group', () => {
  const func = specifiedValue.stringifyGroup;

  it('should concatenate token values and trim surrounding whitespace', () => {
    const tokens = tokenize({ css: '  calc(50% + 10%)  ' }).filter(
      ([type]) => type !== TokenType.EOF
    );
    assert.strictEqual(func(tokens), 'calc(50% + 10%)');
  });

  it('should preserve internal spacing and symbols across multiple tokens', () => {
    const tokens = tokenize({ css: ' sign(1em - 10px) * 10% ' }).filter(
      ([type]) => type !== TokenType.EOF
    );
    assert.strictEqual(func(tokens), 'sign(1em - 10px) * 10%');
  });

  it('should return an empty string for empty or whitespace-only groups', () => {
    assert.strictEqual(func([]), '');
    const wsTokens = tokenize({ css: '   \t\n  ' }).filter(
      ([type]) => type !== TokenType.EOF
    );
    assert.strictEqual(func(wsTokens), '');
  });
});

describe('resolve specified color value fallback', () => {
  const func = (css: string) =>
    specifiedValue.resolveSpecifiedColorValueFallback(tokenize({ css }));

  it('should resolve space-separated color functions with and without alpha', () => {
    assert.deepEqual(func('rgb(255 128 0)'), ['rgb', 255, 128, 0, 1]);
    assert.deepEqual(func('rgb(255 128 0 / 50%)'), ['rgb', 255, 128, 0, 0.5]);
    assert.deepEqual(func('hsl(120 100% 50% / 0.25)'), [
      'hsl',
      120,
      100,
      50,
      0.25
    ]);
    assert.deepEqual(func('oklch(0.6 0.15 180)'), ['oklch', 0.6, 0.15, 180, 1]);
  });

  it('should resolve comma-separated legacy rgb and hsl fallbacks', () => {
    assert.deepEqual(func('rgb(255, 0, 0)'), ['rgb', 255, 0, 0, 1]);
    assert.deepEqual(func('rgba(255, 0, 0, 0.5)'), ['rgb', 255, 0, 0, 0.5]);
    assert.deepEqual(func('hsl(120, 100%, 50%)'), ['hsl', 120, 100, 50, 1]);
    assert.deepEqual(func('hsla(120, 100%, 50%, 0.25)'), [
      'hsl',
      120,
      100,
      50,
      0.25
    ]);
  });

  it('should return null for empty, non-array, or non-function token inputs', () => {
    assert.isNull(specifiedValue.resolveSpecifiedColorValueFallback([]));
    assert.isNull(
      specifiedValue.resolveSpecifiedColorValueFallback(
        null as unknown as CSSToken[]
      )
    );
    assert.isNull(func('not a color'));
    assert.isNull(func('rgb()'));
  });

  it('should return null for unsupported functions or malformed arguments', () => {
    assert.isNull(func('color(srgb 1 0 0)'));
    assert.isNull(func('invalid_func(1 2 3)'));
    assert.isNull(func('rgb(1 2)'));
    assert.isNull(func('hwb(120, 0%, 0%)'));
    assert.isNull(func('rgb(1 2 3 / 0.5 / 0.5)'));
  });

  it('should return null for malformed comma-separated legacy arguments', () => {
    assert.isNull(func('rgb(255, 0)'));
    assert.isNull(func('rgb(255, 0, 0, 1, 1)'));
    assert.isNull(func('rgb(255, , 0)'));
  });

  it('should return null for comma-separated legacy rgb/rgba with mixed channels', () => {
    assert.isNull(func('rgb(10%, 20, 30%)'));
    assert.isNull(func('rgba(0, 50%, 255, 0.5)'));
    assert.isNull(func('RGB(100, none, 50%)'));
  });

  it('should handle empty slashGroups[0] fallback safely', () => {
    const leadingSlashTokens: CSSToken[] = [
      [TokenType.Function, 'rgb(', 0, 4, undefined],
      [TokenType.Delim, '/', 4, 5, undefined],
      [TokenType.Number, '0.5', 5, 8, undefined],
      [TokenType.CloseParen, ')', 8, 9, undefined]
    ];
    assert.isNull(
      specifiedValue.resolveSpecifiedColorValueFallback(leadingSlashTokens)
    );
  });

  it('should return null when comma-separated legacy groups count is invalid', () => {
    assert.isNull(
      specifiedValue.resolveSpecifiedColorValueFallback(
        tokenize({ css: 'hsl(120, 100%)' })
      )
    );
    assert.isNull(
      specifiedValue.resolveSpecifiedColorValueFallback(
        tokenize({ css: 'hsl(120, 100%, 50%, 1, 1)' })
      )
    );
  });

  it('should return null when any comma-separated legacy channel is empty', () => {
    assert.isNull(
      specifiedValue.resolveSpecifiedColorValueFallback(
        tokenize({ css: 'hsl(, 100%, 50%)' })
      )
    );
    assert.isNull(
      specifiedValue.resolveSpecifiedColorValueFallback(
        tokenize({ css: 'hsl(120, , 50%)' })
      )
    );
    assert.isNull(
      specifiedValue.resolveSpecifiedColorValueFallback(
        tokenize({ css: 'hsl(120, 100%, )' })
      )
    );
  });

  it('should return null when comma-separated rgb channels mix numbers and percentages', () => {
    assert.isNull(
      specifiedValue.resolveSpecifiedColorValueFallback(
        tokenize({ css: 'rgb(255, 50%, 0)' })
      )
    );
    assert.isNull(
      specifiedValue.resolveSpecifiedColorValueFallback(
        tokenize({ css: 'rgba(10%, 128, 0, 0.5)' })
      )
    );
  });

  it('should slice innerTokens with and without a closing parenthesis', () => {
    // hasCloseParen === true (with trailing trivia after ')')
    assert.deepEqual(func('rgb(255, 0, 0)   /* trailing */'), [
      'rgb',
      255,
      0,
      0,
      1
    ]);

    // hasCloseParen === true with leading trivia before function token
    assert.deepEqual(func('  /* leading */ hsl(120 100% 50% / 0.5)'), [
      'hsl',
      120,
      100,
      50,
      0.5
    ]);

    // hasCloseParen === false (slice end is undefined)
    assert.deepEqual(func('rgb(255, 0, 0'), ['rgb', 255, 0, 0, 1]);
    assert.deepEqual(func('hsl(120, 100%, 50%'), ['hsl', 120, 100, 50, 1]);
  });
});

describe('resolve specified color value', () => {
  const func = specifiedValue.resolveSpecifiedColorValue;

  it('should return empty string if value is not a string or empty', () => {
    assert.strictEqual(func(123 as any, { format: VAL_SPEC }), '');
    assert.strictEqual(func(null as any, { format: VAL_SPEC }), '');
    assert.strictEqual(func(undefined as any, { format: VAL_SPEC }), '');
    assert.strictEqual(func('', { format: VAL_SPEC }), '');
    assert.strictEqual(func('   ', { format: VAL_SPEC }), '');
  });

  it('should resolve transparent and current color keywords', () => {
    assert.strictEqual(
      func('transparent', { format: VAL_SPEC }),
      'transparent'
    );
    assert.strictEqual(
      func('TRANSPARENT', { format: VAL_SPEC }),
      'transparent'
    );
    assert.strictEqual(
      func('currentcolor', { format: VAL_SPEC }),
      'currentcolor'
    );
    assert.strictEqual(
      func('CURRENTCOLOR', { format: VAL_SPEC }),
      'currentcolor'
    );
  });

  it('should resolve named colors and hex colors', () => {
    assert.strictEqual(func('red', { format: VAL_SPEC }), 'red');
    assert.strictEqual(func('RED', { format: VAL_SPEC }), 'red');
    assert.deepEqual(func('#00ff00', { format: VAL_SPEC }), [
      'rgb',
      0,
      255,
      0,
      1
    ]);
  });

  it('should handle invalid values', () => {
    assert.strictEqual(func('invalid_color'), '');
    assert.strictEqual(func('invalid_color', { format: VAL_SPEC }), '');
    assert.strictEqual(func('invalid_func()', { format: VAL_SPEC }), '');
  });

  it('should resolve hsl, hwb, lab, lch, oklab, oklch colors', () => {
    assert.deepEqual(func('hsl(120 100% 50%)', { format: VAL_SPEC }), [
      'rgb',
      0,
      255,
      0,
      1
    ]);
    assert.deepEqual(func('hwb(120 0% 0%)', { format: VAL_SPEC }), [
      'rgb',
      0,
      255,
      0,
      1
    ]);
    assert.deepEqual(func('lab(50 20 30)', { format: VAL_SPEC }), [
      'lab',
      50,
      20,
      30,
      1
    ]);
    assert.deepEqual(func('lch(50 20 30)', { format: VAL_SPEC }), [
      'lch',
      50,
      20,
      30,
      1
    ]);
    assert.deepEqual(func('oklab(0.5 0.1 0.1)', { format: VAL_SPEC }), [
      'oklab',
      0.5,
      0.1,
      0.1,
      1
    ]);
    assert.deepEqual(func('oklch(0.5 0.1 30)', { format: VAL_SPEC }), [
      'oklch',
      0.5,
      0.1,
      30,
      1
    ]);
  });

  it('should return parsed result for valid color function', () => {
    const res = func(
      'rgba(calc(50% + (sign(1em - 10px) * 10%)), 400%, -400%, 0.5)'
    );
    assert.deepEqual(res, [
      'rgb',
      'calc(50% + (10% * sign(1em - 10px)))',
      255,
      0,
      0.5
    ]);
  });

  it('should return normalized value for calc(0 / 0)', () => {
    const res = func('rgb(0, 0, calc(0 / 0))');
    assert.deepEqual(res, ['rgb', 0, 0, 0, 1]);
  });

  it('should return cached result on consecutive calls', () => {
    const res1 = func('red', { format: VAL_SPEC });
    const res2 = func('red', { format: VAL_SPEC });
    assert.strictEqual(res1, 'red');
    assert.strictEqual(res2, 'red');

    const res3 = func('#ff0000', { format: VAL_SPEC });
    const res4 = func('#ff0000', { format: VAL_SPEC });
    assert.deepEqual(res3, ['rgb', 255, 0, 0, 1]);
    assert.deepEqual(res4, ['rgb', 255, 0, 0, 1]);
  });

  it('should reject legacy color functions containing the alpha identifier', () => {
    assert.strictEqual(func('rgb(0 0 0 / alpha)', { format: VAL_SPEC }), '');
    assert.strictEqual(func('RGBA(0 0 0 / ALPHA)', { format: VAL_SPEC }), '');
    assert.strictEqual(func('rgb(0, 0, 0, alpha)', { format: VAL_SPEC }), '');
    assert.strictEqual(func('hsl(0 0% 0% / Alpha)', { format: VAL_SPEC }), '');
    assert.strictEqual(func('hwb(0 0% 0% / alpha)', { format: VAL_SPEC }), '');
  });

  it('should not treat alpha identifier as invalid legacy alpha for non-legacy functions', () => {
    assert.deepEqual(
      func('alpha(from rebeccapurple / 0.5)', { format: VAL_SPEC }),
      ['srgb', 0.4, 0.2, 0.6, 0.5]
    );
  });
});

describe('resolve specified color func', () => {
  const func = specifiedValue.resolveSpecifiedColorFunc;

  it('should return empty string if value is not a string or empty', () => {
    assert.strictEqual(func(123 as any, { format: VAL_SPEC }), '');
    assert.strictEqual(func('', { format: VAL_SPEC }), '');
    assert.strictEqual(func('   ', { format: VAL_SPEC }), '');
  });

  it('should handle invalid color function inputs', () => {
    assert.strictEqual(func('invalid_func()', { format: VAL_SPEC }), '');
    assert.strictEqual(
      func('color(invalid-space 1 0 0)', { format: VAL_SPEC }),
      ''
    );
  });

  it('should return parsed channels for valid color() functions', () => {
    assert.deepEqual(func('color(srgb 1 0 0 / 0.5)', { format: VAL_SPEC }), [
      'srgb',
      1,
      0,
      0,
      0.5
    ]);
  });

  it('should normalize xyz to xyz-d65 and lowercase other color spaces', () => {
    assert.deepEqual(
      func('color(XYZ 0.5 0 0 / calc(50% + (sign(1em - 10px) * 10%)))', {
        format: VAL_SPEC
      }),
      ['xyz-d65', 0.5, 0, 0, 'calc(50% + (10% * sign(1em - 10px)))']
    );
    assert.deepEqual(
      func('color(XYZ-D65 0.5 0 0 / calc(50% + (sign(1em - 10px) * 10%)))', {
        format: VAL_SPEC
      }),
      ['xyz-d65', 0.5, 0, 0, 'calc(50% + (10% * sign(1em - 10px)))']
    );
  });

  it('should return cached result on consecutive calls', () => {
    const res1 = func('color(srgb 0 1 0)');
    const res2 = func('color(srgb 0 1 0)');
    assert.deepEqual(res1, ['srgb', 0, 1, 0, 1]);
    assert.deepEqual(res2, ['srgb', 0, 1, 0, 1]);

    const res3 = func('color(foo 0 1 0)');
    const res4 = func('color(foo 0 1 0)');
    assert.strictEqual(res3, '');
    assert.strictEqual(res4, '');
  });

  it('should return empty string when generateSpecifiedColorChannels returns null', () => {
    // invalid angle product in color channel
    assert.strictEqual(
      func('color(srgb calc(0.56turn * -0.43turn) 0 0)', {
        format: VAL_SPEC
      }),
      ''
    );
    // mixed percentage and length arithmetic in color channel
    assert.strictEqual(
      func('color(xyz-d65 0 sign(0% - 0px) 0)', {
        format: VAL_SPEC
      }),
      ''
    );
    // invalid math expression in alpha channel
    assert.strictEqual(
      func('color(srgb 0 0 0 / calc(0.56turn * -0.43turn))', {
        format: VAL_SPEC
      }),
      ''
    );
  });
});

describe('resolve specified value', () => {
  const func = specifiedValue.resolveSpecifiedValue;

  it('should return empty string if value is not a string, empty', () => {
    assert.strictEqual(func(123 as any, { format: VAL_SPEC }), '');
    assert.strictEqual(func('', { format: VAL_SPEC }), '');
    assert.strictEqual(func('   ', { format: VAL_SPEC }), '');
  });

  it('should override format and resolve', () => {
    assert.strictEqual(func('red'), 'red');
    assert.strictEqual(func('red', { format: VAL_COMP }), 'red');
  });

  it('should resolve named colors, transparent, and currentcolor', () => {
    assert.strictEqual(func('red', { format: VAL_SPEC }), 'red');
    assert.strictEqual(func('BLUE', { format: VAL_SPEC }), 'blue');
    assert.strictEqual(
      func('transparent', { format: VAL_SPEC }),
      'transparent'
    );
    assert.strictEqual(
      func('TRANSPARENT', { format: VAL_SPEC }),
      'transparent'
    );
    assert.strictEqual(
      func('currentcolor', { format: VAL_SPEC }),
      'currentcolor'
    );
    assert.strictEqual(
      func('currentColor', { format: VAL_SPEC }),
      'currentcolor'
    );
    assert.strictEqual(func('notanamedcolor', { format: VAL_SPEC }), '');
  });

  it('should resolve var() expressions', () => {
    assert.strictEqual(
      func('var(--my-color)', { format: VAL_SPEC, maxLength: 10 }),
      ''
    );
    assert.strictEqual(
      func('var(--my-color)', { format: VAL_SPEC }),
      'var(--my-color)'
    );
    assert.strictEqual(
      func('var(--non-existent, red)', { format: VAL_SPEC }),
      'var(--non-existent, red)'
    );
    assert.strictEqual(
      func('color(from var(--my-color) r g b)', { format: VAL_SPEC }),
      'color(from var(--my-color) r g b)'
    );
    assert.strictEqual(
      func('color(from /* comment */var( --my-color ) r g b)', {
        format: VAL_SPEC
      }),
      'color(from /* comment */var( --my-color ) r g b)'
    );
  });

  it('should resolve light-dark() expressions', () => {
    assert.strictEqual(
      func('light-dark(red, #0000ff)', { format: VAL_SPEC }),
      'light-dark(red, rgb(0, 0, 255))'
    );
    assert.strictEqual(
      func('light-dark(red,blue)', { format: VAL_SPEC }),
      'light-dark(red, blue)'
    );
    assert.strictEqual(
      func('LIGHT-DARK(  white ,  #000  )', { format: VAL_SPEC }),
      'light-dark(white, rgb(0, 0, 0))'
    );
    assert.strictEqual(
      func('light-dark(var(--light), var(--dark))', { format: VAL_SPEC }),
      'light-dark(var(--light), var(--dark))'
    );
    assert.strictEqual(
      func('light-dark(color-mix(in srgb, red, white), contrast-color(#000))', {
        format: VAL_SPEC
      }),
      'light-dark(color-mix(in srgb, red, white), contrast-color(rgb(0, 0, 0)))'
    );
    assert.strictEqual(func('light-dark()', { format: VAL_SPEC }), '');
    assert.strictEqual(func('light-dark(foo)', { format: VAL_SPEC }), '');
    assert.strictEqual(func('light-dark(, bar)', { format: VAL_SPEC }), '');
    assert.strictEqual(func('light-dark(red, )', { format: VAL_SPEC }), '');
    assert.strictEqual(
      func('light-dark(invalid, blue)', { format: VAL_SPEC }),
      ''
    );
    assert.strictEqual(
      func('light-dark(red, invalid)', { format: VAL_SPEC }),
      ''
    );
    assert.strictEqual(
      func('light-dark(red, green, blue)', { format: VAL_SPEC }),
      ''
    );
    assert.strictEqual(
      func('light-dark(red, blue', { format: VAL_SPEC }),
      'light-dark(red, blue)'
    );
    assert.strictEqual(
      func('light-dark(red, invalid', { format: VAL_SPEC }),
      ''
    );

    const cached1 = func('light-dark(#fff, #000)', { format: VAL_SPEC });
    const cached2 = func('light-dark(#fff, #000)', { format: VAL_SPEC });
    assert.strictEqual(cached1, 'light-dark(rgb(255, 255, 255), rgb(0, 0, 0))');
    assert.strictEqual(cached2, 'light-dark(rgb(255, 255, 255), rgb(0, 0, 0))');
  });

  it('should resolve contrast-color() expressions', () => {
    assert.strictEqual(
      func('contrast-color(red)', { format: VAL_SPEC }),
      'contrast-color(red)'
    );
    assert.strictEqual(
      func('CONTRAST-COLOR(#0000ff)', { format: VAL_SPEC }),
      'contrast-color(rgb(0, 0, 255))'
    );
    assert.strictEqual(
      func('  contrast-color(  currentColor  )  ', { format: VAL_SPEC }),
      'contrast-color(currentcolor)'
    );
    assert.strictEqual(
      func('contrast-color(var(--bg-color))', { format: VAL_SPEC }),
      'contrast-color(var(--bg-color))'
    );
    assert.strictEqual(
      func('contrast-color(color-mix(in srgb, red, blue))', {
        format: VAL_SPEC
      }),
      'contrast-color(color-mix(in srgb, red, blue))'
    );
    assert.strictEqual(
      func('contrast-color(light-dark(white, black))', { format: VAL_SPEC }),
      'contrast-color(light-dark(white, black))'
    );
    assert.strictEqual(
      func('contrast-color(contrast-color(red))', { format: VAL_SPEC }),
      'contrast-color(contrast-color(red))'
    );
    assert.strictEqual(func('contrast-color()', { format: VAL_SPEC }), '');
    assert.strictEqual(func('contrast-color(   )', { format: VAL_SPEC }), '');
    assert.strictEqual(
      func('contrast-color(invalid)', { format: VAL_SPEC }),
      ''
    );
    assert.strictEqual(
      func('contrast-color(red, blue)', { format: VAL_SPEC }),
      ''
    );
    assert.strictEqual(
      func('contrast-color(red', { format: VAL_SPEC }),
      'contrast-color(red)'
    );
    assert.strictEqual(
      func('contrast-color(invalid', { format: VAL_SPEC }),
      ''
    );
    assert.strictEqual(
      func('contrast-color(red) extra', { format: VAL_SPEC }),
      ''
    );

    const cached1 = func('contrast-color(#112233)', { format: VAL_SPEC });
    const cached2 = func('contrast-color(#112233)', { format: VAL_SPEC });
    assert.strictEqual(cached1, 'contrast-color(rgb(17, 34, 51))');
    assert.strictEqual(cached2, 'contrast-color(rgb(17, 34, 51))');
  });

  it('should resolve alpha() expressions', () => {
    assert.strictEqual(
      func('alpha(from rebeccapurple / 0.5)', { format: VAL_SPEC }),
      'alpha(from rebeccapurple / 0.5)'
    );
    assert.strictEqual(
      func('ALPHA(FROM #ff00aa / 50%)', { format: VAL_SPEC }),
      'alpha(from rgb(255, 0, 170) / 50%)'
    );
    assert.strictEqual(
      func('alpha(from rebeccapurple / none)', { format: VAL_SPEC }),
      'alpha(from rebeccapurple / none)'
    );
    assert.strictEqual(
      func('alpha(from hsl(120deg 50% 25%) / calc(0.2 + 0.3))', {
        format: VAL_SPEC
      }),
      'alpha(from rgb(32, 96, 32) / calc(0.5))'
    );
    assert.strictEqual(
      func('alpha(from light-dark(green, red) / 0.5)', {
        format: VAL_SPEC,
        colorScheme: 'dark'
      }),
      'alpha(from light-dark(green, red) / 0.5)'
    );
    assert.strictEqual(
      func('alpha(from unknowncolor / 0.5)', { format: VAL_SPEC }),
      ''
    );
    assert.strictEqual(
      func('alpha(from rebeccapurple)', { format: VAL_SPEC }),
      ''
    );

    const cached1 = func('alpha(from #112233 / 0.25)', { format: VAL_SPEC });
    const cached2 = func('alpha(from #112233 / 0.25)', { format: VAL_SPEC });
    assert.strictEqual(cached1, 'alpha(from rgb(17, 34, 51) / 0.25)');
    assert.strictEqual(cached2, 'alpha(from rgb(17, 34, 51) / 0.25)');
  });

  it('should resolve calc() expressions', () => {
    assert.strictEqual(
      func('rgb(calc(100 + 55), 0, 0)', { format: VAL_SPEC }),
      'rgb(155, 0, 0)'
    );
    assert.strictEqual(
      func('rgb(calc(100 + 55),0,0)', { format: VAL_SPEC }),
      'rgb(155, 0, 0)'
    );
    assert.strictEqual(
      func('hsl(calc(120deg + 60deg) 100% 50%)', { format: VAL_SPEC }),
      'rgb(0, 255, 255)'
    );
  });

  it('should resolve color-mix() and relative color syntax', () => {
    assert.strictEqual(
      func('color-mix(in srgb,red,blue)', { format: VAL_SPEC }),
      'color-mix(in srgb, red, blue)'
    );
    assert.strictEqual(
      func('color-mix(in srgb, invalid-color, blue)', { format: VAL_SPEC }),
      ''
    );
    assert.strictEqual(
      func('rgb(from red r g b)', { format: VAL_SPEC }),
      'rgb(from red r g b)'
    );
    assert.strictEqual(
      func('rgb(from red invalid-syntax)', { format: VAL_SPEC }),
      ''
    );
  });

  it('should resolve color() function values with and without alpha', () => {
    assert.strictEqual(
      func('color(srgb 1 0 0)', { format: VAL_SPEC }),
      'color(srgb 1 0 0)'
    );
    assert.strictEqual(
      func('color(srgb 1 0 0 / 0.5)', { format: VAL_SPEC }),
      'color(srgb 1 0 0 / 0.5)'
    );
    assert.strictEqual(
      func('color(invalid-space 1 0 0)', { format: VAL_SPEC }),
      ''
    );
  });

  it('should format rgb/rgba and other color functions based on alpha', () => {
    assert.strictEqual(
      func('rgb(255, 0, 0)', { format: VAL_SPEC }),
      'rgb(255, 0, 0)'
    );
    assert.strictEqual(
      func('rgba(255, 0, 0, 0.5)', { format: VAL_SPEC }),
      'rgba(255, 0, 0, 0.5)'
    );
    assert.strictEqual(
      func('lab(50 20 30)', { format: VAL_SPEC }),
      'lab(50 20 30)'
    );
    assert.strictEqual(
      func('lab(50 20 30 / 0.5)', { format: VAL_SPEC }),
      'lab(50 20 30 / 0.5)'
    );
  });

  it('should return empty string for invalid color values', () => {
    assert.strictEqual(func('invalid-color-value', { format: VAL_SPEC }), '');
    assert.strictEqual(
      func('color-mix(unknown, blue)', { format: VAL_SPEC }),
      ''
    );
  });

  it('should resolve contrast-color() with calc', () => {
    const resInner = func(
      'color(srgb calc(0.5) calc(1 + (sign(20cqw - 10px) * 0.5)) 1 / .5)'
    );
    assert.strictEqual(
      resInner,
      'color(srgb calc(0.5) calc(1 + (0.5 * sign(20cqw - 10px))) 1 / 0.5)'
    );

    const res = func(
      'contrast-color(color(srgb calc(0.5) calc(1 + (sign(20cqw - 10px) * 0.5)) 1 / .5))'
    );
    assert.strictEqual(
      res,
      'contrast-color(color(srgb calc(0.5) calc(1 + (0.5 * sign(20cqw - 10px))) 1 / 0.5))'
    );
  });

  it('should return empty string when resolveColorChannels returns null', () => {
    assert.strictEqual(func('color(srgb NaN% 0 0)', { format: VAL_SPEC }), '');
  });

  it('should return with calc(NaN) preserved', () => {
    assert.strictEqual(
      func('oklch(0.5 0.1 calc(NaN))', { format: VAL_SPEC }),
      'oklch(0.5 0.1 calc(NaN))'
    );
  });

  it('should return with calc(infinity) preserved', () => {
    assert.strictEqual(
      func('oklch(0.5 0.1 calc(infinity))', { format: VAL_SPEC }),
      'oklch(0.5 0.1 calc(infinity))'
    );
  });

  it('should return cached result on consecutive calls', () => {
    const res1 = func('red', { format: VAL_SPEC });
    const res2 = func('red', { format: VAL_SPEC });
    assert.strictEqual(res1, 'red');
    assert.strictEqual(res2, 'red');

    const res3 = func('#ff0000', { format: VAL_SPEC });
    const res4 = func('#ff0000', { format: VAL_SPEC });
    assert.deepEqual(res3, 'rgb(255, 0, 0)');
    assert.deepEqual(res4, 'rgb(255, 0, 0)');
  });

  it('should normalize string resolvedValue and fallback to empty string for non-string', () => {
    assert.equal(func('color(srgb 0.5 0.25 0)'), 'color(srgb 0.5 0.25 0)');
    assert.equal(func('invalid-color-token'), '');
  });
});
