/**
 * specified-relative-color.test
 */

/* api */
import { tokenize } from '@csstools/css-tokenizer';
import { afterEach, assert, beforeEach, describe, it } from 'vitest';

/* test */
import { lruCache } from '../src/utils/cache';
import { resolveSpecifiedValue } from '../src/resolvers/specified-value';
import * as specRelColor from '../src/resolvers/specified-relative-color';

beforeEach(() => {
  lruCache.clear();
});

afterEach(() => {
  lruCache.clear();
});

describe('check tokens', () => {
  const func = specRelColor.checkTokens;

  it('should return true when tokens contain relative color syntax with "from"', () => {
    const tokens = tokenize({ css: 'rgb(from rebeccapurple r g b)' });
    const res = func(tokens);
    assert.strictEqual(res, true, 'result');
  });

  it('should return true for all supported color functions', () => {
    const colorFuncs = [
      'color(from color(srgb 1 0 0) srgb r g b)',
      'hsl(from rebeccapurple h s l)',
      'hsla(from rebeccapurple h s l / alpha)',
      'hwb(from rebeccapurple h w b)',
      'lab(from lab(25 20 50) l a b)',
      'lch(from lch(25 20 50) l c h)',
      'oklab(from oklab(0.5 0.1 0.1) l a b)',
      'oklch(from oklch(0.5 0.1 50) l c h)',
      'rgb(from rebeccapurple r g b)',
      'rgba(from rebeccapurple r g b / alpha)'
    ];
    for (const css of colorFuncs) {
      const tokens = tokenize({ css });
      const res = func(tokens);
      assert.strictEqual(res, true, `result for ${css}`);
    }
  });

  it('should return true when color function is followed by whitespace and "from"', () => {
    const tokens = tokenize({ css: 'rgb(   from rebeccapurple r g b)' });
    const res = func(tokens);
    assert.strictEqual(res, true, 'result');
  });

  it('should return true when color function is followed by comment and "from"', () => {
    const tokens = tokenize({
      css: 'rgb(/* comment */ from rebeccapurple r g b)'
    });
    const res = func(tokens);
    assert.strictEqual(res, true, 'result');
  });

  it('should return true when color function is followed by mixed whitespace and comments before "from"', () => {
    const tokens = tokenize({
      css: 'rgb( /* comment */   from rebeccapurple r g b)'
    });
    const res = func(tokens);
    assert.strictEqual(res, true, 'result');
  });

  it('should return false when tokens contain var() function', () => {
    const tokens = tokenize({ css: 'rgb(from var(--foo) r g b)' });
    const res = func(tokens);
    assert.strictEqual(res, false, 'result');
  });

  it('should return false when tokens contain var() in channel expressions', () => {
    const tokens = tokenize({ css: 'rgb(from rebeccapurple var(--r) g b)' });
    const res = func(tokens);
    assert.strictEqual(res, false, 'result');
  });

  it('should return false when first token is var(', () => {
    const tokens = tokenize({ css: 'var(--foo)' });
    const res = func(tokens);
    assert.strictEqual(res, false, 'result');
  });

  it('should return false when first token is not a function', () => {
    const tokens = tokenize({ css: 'rebeccapurple' });
    const res = func(tokens);
    assert.strictEqual(res, false, 'result');
  });

  it('should return false when first token is an unsupported function', () => {
    const tokens = tokenize({ css: 'calc(10px + 20px)' });
    const res = func(tokens);
    assert.strictEqual(res, false, 'result');
  });

  it('should return false when tokens do not contain relative color syntax', () => {
    const tokens = tokenize({ css: 'rgb(123 456 789)' });
    const res = func(tokens);
    assert.strictEqual(res, false, 'result');
  });

  it('should return false when "from" is present without preceding color function', () => {
    const tokens = tokenize({ css: 'from rebeccapurple' });
    const res = func(tokens);
    assert.strictEqual(res, false, 'result');
  });

  it('should return false when tokens are empty (only EOF)', () => {
    const tokens = tokenize({ css: '' });
    const res = func(tokens);
    assert.strictEqual(res, false, 'result');
  });
});

describe('check channel tokens', () => {
  const func = specRelColor.checkChannelTokens;

  it('should return false when colorSpace is unknown or missing', () => {
    const tokens = tokenize({ css: 'r g b' });
    assert.strictEqual(func(tokens, ''), false);
    assert.strictEqual(func(tokens, 'unknown'), false);
  });

  it('should return true for valid channel identifiers in colorSpace', () => {
    const tokens = tokenize({ css: 'r g b' });
    assert.strictEqual(func(tokens, 'rgb'), true);

    const hslTokens = tokenize({ css: 'calc(h + 90deg)' });
    assert.strictEqual(func(hslTokens, 'hsl', 0), true);

    const hslaTokens = tokenize({ css: '0deg' });
    assert.strictEqual(func(hslaTokens, 'hsla', 0), true);

    const hwbTokens = tokenize({ css: '25deg' });
    assert.strictEqual(func(hwbTokens, 'hwb', 0), true);

    const lchTokens = tokenize({ css: '400deg' });
    assert.strictEqual(func(lchTokens, 'lch', 2), true);

    const oklchTokens = tokenize({ css: 'calc(h + 30deg)' });
    assert.strictEqual(func(oklchTokens, 'oklch', 2), true);
  });

  it('should allow "none" and "alpha" identifiers', () => {
    const tokens = tokenize({ css: 'none g b / alpha' });
    assert.strictEqual(func(tokens, 'rgb'), true);
  });

  it('should return true when there are no ident tokens (e.g., numbers or expressions)', () => {
    const tokens = tokenize({ css: '10 20 30' });
    assert.strictEqual(func(tokens, 'rgb'), true);
  });

  it('should return false when an invalid channel identifier is present', () => {
    const tokens = tokenize({ css: 'h s l' });
    assert.strictEqual(func(tokens, 'rgb'), false);

    const calcTokens = tokenize({ css: 'calc(invalid + 1) g b' });
    assert.strictEqual(func(calcTokens, 'rgb'), false);
  });

  it('should reject angle units on non-hue channels or unsupported color spaces', () => {
    const angleTokens = tokenize({ css: '10deg' });
    assert.strictEqual(func(angleTokens, 'hsl', 1), false);
    assert.strictEqual(func(angleTokens, 'hsl', 2), false);
    assert.strictEqual(func(angleTokens, 'hwb', 1), false);
    assert.strictEqual(func(angleTokens, 'lch', 0), false);
    assert.strictEqual(func(angleTokens, 'oklch', 1), false);
    assert.strictEqual(func(angleTokens, 'rgb', 0), false);
    assert.strictEqual(func(angleTokens, 'xyz-d65', 0), false);
    assert.strictEqual(func(angleTokens, 'hsl'), false);
  });
});

describe('parse tokens', () => {
  const func = specRelColor.parseTokens;

  it('should parse rgb relative color tokens without alpha', () => {
    const tokens = tokenize({ css: 'rgb(from rebeccapurple r g b)' });
    const res = func(tokens);
    assert.deepEqual(res, {
      colorFn: 'rgb(',
      colorSpace: 'rgb',
      fromColor: 'rebeccapurple',
      hasExplicitAlpha: false,
      toChannels: ['r', 'g', 'b', 1]
    });
  });

  it('should parse rgb relative color tokens with alpha', () => {
    const tokens = tokenize({
      css: 'rgb(from rebeccapurple calc(r * 2) g b / 0.5)'
    });
    const res = func(tokens);
    assert.deepEqual(res, {
      colorFn: 'rgb(',
      colorSpace: 'rgb',
      fromColor: 'rebeccapurple',
      hasExplicitAlpha: true,
      toChannels: ['calc(r * 2)', 'g', 'b', '0.5']
    });
  });

  it('should parse color() relative color tokens and extract colorSpace', () => {
    const tokens = tokenize({
      css: 'color(from color(srgb 1 0 0) srgb r g b / 0.8)'
    });
    const res = func(tokens);
    assert.deepEqual(res, {
      colorFn: 'color(',
      colorSpace: 'srgb',
      fromColor: 'color(srgb 1 0 0)',
      hasExplicitAlpha: true,
      toChannels: ['r', 'g', 'b', '0.8']
    });
  });

  it('should return null for color() with invalid or missing color space', () => {
    const tokens = tokenize({
      css: 'color(from rebeccapurple invalid-space r g b)'
    });
    const res = func(tokens);
    assert.strictEqual(res, null);
  });

  it('should return null for unsupported color function', () => {
    const tokens = tokenize({
      css: 'oklch2(from oklch(0.5 0.1 50) l c h)'
    });
    const res = func(tokens);
    assert.strictEqual(res, null);
  });

  it('should return null when channels are fewer than TRIA', () => {
    const tokens = tokenize({
      css: 'rgb(from rebeccapurple r g)'
    });
    const res = func(tokens);
    assert.strictEqual(res, null);
  });

  it('should ignore comment tokens while parsing', () => {
    const tokens = tokenize({
      css: 'rgb(from /* comment */ rebeccapurple r /* comment */ g b)'
    });
    const res = func(tokens);
    assert.deepEqual(res, {
      colorFn: 'rgb(',
      colorSpace: 'rgb',
      fromColor: 'rebeccapurple',
      hasExplicitAlpha: false,
      toChannels: ['r', 'g', 'b', 1]
    });
  });
});

describe('has incompatible channel math', () => {
  const func = specRelColor.hasIncompatibleChannelMath;

  it('should return true when calc() mixes channel ident and percentage with + or -', () => {
    const tokens = tokenize({ css: 'calc(x + 1%)' });
    assert.strictEqual(func(tokens, 'xyz-d65'), true);
  });

  it('should return false for valid expressions or unknown colorSpace', () => {
    assert.strictEqual(func(tokenize({ css: 'x' }), 'xyz-d65'), false);
    assert.strictEqual(
      func(tokenize({ css: 'calc(x + 1)' }), 'xyz-d65'),
      false
    );
    assert.strictEqual(
      func(tokenize({ css: 'calc(x + 1%)' }), 'unknown'),
      false
    );
  });
});

describe('has incompatible hue angle math', () => {
  const func = specRelColor.hasIncompatibleHueAngleMath;

  it('should return true when calc() mixes hue ident and angle dimension with + or -', () => {
    assert.strictEqual(func(tokenize({ css: 'calc(h + 1deg)' }), 'lch'), true);
    assert.strictEqual(
      func(tokenize({ css: 'calc(h - 90deg)' }), 'oklch'),
      true
    );
    assert.strictEqual(
      func(tokenize({ css: 'calc(0.5turn + h)' }), 'hsl'),
      true
    );
    assert.strictEqual(
      func(tokenize({ css: 'calc(h + 100grad)' }), 'hwb'),
      true
    );
  });

  it('should return false for valid expressions or unsupported colorSpace', () => {
    assert.strictEqual(func(tokenize({ css: 'h' }), 'lch'), false);
    assert.strictEqual(func(tokenize({ css: 'calc(h + 1)' }), 'lch'), false);
    assert.strictEqual(func(tokenize({ css: 'calc(h * 2)' }), 'lch'), false);
    assert.strictEqual(func(tokenize({ css: 'calc(h + 1deg)' }), 'rgb'), false);
    assert.strictEqual(
      func(tokenize({ css: 'calc(h + 1deg)' }), 'xyz-d65'),
      false
    );
  });
});

describe('resolve relative channels', () => {
  const func = specRelColor.resolveRelativeChannels;

  it('should resolve channel identifiers and numeric alpha', () => {
    const res = func(['r', 'g', 'b', 0.5], 'rgb');
    assert.deepEqual(res, ['r', 'g', 'b', 0.5]);
  });

  it('should round finite numeric channel values to HEX precision', () => {
    const res = func([0.1234567, 20, 30, 1], 'rgb');
    assert.deepEqual(res, [0.123457, 20, 30, 1]);
  });

  it('should keep non-finite numeric values such as Infinity and -Infinity', () => {
    const res = func([Infinity, -Infinity, 10, 1], 'rgb');
    assert.deepEqual(res, [Infinity, -Infinity, 10, 1]);
  });

  it('should resolve calc() string channels with format VAL_SPEC', () => {
    const res = func(['calc(10 + 20)', 'g', 'calc(2 / 3)', 0.8], 'rgb');
    assert.deepEqual(res, ['calc(30)', 'g', 'calc(0.666667)', 0.8]);
  });

  it('should resolve parenthesized channel expressions', () => {
    const res = func(
      ['(r + 1)', '(g - 10)', '(b * 2)', '(alpha - 0.2)'],
      'rgb'
    );
    assert.deepEqual(res, [
      '(1 + r)',
      '(-10 + g)',
      '(2 * b)',
      '(-0.2 + alpha)'
    ]);
  });

  it('should push NONE when channel is neither numeric nor string', () => {
    const res = func(['r', 'g', 'b', {} as any], 'rgb');
    assert.deepEqual(res, ['r', 'g', 'b', 'none']);
  });

  it('should return null when checkChannelTokens returns false', () => {
    assert.strictEqual(func(['h', 'g', 'b', 1], 'rgb'), null);
    assert.strictEqual(func(['calc(invalid + 1)', 'g', 'b', 1], 'rgb'), null);
    assert.strictEqual(func(['r', 'g', 'b', 1], 'unknown'), null);
  });

  it('should resolve valid percentage channels and round to HEX precision', () => {
    const res = func(['50%', '12.34567%', 'g', 1], 'rgb');
    assert.deepEqual(res, ['50%', '12.3457%', 'g', 1]);
  });

  it('should return null for non-finite or invalid percentage channels', () => {
    assert.strictEqual(func(['Infinity%', 'g', 'b', 1], 'rgb'), null);
    assert.strictEqual(func(['-Infinity%', 'g', 'b', 1], 'rgb'), null);
    assert.strictEqual(func(['NaN%', 'g', 'b', 1], 'rgb'), null);
    assert.strictEqual(func(['abc%', 'g', 'b', 1], 'rgb'), null);
  });

  it('should detect calc() function as a math expression', () => {
    const res = func(['calc(10 + 20)', 'g', 'b', 1], 'rgb');
    assert.deepEqual(res, ['calc(30)', 'g', 'b', 1]);
  });

  it('should detect parentheses as a math expression', () => {
    const res = func(['(r + 1)', '(g - 10)', '(b * 2)', 1], 'rgb');
    assert.deepEqual(res, ['(1 + r)', '(-10 + g)', '(2 * b)', 1]);
  });

  it('should detect operator delimiters as a math expression', () => {
    assert.deepEqual(func(['r + 1', 'g - 2', 'b * 3', 1], 'rgb'), [
      'r + 1',
      'g - 2',
      'b * 3',
      1
    ]);
    assert.deepEqual(func(['r / 2', 'g', 'b', 1], 'rgb'), [
      'r / 2',
      'g',
      'b',
      1
    ]);
  });

  it('should keep non-math channel identifiers without calling resolveCalcFromTokens', () => {
    const res = func(['  r  ', '  g  ', '  b  ', 1], 'rgb');
    assert.deepEqual(res, ['r', 'g', 'b', 1]);
  });

  it('should return null for percentage values on hue channels', () => {
    assert.strictEqual(func(['10%', '50%', '50%', 1], 'hsl'), null);
    assert.strictEqual(func(['10%', '50%', '50%', 1], 'hsla'), null);
    assert.strictEqual(func(['10%', '50%', '50%', 1], 'hwb'), null);
    assert.strictEqual(func(['50%', '20%', '10%', 1], 'lch'), null);
    assert.strictEqual(func(['50%', '20%', '10%', 1], 'oklch'), null);
  });
});

describe('has unresolved relative unit or func', () => {
  const func = specRelColor.hasUnresolvedRelativeUnitOrFunc;

  it('should return false for plain numbers, percentages, and resolved units', () => {
    assert.strictEqual(func('0.1234567'), false);
    assert.strictEqual(func('50%'), false);
    assert.strictEqual(func('10px + 20px'), false);
    assert.strictEqual(func('calc(1 + 2)'), false);
  });

  it('should return true for unresolved functions', () => {
    assert.strictEqual(func('var(--foo)'), true);
    assert.strictEqual(func('env(--safe-area-inset-top)'), true);
    assert.strictEqual(func('attr(data-x)'), true);
    assert.strictEqual(func('sign(1em - 10px)'), true);
    assert.strictEqual(func('VAR(--foo)'), true);
  });

  it('should return true for relative length units', () => {
    assert.strictEqual(func('1em'), true);
    assert.strictEqual(func('2rem'), true);
    assert.strictEqual(func('50vw'), true);
    assert.strictEqual(func('10dvh'), true);
    assert.strictEqual(func('25cqi'), true);
    assert.strictEqual(func('100CQMIN'), true);
  });
});

describe('round calc numeric literals', () => {
  const func = specRelColor.roundCalcNumericLiterals;

  it('should return non-calc strings unchanged', () => {
    assert.strictEqual(func('10'), '10');
    assert.strictEqual(func('50%'), '50%');
    assert.strictEqual(func('r'), 'r');
  });

  it('should round decimal literals inside calc() to HEX precision', () => {
    assert.strictEqual(func('calc(0.1234567)'), 'calc(0.123457)');
    assert.strictEqual(func('calc(.1234567 + 1)'), 'calc(0.123457 + 1)');
    assert.strictEqual(func('  calc(1 - 0.1234567)  '), 'calc(1 - 0.123457)');
  });

  it('should handle scientific notation inside calc()', () => {
    assert.strictEqual(func('calc(1.5e-4)'), 'calc(0.00015)');
    assert.strictEqual(
      func('calc(1.5e-4 + 0.1234567)'),
      'calc(0.00015 + 0.123457)'
    );
  });

  it('should not round dimension or percentage literals inside calc()', () => {
    assert.strictEqual(func('calc(10px + 0.5px)'), 'calc(10px + 0.5px)');
    assert.strictEqual(func('calc(50% + 12.34567%)'), 'calc(50% + 12.34567%)');
  });

  it('should preserve calc() when unresolved relative units or functions are present', () => {
    assert.strictEqual(
      func('calc(50% + (10% * sign(1em - 10px)))'),
      'calc(50% + (10% * sign(1em - 10px)))'
    );
    assert.strictEqual(
      func('calc(0.1234567 + var(--x))'),
      'calc(0.1234567 + var(--x))'
    );
  });

  it('should round finite decimal and scientific literals in callback', () => {
    assert.strictEqual(func('calc(0.1234567)'), 'calc(0.123457)');
    assert.strictEqual(func('calc(.5 + .1234567)'), 'calc(0.5 + 0.123457)');
    assert.strictEqual(func('calc(1e-7 + 0.1234567)'), 'calc(1e-7 + 0.123457)');
    assert.strictEqual(
      func('calc(1.2345678e+2 - 0.0000004)'),
      'calc(123.457 - 4.00001e-7)'
    );
  });
});

describe('resolve relative color from tokens', () => {
  const func = (tokens: ReturnType<typeof tokenize>, opt?: any) =>
    specRelColor.resolveRelativeColorFromTokens(
      tokens,
      resolveSpecifiedValue,
      opt
    );

  it('should resolve rgb relative color without alpha', () => {
    const tokens = tokenize({ css: 'rgb(from rebeccapurple r g b)' });
    const res = func(tokens);
    assert.strictEqual(res, 'rgb(from rebeccapurple r g b)');
  });

  it('should resolve rgb relative color with alpha', () => {
    const tokens = tokenize({
      css: 'rgb(from rebeccapurple r g b / 0.5)'
    });
    const res = func(tokens);
    assert.strictEqual(res, 'rgb(from rebeccapurple r g b / 0.5)');
  });

  it('should resolve relative color with #rrggbb origin color', () => {
    const tokens = tokenize({ css: 'rgb(from #ff00aa r g b)' });
    const res = func(tokens);
    assert.strictEqual(res, 'rgb(from rgb(255, 0, 170) r g b)');
  });

  it('should resolve relative color with hsl() origin color', () => {
    const tokens = tokenize({
      css: 'rgb(from hsl(120deg 50% 25%) r g b / 0.75)'
    });
    const res = func(tokens);
    assert.strictEqual(res, 'rgb(from rgb(32, 96, 32) r g b / 0.75)');
  });

  it('should resolve nested relative color with from rgb(from ...)', () => {
    const tokens = tokenize({
      css: 'rgb(from rgb(from rebeccapurple r g b) r g b)'
    });
    const res = func(tokens);
    assert.strictEqual(res, 'rgb(from rgb(from rebeccapurple r g b) r g b)');
  });

  it('should round finite numeric channel values', () => {
    const tokens = tokenize({
      css: 'rgb(from rebeccapurple 0.1234567 20 30)'
    });
    const res = func(tokens);
    assert.strictEqual(res, 'rgb(from rebeccapurple 0.123457 20 30)');
  });

  it('should keep non-finite numeric channel values such as Infinity', () => {
    const tokens = tokenize({
      css: 'rgb(from rebeccapurple Infinity 20 30)'
    });
    const res = func(tokens);
    assert.strictEqual(res, 'rgb(from rebeccapurple Infinity 20 30)');
  });

  it('should resolve non-numeric string channels via resolveCalcFromTokens', () => {
    const tokens = tokenize({
      css: 'rgb(from rebeccapurple calc(10 + 20) g b)'
    });
    const res = func(tokens);
    assert.strictEqual(res, 'rgb(from rebeccapurple calc(30) g b)');
  });

  it('should resolve color() relative color with colorSpace and without alpha', () => {
    const tokens = tokenize({
      css: 'color(from color(srgb 1 0 0) srgb r g b)'
    });
    const res = func(tokens);
    assert.strictEqual(res, 'color(from color(srgb 1 0 0) srgb r g b)');
  });

  it('should resolve color() relative color with colorSpace and alpha', () => {
    const tokens = tokenize({
      css: 'color(from color(srgb 1 0 0) srgb r g b / 0.8)'
    });
    const res = func(tokens);
    assert.strictEqual(res, 'color(from color(srgb 1 0 0) srgb r g b / 0.8)');
  });

  it('should pass options with format VAL_SPEC to resolver', () => {
    const tokens = tokenize({
      css: 'rgb(from light-dark(green, red) r g b)'
    });
    const res = func(tokens, { colorScheme: 'dark' });
    assert.strictEqual(res, 'rgb(from light-dark(green, red) r g b)');
  });

  it('should resolve channel modification such as (r + 1)', () => {
    const tokens = tokenize({
      css: 'rgb(from rebeccapurple (r + 1) g b)'
    });
    const res = func(tokens);
    assert.strictEqual(res, 'rgb(from rebeccapurple (1 + r) g b)');
  });

  it('should resolve multiple modified channels and alpha channel', () => {
    const tokens = tokenize({
      css: 'rgb(from rebeccapurple (r + 1) (g - 10) (b * 2) / (alpha - 0.2))'
    });
    const res = func(tokens);
    assert.strictEqual(
      res,
      'rgb(from rebeccapurple (1 + r) (-10 + g) (2 * b) / (-0.2 + alpha))'
    );
  });

  it('should return null when parseTokens returns null', () => {
    const tokens = tokenize({ css: 'rgb(from rebeccapurple r g)' });
    const res = func(tokens);
    assert.strictEqual(res, null);
  });

  it('should return null when resolver returns an empty string', () => {
    const tokens = tokenize({ css: 'rgb(from unknowncolor r g b)' });
    const res = func(tokens);
    assert.strictEqual(res, null);
  });

  it('should return null when resolveRelativeChannels returns null', () => {
    const tokens = tokenize({ css: 'rgb(from rebeccapurple h s l)' });
    const res = func(tokens);
    assert.strictEqual(res, null);

    const calcTokens = tokenize({
      css: 'rgb(from rebeccapurple calc(invalid + 1) g b)'
    });
    assert.strictEqual(func(calcTokens), null);
  });

  it('should normalize hsla(from ...) to hsl(from ...)', () => {
    const tokens = tokenize({
      css: 'hsla(from rebeccapurple h s l / 0.5)'
    });
    const res = func(tokens);
    assert.strictEqual(res, 'hsl(from rebeccapurple h s l / 0.5)');
  });

  it('should normalize rgba(from ...) to rgb(from ...)', () => {
    const tokens = tokenize({
      css: 'rgba(from rebeccapurple r g b / 0.5)'
    });
    const res = func(tokens);
    assert.strictEqual(res, 'rgb(from rebeccapurple r g b / 0.5)');
  });

  it('should normalize uppercase HSLA( and RGBA( prefixes', () => {
    const hslaTokens = tokenize({
      css: 'HSLA(from rebeccapurple h s l)'
    });
    assert.strictEqual(func(hslaTokens), 'hsl(from rebeccapurple h s l)');

    const rgbaTokens = tokenize({
      css: 'RGBA(from rebeccapurple r g b)'
    });
    assert.strictEqual(func(rgbaTokens), 'rgb(from rebeccapurple r g b)');
  });
});

describe('resolve relative color', () => {
  const func = (value: string, opt?: any) =>
    specRelColor.resolveRelativeColor(value, resolveSpecifiedValue, opt);

  it('should throw when value is not a string', () => {
    assert.throws(() => func(null as any), TypeError);
    assert.throws(() => func(undefined as any), TypeError);
  });

  it('should return original value when checkTokens returns false', () => {
    assert.strictEqual(func('rebeccapurple'), 'rebeccapurple');
    assert.strictEqual(func('rgb(123 456 789)'), 'rgb(123 456 789)');
    assert.strictEqual(func('var(--foo)'), 'var(--foo)');
    assert.strictEqual(
      func('rgb(from var(--foo) r g b)'),
      'rgb(from var(--foo) r g b)'
    );
  });

  it('should trim whitespace and resolve relative color', () => {
    const res = func('  rgb(from rebeccapurple r g b)  ');
    assert.strictEqual(res, 'rgb(from rebeccapurple r g b)');
  });

  it('should resolve rgb relative color with and without alpha', () => {
    assert.strictEqual(
      func('rgb(from rebeccapurple r g b)'),
      'rgb(from rebeccapurple r g b)'
    );
    assert.strictEqual(
      func('rgb(from rebeccapurple r g b / 0.5)'),
      'rgb(from rebeccapurple r g b / 0.5)'
    );
  });

  it('should resolve color() relative color with colorSpace and alpha', () => {
    assert.strictEqual(
      func('color(from color(srgb 1 0 0) srgb r g b)'),
      'color(from color(srgb 1 0 0) srgb r g b)'
    );
    assert.strictEqual(
      func('color(from color(srgb 1 0 0) srgb r g b / 0.8)'),
      'color(from color(srgb 1 0 0) srgb r g b / 0.8)'
    );
  });

  it('should resolve channel modifications', () => {
    assert.strictEqual(
      func('rgb(from rebeccapurple (r + 1) (g - 10) (b * 2) / (alpha - 0.2))'),
      'rgb(from rebeccapurple (1 + r) (-10 + g) (2 * b) / (-0.2 + alpha))'
    );
  });

  it('should resolve alpha channel percentage', () => {
    assert.strictEqual(
      func('color(from color(xyz 7 -20.5 100) xyz x y z / 20%)'),
      'color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z / 20%)'
    );
  });

  it('should pass options such as colorScheme to resolver', () => {
    assert.strictEqual(
      func('rgb(from light-dark(green, red) r g b)', { colorScheme: 'dark' }),
      'rgb(from light-dark(green, red) r g b)'
    );
  });

  it('should return empty string when resolution fails', () => {
    assert.strictEqual(func('rgb(from unknowncolor r g b)'), '');
    assert.strictEqual(func('rgb(from rebeccapurple r g)'), '');
  });

  it('should use lruCache on repeated calls', () => {
    const css = 'rgb(from rebeccapurple r g b)';
    const first = func(css);
    assert.strictEqual(first, 'rgb(from rebeccapurple r g b)');

    const second = func(css);
    assert.strictEqual(second, 'rgb(from rebeccapurple r g b)');
  });
});
