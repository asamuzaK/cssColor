/**
 * serialize.test
 */

/* api */
import { afterEach, assert, beforeEach, describe, it } from 'vitest';

/* test */
/* test */
import { SyntaxFlag } from '@csstools/css-color-parser';
import { tokenize } from '@csstools/css-tokenizer';
import { lruCache } from '../src/utils/cache';
import { NONE, VAL_COMP, VAL_MIX, VAL_SPEC } from '../src/utils/constant';
import * as serialize from '../src/utils/serialize';

beforeEach(() => {
  lruCache.clear();
});

afterEach(() => {
  lruCache.clear();
});

const parseColor = (css: string) =>
  serialize.parseColorFromTokens(tokenize({ css }))!;

describe('round RGB channel', () => {
  const func = serialize.roundRgbChannel;

  it('should round values within [0, 255] to integers', () => {
    assert.strictEqual(func(0), 0);
    assert.strictEqual(func(255), 255);
    assert.strictEqual(func(127.4), 127);
    assert.strictEqual(func(127.6), 128);
  });

  it('should clamp out-of-range values to [0, 255]', () => {
    assert.strictEqual(func(-10), 0);
    assert.strictEqual(func(-0.5), 0);
    assert.strictEqual(func(255.4), 255);
    assert.strictEqual(func(300), 255);
  });

  it('should handle non-finite inputs consistently', () => {
    assert.strictEqual(func(Number.POSITIVE_INFINITY), 255);
    assert.strictEqual(func(Number.NEGATIVE_INFINITY), 0);
    assert.isNaN(func(Number.NaN));
  });
});

describe('compute HSL unit RGB', () => {
  const func = serialize.computeHslUnitRgb;

  it('should compute primary hues in [0, 1] scale when isRelativeColor is false', () => {
    assert.deepEqual(func(0, 100, 50, false), [1, 0, 0]);
    assert.deepEqual(func(120, 100, 50, false), [0, 1, 0]);
    assert.deepEqual(func(240, 100, 50, false), [0, 0, 1]);
  });

  it('should clamp saturation and lightness to [0, 100] when isRelativeColor is false', () => {
    assert.deepEqual(func(0, 150, 120, false), [1, 1, 1]);
    assert.deepEqual(func(0, -50, -20, false), [0, 0, 0]);
  });

  it('should keep unrounded and out-of-gamut channels when isRelativeColor is true', () => {
    const [r, g, b] = func(120, 150, 50, true);
    assert.closeTo(r, -0.25, 1e-12);
    assert.closeTo(g, 1.25, 1e-12);
    assert.closeTo(b, -0.25, 1e-12);

    const [nr, ng, nb] = func(0, -150, -20, true);
    assert.closeTo(nr, 0.1, 1e-12);
    assert.closeTo(ng, -0.5, 1e-12);
    assert.closeTo(nb, -0.5, 1e-12);
  });

  it('should handle achromatic lightness extremes', () => {
    assert.deepEqual(func(180, 100, 0, false), [0, 0, 0]);
    assert.deepEqual(func(180, 100, 100, false), [1, 1, 1]);
  });

  it('should resolve NaN hue (c1) to 0 in computeHslUnitRgb', () => {
    assert.deepEqual(func(Number.NaN, 100, 50, false), [1, 0, 0]);
    assert.deepEqual(func(Number.NaN, 100, 50, true), [1, 0, 0]);
  });

  it('should resolve NaN saturation (c2) and lightness (c3) to 0 when unclamped is false', () => {
    assert.deepEqual(func(0, Number.NaN, 50, false), [0.5, 0.5, 0.5]);
    assert.deepEqual(func(0, 100, Number.NaN, false), [0, 0, 0]);
    assert.deepEqual(func(0, Number.NaN, Number.NaN, false), [0, 0, 0]);
  });

  it('should use unclamped channels when isColorMix is true', () => {
    const [r, g, b] = func(120, 150, 50, false, true);
    assert.closeTo(r, -0.25, 1e-12);
    assert.closeTo(g, 1.25, 1e-12);
    assert.closeTo(b, -0.25, 1e-12);
  });

  it('should keep NaN in c2/c3 when unclamped is true (relative color or color-mix)', () => {
    const [rRel, gRel, bRel] = func(0, Number.NaN, 50, true, false);
    assert.isNaN(rRel);
    assert.isNaN(gRel);
    assert.isNaN(bRel);

    const [rMix, gMix, bMix] = func(0, 100, Number.NaN, false, true);
    assert.isNaN(rMix);
    assert.isNaN(gMix);
    assert.isNaN(bMix);
  });
});

describe('has missing component', () => {
  const func = serialize.hasMissingComponent;

  it('should return false when alpha and all channels are finite', () => {
    const parsed = parseColor('rgb(255 0 0 / 0.5)');
    assert.isFalse(func(parsed));
  });

  it('should return true when alpha is NaN', () => {
    const parsed = parseColor('rgb(255 0 0)');
    parsed.alpha = Number.NaN;
    assert.isTrue(func(parsed));
  });

  it('should return true when any channel is NaN', () => {
    const parsedC1 = parseColor('hsl(120 100% 50%)');
    parsedC1.channels = [Number.NaN, 100, 50];
    assert.isTrue(func(parsedC1));

    const parsedC2 = parseColor('hsl(120 100% 50%)');
    parsedC2.channels = [120, Number.NaN, 50];
    assert.isTrue(func(parsedC2));

    const parsedC3 = parseColor('hwb(120 20% 30%)');
    parsedC3.channels = [120, 20, Number.NaN];
    assert.isTrue(func(parsedC3));
  });
});

describe('parse color from tokens', () => {
  const func = serialize.parseColorFromTokens;
  const parseCss = (css: string, opt?: Parameters<typeof func>[1]) =>
    func(tokenize({ css }), opt);

  it('should return null for empty or non-array tokens', () => {
    assert.isNull(func([]));
    assert.isNull(func(null as any));
  });

  it('should parse valid color tokens into color data', () => {
    const res = parseCss('rgb(255, 0, 0)');
    assert.isNotNull(res);
    assert.strictEqual(res?.colorNotation, 'rgb');

    const upperRes = parseCss('RGB(255, 0, 0)');
    assert.isNotNull(upperRes);
    assert.strictEqual(upperRes?.colorNotation, 'rgb');

    const alphaRes = parseCss('rgba(255, 0, 0, 12.3456789%)');
    assert.isNotNull(alphaRes);
    assert.strictEqual(alphaRes?.colorNotation, 'rgb');
    assert.strictEqual(alphaRes?.alpha, 0.123456789);
  });

  it('should parse color tokens preceded by comment tokens', () => {
    const res = parseCss('/* comment */ rgb(255 0 0 / 0.5)');
    assert.isNotNull(res);
    assert.strictEqual(res?.colorNotation, 'rgb');
    assert.strictEqual(res?.alpha, 0.5);
  });

  it('should parse color tokens including comment tokens', () => {
    const res = parseCss('rgb(255 0 /* comment */ 0 / 0.5)');
    assert.isNotNull(res);
    assert.strictEqual(res?.colorNotation, 'rgb');
    assert.strictEqual(res?.alpha, 0.5);
  });

  it('should parse color functions with none and color() notation', () => {
    const oklabRes = parseCss('oklab(0.5 none 0.1)');
    assert.isNotNull(oklabRes);
    assert.strictEqual(oklabRes?.colorNotation, 'oklab');
    assert.deepEqual(oklabRes?.channels, [0.5, NaN, 0.1]);
    assert.strictEqual(
      oklabRes?.syntaxFlags?.has(SyntaxFlag.HasNoneKeywords),
      true
    );

    const colorRes = parseCss('color(srgb 0.5 0.1 0.1 / 0.3)');
    assert.isNotNull(colorRes);
    assert.strictEqual(colorRes?.colorNotation, 'srgb');
    assert.deepEqual(colorRes?.channels, [0.5, 0.1, 0.1]);
    assert.strictEqual(colorRes?.alpha, 0.3);
  });

  it('should return null for empty, invalid, or unparseable token streams', () => {
    assert.isNull(parseCss(''));
    assert.isNull(parseCss('   '));
    assert.isNull(parseCss('invalid-color-value'));
    assert.isNull(parseCss(')'));
  });

  it('should return null for VAL_SPEC when non-legacy function contains non-finite calc()', () => {
    assert.isNull(parseCss('oklch(0.5 0.1 calc(NaN))', { format: VAL_SPEC }));
    assert.isNull(
      parseCss('oklch(0.5 0.1 calc(infinity))', { format: VAL_SPEC })
    );
    assert.isNull(
      parseCss('color(srgb calc(-Infinity) 0 0)', { format: VAL_SPEC })
    );
    assert.isNull(parseCss('oklch(0.5 0.1 calc(0 / 0))', { format: VAL_SPEC }));
  });

  it('should not abort for VAL_SPEC on legacy functions', () => {
    const res = parseCss('rgba(0, 0, 0, calc(NaN))', { format: VAL_SPEC });
    assert.isNotNull(res);
    assert.strictEqual(res?.colorNotation, 'rgb');
    assert.deepEqual(res?.channels, [0, 0, 0]);
    assert.strictEqual(res?.alpha, 0);
  });

  it('should not abort when format is not VAL_SPEC', () => {
    const res = parseCss('oklch(0.5 0.1 calc(NaN))');
    assert.isNotNull(res);
    assert.strictEqual(res?.colorNotation, 'oklch');
    assert.deepEqual(res?.channels, [0.5, 0.1, 0]);
    assert.strictEqual(res?.alpha, 1);
  });

  it('should parse color-mix() in hsl/hwb channels including none hue', () => {
    assert.deepEqual(
      parseCss('color-mix(in hwb, oklch(1 0.399 336.3) 100%, rgb(0, 0, 0) 0%)'),
      {
        alpha: 1,
        channels: [310.05096385, 35.85635794, -59.33058933],
        colorNotation: 'hwb',
        syntaxFlags: new Set(['color-mix'])
      }
    );
    assert.deepEqual(
      parseCss('color-mix(in hsl, hwb(none none none), hsl(none 0.2 0.4))'),
      {
        alpha: 1,
        channels: [Number.NaN, 0.2, 0.4],
        colorNotation: 'hsl',
        syntaxFlags: new Set(['color-mix'])
      }
    );
  });

  it('should return null for VAL_SPEC when non-legacy function has calc() with NaN, Infinity, or zero division', () => {
    assert.isNull(parseCss('oklch(0.5 0.1 calc(NaN))', { format: VAL_SPEC }));
    assert.isNull(
      parseCss('oklch(0.5 0.1 calc(infinity))', { format: VAL_SPEC })
    );
    assert.isNull(
      parseCss('oklch(0.5 0.1 calc(-infinity))', { format: VAL_SPEC })
    );
    assert.isNull(
      parseCss('color(srgb calc(-Infinity) 0 0)', { format: VAL_SPEC })
    );
    assert.isNull(parseCss('oklch(0.5 0.1 calc(0 / 0))', { format: VAL_SPEC }));
    assert.isNull(parseCss('oklch(0.5 0.1 calc(1 / 0))', { format: VAL_SPEC }));
  });

  it('should not abort for VAL_SPEC on legacy functions with calc(NaN)', () => {
    const res = parseCss('rgba(0, 0, 0, calc(NaN))', { format: VAL_SPEC });
    assert.isNotNull(res);
    assert.strictEqual(res?.colorNotation, 'rgb');
    assert.deepEqual(res?.channels, [0, 0, 0]);
    assert.strictEqual(res?.alpha, 0);
  });

  it('should not abort for VAL_SPEC when non-legacy function has finite calc() or non-calc nested function', () => {
    const finiteRes = parseCss('oklch(0.5 0.1 calc(0.2 + 0.1))', {
      format: VAL_SPEC
    });
    assert.isNotNull(finiteRes);
    assert.strictEqual(finiteRes?.colorNotation, 'oklch');
    assert.strictEqual(finiteRes?.channels[0], 0.5);
    assert.strictEqual(finiteRes?.channels[1], 0.1);
    assert.closeTo(finiteRes?.channels[2] as number, 0.3, 1e-12);
    assert.strictEqual(finiteRes?.alpha, 1);

    // Non-calc nested function with division by zero is not rejected by this guard.
    const nestedFuncRes = parseCss('oklch(0.5 0.1 foo(1 / 0))', {
      format: VAL_SPEC
    });
    assert.isNull(nestedFuncRes);
  });

  it('should not abort when format is not VAL_SPEC', () => {
    const res = parseCss('oklch(0.5 0.1 calc(NaN))');
    assert.isNotNull(res);
    assert.strictEqual(res?.colorNotation, 'oklch');
    assert.deepEqual(res?.channels, [0.5, 0.1, 0]);
    assert.strictEqual(res?.alpha, 1);
  });
});

describe('serialize alpha', () => {
  const func = serialize.serializeAlpha;

  it('should return NaN', () => {
    assert.deepEqual(func(), Number.NaN);
    assert.deepEqual(func(null), Number.NaN);
    assert.deepEqual(func([]), Number.NaN);
    assert.deepEqual(func({}), Number.NaN);
    assert.deepEqual(func('foo'), Number.NaN);
    assert.deepEqual(func(Number.NaN), Number.NaN);
  });

  it('should clamp alpha value between 0 and 1', () => {
    assert.strictEqual(func(-0.5), 0);
    assert.strictEqual(func(1.5), 1);
    assert.strictEqual(func(0), 0);
    assert.strictEqual(func(1), 1);
  });

  it('should round alpha value to HEX precision', () => {
    assert.strictEqual(func(0.5), 0.5);
    assert.strictEqual(func(0.1234567), 0.123457);
  });
});

describe('serialize HSL', () => {
  const func = serialize.serializeHsl;

  it('should serialize HSL color data to rgb channels', () => {
    const parsedRed = parseColor('hsl(0 100% 50%)');
    assert.deepEqual(func(parsedRed), ['rgb', 255, 0, 0, 1]);
    const parsedGreen = parseColor('hsl(120 100% 50% / 0.5)');
    assert.deepEqual(func(parsedGreen), ['rgb', 0, 255, 0, 0.5]);
    const parsedBlue = parseColor('hsl(240 100% 50%)');
    assert.deepEqual(func(parsedBlue), ['rgb', 0, 0, 255, 1]);
  });

  it('should serialize HSL color data to srgb channels', () => {
    const parsedRed = parseColor('color-mix(in hsl, hsl(0 100% 50%))');
    assert.deepEqual(func(parsedRed), ['srgb', 1, 0, 0, 1]);
    const parsedGreen = parseColor(
      'color-mix(in hsl, hsl(120 100% 50% / 0.5))'
    );
    assert.deepEqual(func(parsedGreen), ['srgb', 0, 1, 0, 0.5]);
    const parsedBlue = parseColor('color-mix(in hsl, hsl(240 100% 50%))');
    assert.deepEqual(func(parsedBlue), ['srgb', 0, 0, 1, 1]);
  });

  it('should clamp out-of-range saturation and lightness values', () => {
    const parsed = parseColor('hsl(0 150% 120%)');
    assert.deepEqual(func(parsed), ['rgb', 255, 255, 255, 1]);
  });

  it('should preserve none keywords when HasNoneKeywords flag is set', () => {
    const parsed = parseColor('hsl(none 100% 50% / none)');
    assert.deepEqual(func(parsed), ['hsl', NONE, '100%', '50%', NONE]);
  });

  it('should preserve channels and none keywords when format is VAL_MIX', () => {
    const parsed = parseColor('hsl(120 100% 50%)');
    assert.deepEqual(func(parsed, { format: VAL_MIX }), [
      'hsl',
      120,
      '100%',
      '50%',
      1
    ]);

    const parsedNone = parseColor('hsl(120 none 50%)');
    assert.deepEqual(func(parsedNone, { format: VAL_MIX }), [
      'hsl',
      120,
      NONE,
      '50%',
      1
    ]);
  });

  it('should handle none preservation and rounding in serializeHsl when preserveNone is true', () => {
    const parsedNoneC3 = parseColor('hsl(120 100% none)');
    assert.deepEqual(func(parsedNoneC3), ['hsl', 120, '100%', NONE, 1]);
    const parsedNoneC3Mix = parseColor('hsl(120 100% none)');
    assert.deepEqual(func(parsedNoneC3Mix, { format: VAL_MIX }), [
      'hsl',
      120,
      '100%',
      NONE,
      1
    ]);
    const parsedRoundedC3 = parseColor('hsl(none 100% 33.33333%)');
    assert.deepEqual(func(parsedRoundedC3), [
      'hsl',
      NONE,
      '100%',
      '33.3333%',
      1
    ]);
    const parsedRoundedC3Mix = parseColor('hsl(120 100% 33.33333%)');
    assert.deepEqual(func(parsedRoundedC3Mix, { format: VAL_MIX }), [
      'hsl',
      120,
      '100%',
      '33.3333%',
      1
    ]);
  });

  it('should not clamp out-of-gamut channels when RelativeColorSyntax is set', () => {
    const parsedOutOfGamut = parseColor('hsl(120 150% 50%)');
    parsedOutOfGamut.syntaxFlags.add(SyntaxFlag.RelativeColorSyntax);
    const res = func(parsedOutOfGamut);
    assert.deepEqual(res, ['srgb', -0.25, 1.25, -0.25, 1]);

    const parsedNegative = parseColor('hsl(0 -150% -20%)');
    parsedNegative.syntaxFlags.add(SyntaxFlag.RelativeColorSyntax);
    const negRes = func(parsedNegative);
    assert.deepEqual(negRes, ['srgb', -0.2, -0.2, -0.2, 1]);
  });

  it('should clamp channels to [0, 1] in srgb when RelativeAlphaSyntax is set', () => {
    const parsedOutOfGamut = parseColor('hsl(120 150% 50% / 0.5)');
    parsedOutOfGamut.syntaxFlags.add(SyntaxFlag.RelativeAlphaSyntax);
    assert.deepEqual(func(parsedOutOfGamut), ['srgb', 0, 1, 0, 0.5]);

    const parsedNegative = parseColor('hsl(0 -150% -20%)');
    parsedNegative.syntaxFlags.add(SyntaxFlag.RelativeAlphaSyntax);
    assert.deepEqual(func(parsedNegative), ['srgb', 0, 0, 0, 1]);
  });

  it('should return unrounded rgb channels when caller is serializeHwb', () => {
    const parsed = parseColor('hsl(40 50% 50% / 0.5)');
    const res = func(parsed, { caller: 'serializeHwb' });
    assert.strictEqual(res[0], 'rgb');
    assert.strictEqual(res[4], 0.5);
    assert.isTrue(res.slice(1, 4).some((v: number) => !Number.isInteger(v)));
  });
});

describe('serialize HWB', () => {
  const func = serialize.serializeHwb;

  it('should serialize HWB color data to rgb channels', () => {
    const parsedRed = parseColor('hwb(0 0% 0%)');
    assert.deepEqual(func(parsedRed), ['rgb', 255, 0, 0, 1]);
    const parsedGreen = parseColor('hwb(120 0% 0% / 0.5)');
    assert.deepEqual(func(parsedGreen), ['rgb', 0, 255, 0, 0.5]);
    const parsedTinted = parseColor('hwb(240 20% 20%)');
    assert.deepEqual(func(parsedTinted), ['rgb', 51, 51, 204, 1]);
  });

  it('should serialize HWB color data to srgb channels', () => {
    const parsedRed = parseColor('color-mix(in hwb, hwb(0 0% 0%))');
    assert.deepEqual(func(parsedRed), ['srgb', 1, 0, 0, 1]);
    const parsedGreen = parseColor('color-mix(in hwb, hwb(120 0% 0% / 0.5))');
    assert.deepEqual(func(parsedGreen), ['srgb', 0, 1, 0, 0.5]);
    const parsedTinted = parseColor('color-mix(in hwb, hwb(240 20% 20%))');
    assert.deepEqual(func(parsedTinted), ['srgb', 0.2, 0.2, 0.8, 1]);
  });

  it('should handle achromatic colors when whiteness + blackness >= 100%', () => {
    const parsedGray = parseColor('hwb(120 60% 60%)');
    assert.deepEqual(func(parsedGray), ['rgb', 128, 128, 128, 1]);
    const parsedGrayMix = parseColor('color-mix(in hwb, hwb(120 60% 60%))');
    assert.deepEqual(func(parsedGrayMix), ['srgb', 0.5, 0.5, 0.5, 1]);
    const parsedWhite = parseColor('hwb(0 100% 0%)');
    assert.deepEqual(func(parsedWhite), ['rgb', 255, 255, 255, 1]);
    const parsedBlack = parseColor('hwb(0 0% 100%)');
    assert.deepEqual(func(parsedBlack), ['rgb', 0, 0, 0, 1]);
  });

  it('should preserve none keywords when HasNoneKeywords flag is set', () => {
    const parsed = parseColor('hwb(none 20% 30% / none)');
    assert.deepEqual(func(parsed), ['hwb', NONE, '20%', '30%', NONE]);
  });

  it('should preserve channels and none keywords when format is VAL_MIX', () => {
    const parsed = parseColor('hwb(120 20% 30%)');
    assert.deepEqual(func(parsed, { format: VAL_MIX }), [
      'hwb',
      120,
      '20%',
      '30%',
      1
    ]);
    const parsedNone = parseColor('hwb(120 none 30%)');
    assert.deepEqual(func(parsedNone, { format: VAL_MIX }), [
      'hwb',
      120,
      NONE,
      '30%',
      1
    ]);
  });

  it('should handle none preservation and rounding in serializeHwb when preserveNone is true', () => {
    const parsedNoneC3 = parseColor('hwb(120 20% none)');
    assert.deepEqual(func(parsedNoneC3), ['hwb', 120, '20%', NONE, 1]);
    const parsedNoneC3Mix = parseColor('hwb(120 20% none)');
    assert.deepEqual(func(parsedNoneC3Mix, { format: VAL_MIX }), [
      'hwb',
      120,
      '20%',
      NONE,
      1
    ]);
    const parsedRoundedC3 = parseColor('hwb(none 20% 33.33333%)');
    assert.deepEqual(func(parsedRoundedC3), [
      'hwb',
      NONE,
      '20%',
      '33.3333%',
      1
    ]);
    const parsedRoundedC3Mix = parseColor('hwb(120 20% 33.33333%)');
    assert.deepEqual(func(parsedRoundedC3Mix, { format: VAL_MIX }), [
      'hwb',
      120,
      '20%',
      '33.3333%',
      1
    ]);
  });

  it('should not clamp out-of-gamut channels when RelativeColorSyntax is set', () => {
    const parsed = parseColor('hwb(120 20% 30%)');
    parsed.syntaxFlags.add(SyntaxFlag.RelativeColorSyntax);
    assert.deepEqual(func(parsed), ['srgb', 0.2, 0.7, 0.2, 1]);

    const parsedNegativeWh = parseColor('hwb(120 -20% -30%)');
    parsedNegativeWh.syntaxFlags.add(SyntaxFlag.RelativeColorSyntax);
    const negRes = func(parsedNegativeWh);
    assert.deepEqual(negRes, ['srgb', -0.2, 1.3, -0.2, 1]);

    const parsedOverGamut = parseColor('hwb(120 120% -120%)');
    parsedOverGamut.syntaxFlags.add(SyntaxFlag.RelativeColorSyntax);
    const overRes = func(parsedOverGamut);
    assert.deepEqual(overRes, ['srgb', 1.2, 2.2, 1.2, 1]);
    assert.isAbove(overRes[1], 1);
    assert.strictEqual(overRes[4], 1);
  });

  it('should clamp channels to [0, 1] in srgb when RelativeAlphaSyntax is set in serializeHwb', () => {
    const parsedGreen = parseColor('hwb(120 0% 0% / 0.5)');
    parsedGreen.syntaxFlags.add(SyntaxFlag.RelativeAlphaSyntax);
    assert.deepEqual(func(parsedGreen), ['srgb', 0, 1, 0, 0.5]);

    const parsedTinted = parseColor('hwb(120 20% 30% / 0.25)');
    parsedTinted.syntaxFlags.add(SyntaxFlag.RelativeAlphaSyntax);
    assert.deepEqual(func(parsedTinted), ['srgb', 0.2, 0.7, 0.2, 0.25]);
  });

  it('should preserve NaN hue (c1) as none in serializeHwb', () => {
    const parsed = parseColor('hwb(0 0% 0%)');
    parsed.channels = [Number.NaN, 0, 0];
    assert.deepEqual(func(parsed), ['hwb', NONE, '0%', '0%', 1]);
  });

  it('should preserve NaN whiteness (c2) as none in serializeHwb', () => {
    const parsed = parseColor('hwb(120 0% 0%)');
    parsed.channels = [120, Number.NaN, 0];
    assert.deepEqual(func(parsed), ['hwb', 120, NONE, '0%', 1]);
  });

  it('should preserve NaN blackness (c3) as none in serializeHwb', () => {
    const parsed = parseColor('hwb(120 0% 0%)');
    parsed.channels = [120, 0, Number.NaN];
    assert.deepEqual(func(parsed), ['hwb', 120, '0%', NONE, 1]);
  });

  it('should preserve all NaN channels in serializeHwb', () => {
    const parsed = parseColor('hwb(0 0% 0%)');
    parsed.channels = [Number.NaN, Number.NaN, Number.NaN];
    assert.deepEqual(func(parsed), ['hwb', NONE, NONE, NONE, 1]);
  });

  it('should serialize achromatic wh + bk >= 1 as srgb for color-mix and relative color', () => {
    const parseColorMix = parseColor('hwb(120 60% 60%)');
    parseColorMix.syntaxFlags.add(SyntaxFlag.ColorMix);
    assert.deepEqual(func(parseColorMix), ['srgb', 0.5, 0.5, 0.5, 1]);

    const parsedRelative = parseColor('hwb(180 100% 25%)');
    parsedRelative.syntaxFlags.add(SyntaxFlag.RelativeColorSyntax);
    assert.deepEqual(func(parsedRelative), ['srgb', 0.8, 0.8, 0.8, 1]);

    const parsedRounded = parseColor('hwb(0 100% 200%)');
    parsedRounded.syntaxFlags.add(SyntaxFlag.ColorMixVariadic);
    assert.deepEqual(func(parsedRounded), [
      'srgb',
      0.333333,
      0.333333,
      0.333333,
      1
    ]);
  });
});

describe('serialize color from tokens', () => {
  const func = serialize.serializeColorFromTokens;
  const serializeCss = (css: string, opt?: Parameters<typeof func>[1]) =>
    func(tokenize({ css }), opt);

  it('should return null for empty, non-array, or invalid tokens', () => {
    assert.isNull(func([]));
    assert.isNull(func(null as any));
    assert.isNull(serializeCss(''));
    assert.isNull(serializeCss('invalid_color'));
  });

  it('should serialize rgb channels with default options and respect overrides', () => {
    assert.deepEqual(serializeCss('rgb(255, 0, 0)'), ['rgb', 255, 0, 0, 1]);
    assert.deepEqual(serializeCss('rgb(255, 0, 0)', { colorSpace: 'srgb' }), [
      'srgb',
      1,
      0,
      0,
      1
    ]);
    assert.deepEqual(serializeCss('rgb(255 0 0)', { format: VAL_MIX }), [
      'srgb',
      1,
      0,
      0,
      1
    ]);
    assert.deepEqual(serializeCss('rgb(none 0 128)'), [
      'srgb',
      NONE,
      0,
      0.501961,
      1
    ]);
    assert.deepEqual(serializeCss('rgb(from rebeccapurple r g b)'), [
      'srgb',
      0.4,
      0.2,
      0.6,
      1
    ]);
  });

  it('should delegate hsl and hwb tokens to serializeHsl and serializeHwb', () => {
    assert.deepEqual(serializeCss('hsl(0 100% 50%)'), ['rgb', 255, 0, 0, 1]);
    assert.deepEqual(serializeCss('hsl(0 100% 50%)', { format: VAL_MIX }), [
      'hsl',
      0,
      '100%',
      '50%',
      1
    ]);
    assert.deepEqual(serializeCss('hwb(120 0% 0%)'), ['rgb', 0, 255, 0, 1]);
    assert.deepEqual(serializeCss('hwb(120 0% 0%)', { format: VAL_MIX }), [
      'hwb',
      120,
      '0%',
      '0%',
      1
    ]);
  });

  it('should serialize other color spaces with rounding and none preservation', () => {
    assert.deepEqual(serializeCss('color(display-p3 1 0 0 / 0.5)'), [
      'display-p3',
      1,
      0,
      0,
      0.5
    ]);
    assert.deepEqual(serializeCss('oklch(0.6 0.15 180)'), [
      'oklch',
      0.6,
      0.15,
      180,
      1
    ]);
    assert.deepEqual(serializeCss('oklch(none 0.1234567 180)'), [
      'oklch',
      NONE,
      0.123457,
      180,
      1
    ]);
    assert.deepEqual(
      serializeCss(
        'color-mix(in hsl, color(display-p3 0 1 0) 100%, rgb(0, 0, 0) 0%)'
      ),
      ['srgb', -0.511605, 1.01827, -0.310675, 1]
    );
  });

  it('should return null for VAL_SPEC when non-legacy calc() is non-finite', () => {
    assert.isNull(
      serializeCss('oklch(0.5 0.1 calc(NaN))', { format: VAL_SPEC })
    );
    assert.isNull(
      serializeCss('oklch(0.5 0.1 calc(0 / 0))', { format: VAL_SPEC })
    );
  });
});

describe('serialize color value', () => {
  const func = serialize.serializeColorValue;

  it('should throw TypeError if value is not a string', () => {
    assert.throws(() => func(123), TypeError);
    assert.throws(() => func(null), TypeError);
  });

  it('should return null for invalid color values', () => {
    assert.isNull(func(''));
    assert.isNull(func('   '));
    assert.isNull(func('invalid_color'));
    assert.isNull(func('notacolorname'));
  });

  it('should handle currentcolor keyword', () => {
    assert.strictEqual(
      func('currentcolor', { format: VAL_SPEC }),
      'currentcolor'
    );
    assert.strictEqual(
      func('currentColor', { format: VAL_SPEC }),
      'currentcolor'
    );
    assert.deepEqual(func('currentcolor'), ['srgb', NONE, NONE, NONE, NONE]);
    assert.deepEqual(func('currentcolor', { currentColor: '' }), [
      'srgb',
      NONE,
      NONE,
      NONE,
      NONE
    ]);
    assert.deepEqual(func('currentcolor', { currentColor: '   ' }), [
      'srgb',
      NONE,
      NONE,
      NONE,
      NONE
    ]);
    assert.deepEqual(func('currentcolor', { currentColor: 'blue' }), [
      'rgb',
      0,
      0,
      255,
      1
    ]);
    assert.deepEqual(func('currentColor', { currentColor: '#00ff00' }), [
      'rgb',
      0,
      255,
      0,
      1
    ]);
  });

  it('should handle named colors and transparent', () => {
    assert.strictEqual(func('red', { format: VAL_SPEC }), 'red');
    assert.strictEqual(func('RED', { format: VAL_SPEC }), 'red');
    assert.strictEqual(
      func('transparent', { format: VAL_SPEC }),
      'transparent'
    );
    assert.deepEqual(func('red'), ['rgb', 255, 0, 0, 1]);
    assert.deepEqual(func('BLUE'), ['rgb', 0, 0, 255, 1]);
    assert.deepEqual(func('transparent'), ['rgb', 0, 0, 0, 0]);
    assert.deepEqual(func('transparent', { format: VAL_COMP }), [
      'rgb',
      0,
      0,
      0,
      0
    ]);
  });

  it('should serialize hex colors correctly', () => {
    assert.deepEqual(func('#f00'), ['rgb', 255, 0, 0, 1]);
    assert.deepEqual(
      func('#f00', {
        colorSpace: 'srgb'
      }),
      ['srgb', 1, 0, 0, 1]
    );
    assert.deepEqual(func('#00ff00'), ['rgb', 0, 255, 0, 1]);
    assert.deepEqual(
      func('#00ff00', {
        colorSpace: 'srgb'
      }),
      ['srgb', 0, 1, 0, 1]
    );
    assert.deepEqual(func('#0000ff80'), ['rgb', 0, 0, 255, 0.5]);
    assert.deepEqual(
      func('#0000ff80', {
        colorSpace: 'srgb'
      }),
      ['srgb', 0, 0, 1, 0.5]
    );
    assert.deepEqual(func('#0000'), ['rgb', 0, 0, 0, 0]);
    assert.deepEqual(
      func('#0000', {
        colorSpace: 'srgb'
      }),
      ['srgb', 0, 0, 0, 0]
    );
  });

  it('should serialize rgb and rgba functions', () => {
    assert.deepEqual(func('rgb(255, 0, 0)'), ['rgb', 255, 0, 0, 1]);
    assert.deepEqual(func('rgba(0, 255, 0, 0.5)'), ['rgb', 0, 255, 0, 0.5]);
    assert.deepEqual(func('rgb(255 0 0 / 50%)'), ['rgb', 255, 0, 0, 0.5]);
  });

  it('should serialize upper cased functions', () => {
    assert.deepEqual(func('RGB(255, 0, 0)'), ['rgb', 255, 0, 0, 1]);
    assert.deepEqual(func('RGBA(0, 255, 0, 0.5)'), ['rgb', 0, 255, 0, 0.5]);
    assert.deepEqual(func('RGB(255 0 0 / 50%)'), ['rgb', 255, 0, 0, 0.5]);
  });

  it('should serialize rgb to srgb with none preservation when preserveNone is true', () => {
    assert.deepEqual(func('rgb(none 0 255)'), ['srgb', NONE, 0, 1, 1]);
    assert.deepEqual(func('rgb(255 0 0)', { format: VAL_MIX }), [
      'srgb',
      1,
      0,
      0,
      1
    ]);
    assert.deepEqual(func('rgb(255 none 0 / none)', { format: VAL_MIX }), [
      'srgb',
      1,
      NONE,
      0,
      NONE
    ]);
  });

  it('should handle none preservation and rounding in rgb when preserveNone is true', () => {
    assert.deepEqual(func('rgb(255 0 none)'), ['srgb', 1, 0, NONE, 1]);
    assert.deepEqual(func('rgb(255 0 none)', { format: VAL_MIX }), [
      'srgb',
      1,
      0,
      NONE,
      1
    ]);
    assert.deepEqual(func('rgb(none 0 128)'), ['srgb', NONE, 0, 0.501961, 1]);
    assert.deepEqual(func('rgb(255 0 128)', { format: VAL_MIX }), [
      'srgb',
      1,
      0,
      0.501961,
      1
    ]);
  });

  it('should serialize rgb to srgb when isRelative is true', () => {
    assert.deepEqual(func('rgb(from rebeccapurple r g b)'), [
      'srgb',
      0.4,
      0.2,
      0.6,
      1
    ]);
  });

  it('should delegate hsl and hwb functions to serializeHsl and serializeHwb', () => {
    assert.deepEqual(func('hsl(0 100% 50%)'), ['rgb', 255, 0, 0, 1]);
    assert.deepEqual(func('hsl(0 100% 50%)', { format: VAL_MIX }), [
      'hsl',
      0,
      '100%',
      '50%',
      1
    ]);
    assert.deepEqual(func('hwb(120 0% 0%)'), ['rgb', 0, 255, 0, 1]);
    assert.deepEqual(func('hwb(120 0% 0%)', { format: VAL_MIX }), [
      'hwb',
      120,
      '0%',
      '0%',
      1
    ]);
  });

  it('should serialize srgb, display-p3, and a98-rgb color spaces', () => {
    assert.deepEqual(func('color(srgb 1 0.5 0)'), ['srgb', 1, 0.5, 0, 1]);
    assert.deepEqual(func('color(display-p3 1 0 0 / 0.5)'), [
      'display-p3',
      1,
      0,
      0,
      0.5
    ]);
    assert.deepEqual(func('color(a98-rgb 0.25 0.5 0.75)'), [
      'a98-rgb',
      0.25,
      0.5,
      0.75,
      1
    ]);
    assert.deepEqual(func('color(srgb none 0.5 0 / none)'), [
      'srgb',
      NONE,
      0.5,
      0,
      NONE
    ]);
  });

  it('should handle none preservation and rounding in srgb, display-p3, and a98-rgb color spaces', () => {
    assert.deepEqual(func('color(srgb 0.1 none 0.3)'), [
      'srgb',
      0.1,
      NONE,
      0.3,
      1
    ]);
    assert.deepEqual(func('color(a98-rgb 0.1 none 0.3)'), [
      'a98-rgb',
      0.1,
      NONE,
      0.3,
      1
    ]);
    assert.deepEqual(func('color(srgb 0.1 0.1234567 0.3)'), [
      'srgb',
      0.1,
      0.123457,
      0.3,
      1
    ]);
    assert.deepEqual(
      func('color(display-p3 0.1 0.1234567 0.3)', { format: VAL_MIX }),
      ['display-p3', 0.1, 0.123457, 0.3, 1]
    );
    assert.deepEqual(func('color(a98-rgb 0.1 0.1234567 0.3)'), [
      'a98-rgb',
      0.1,
      0.123457,
      0.3,
      1
    ]);
  });

  it('should handle none preservation and rounding in srgb, display-p3, and a98-rgb color spaces', () => {
    assert.deepEqual(func('color(srgb 0.1 0.2 none)'), [
      'srgb',
      0.1,
      0.2,
      NONE,
      1
    ]);
    assert.deepEqual(func('color(a98-rgb 0.1 0.2 none)'), [
      'a98-rgb',
      0.1,
      0.2,
      NONE,
      1
    ]);
    assert.deepEqual(func('color(srgb 0.1 0.2 0.1234567)'), [
      'srgb',
      0.1,
      0.2,
      0.123457,
      1
    ]);
    assert.deepEqual(
      func('color(display-p3 0.1 0.2 0.1234567)', { format: VAL_MIX }),
      ['display-p3', 0.1, 0.2, 0.123457, 1]
    );
    assert.deepEqual(func('color(a98-rgb 0.1 0.2 0.1234567)'), [
      'a98-rgb',
      0.1,
      0.2,
      0.123457,
      1
    ]);
  });

  it('should serialize srgb-linear, display-p3-linear, prophoto-rgb, and rec2020 color spaces', () => {
    assert.deepEqual(func('color(srgb-linear 0.1234567 0 1)'), [
      'srgb-linear',
      0.123457,
      0,
      1,
      1
    ]);
    assert.deepEqual(func('color(display-p3-linear 0.5 0.5 0.5)'), [
      'display-p3-linear',
      0.5,
      0.5,
      0.5,
      1
    ]);
    assert.deepEqual(func('color(prophoto-rgb 0.2 0.4 0.6)'), [
      'prophoto-rgb',
      0.2,
      0.4,
      0.6,
      1
    ]);
    assert.deepEqual(func('color(rec2020 0.1 0.2 0.3 / none)'), [
      'rec2020',
      0.1,
      0.2,
      0.3,
      NONE
    ]);
  });

  it('should handle none preservation and rounding in linear and wide-gamut RGB color spaces', () => {
    assert.deepEqual(func('color(srgb-linear none 0.2 0.3)'), [
      'srgb-linear',
      NONE,
      0.2,
      0.3,
      1
    ]);
    assert.deepEqual(func('color(rec2020 none 0.2 0.3)'), [
      'rec2020',
      NONE,
      0.2,
      0.3,
      1
    ]);
    assert.deepEqual(func('color(srgb-linear 0.1234567 0.2 0.3)'), [
      'srgb-linear',
      0.123457,
      0.2,
      0.3,
      1
    ]);
    assert.deepEqual(
      func('color(prophoto-rgb 0.1234567 0.2 0.3)', { format: VAL_MIX }),
      ['prophoto-rgb', 0.123457, 0.2, 0.3, 1]
    );
    assert.deepEqual(func('color(display-p3-linear 0.1234567 0.2 0.3)'), [
      'display-p3-linear',
      0.123457,
      0.2,
      0.3,
      1
    ]);
  });

  it('should handle none preservation and rounding in linear and wide-gamut RGB color spaces', () => {
    assert.deepEqual(func('color(srgb-linear 0.1 none 0.3)'), [
      'srgb-linear',
      0.1,
      NONE,
      0.3,
      1
    ]);
    assert.deepEqual(func('color(rec2020 0.1 none 0.3)'), [
      'rec2020',
      0.1,
      NONE,
      0.3,
      1
    ]);
    assert.deepEqual(func('color(srgb-linear 0.1 0.1234567 0.3)'), [
      'srgb-linear',
      0.1,
      0.123457,
      0.3,
      1
    ]);
    assert.deepEqual(
      func('color(prophoto-rgb 0.1 0.1234567 0.3)', { format: VAL_MIX }),
      ['prophoto-rgb', 0.1, 0.123457, 0.3, 1]
    );
    assert.deepEqual(func('color(display-p3-linear 0.1 0.1234567 0.3)'), [
      'display-p3-linear',
      0.1,
      0.123457,
      0.3,
      1
    ]);
  });

  it('should handle c3 none preservation and rounding in linear and wide-gamut RGB color spaces', () => {
    assert.deepEqual(func('color(srgb-linear 0.1 0.2 none)'), [
      'srgb-linear',
      0.1,
      0.2,
      NONE,
      1
    ]);
    assert.deepEqual(func('color(rec2020 0.1 0.2 none)'), [
      'rec2020',
      0.1,
      0.2,
      NONE,
      1
    ]);
    assert.deepEqual(func('color(srgb-linear 0.1 0.2 0.1234567)'), [
      'srgb-linear',
      0.1,
      0.2,
      0.123457,
      1
    ]);
    assert.deepEqual(
      func('color(prophoto-rgb 0.1 0.2 0.1234567)', { format: VAL_MIX }),
      ['prophoto-rgb', 0.1, 0.2, 0.123457, 1]
    );
    assert.deepEqual(func('color(display-p3-linear 0.1 0.2 0.1234567)'), [
      'display-p3-linear',
      0.1,
      0.2,
      0.123457,
      1
    ]);
  });

  it('should serialize lab, lch, oklab, oklch, and xyz color spaces (default branch)', () => {
    assert.deepEqual(func('lab(50 20 30)'), ['lab', 50, 20, 30, 1]);
    assert.deepEqual(func('lch(50 20 30 / 0.5)'), ['lch', 50, 20, 30, 0.5]);
    assert.deepEqual(func('oklab(0.5 0.1 -0.1)'), ['oklab', 0.5, 0.1, -0.1, 1]);
    assert.deepEqual(func('oklch(0.6 0.15 180)'), ['oklch', 0.6, 0.15, 180, 1]);
    assert.deepEqual(func('color(xyz-d65 0.2 0.3 0.4)'), [
      'xyz-d65',
      0.2,
      0.3,
      0.4,
      1
    ]);
    assert.deepEqual(func('oklch(none 0.15 180 / none)'), [
      'oklch',
      NONE,
      0.15,
      180,
      NONE
    ]);
  });

  it('should handle none preservation and rounding in default color spaces', () => {
    assert.deepEqual(func('oklch(0.6 none 180)'), ['oklch', 0.6, NONE, 180, 1]);
    assert.deepEqual(func('lab(50 none 30)'), ['lab', 50, NONE, 30, 1]);
    assert.deepEqual(func('oklch(none 0.1234567 180)'), [
      'oklch',
      NONE,
      0.123457,
      180,
      1
    ]);
    assert.deepEqual(func('lab(50 12.34567 30)', { format: VAL_MIX }), [
      'lab',
      50,
      12.3457,
      30,
      1
    ]);
    assert.deepEqual(func('lab(50 12.34567 30)'), ['lab', 50, 12.3457, 30, 1]);
  });

  it('should handle none preservation and rounding in default color spaces', () => {
    assert.deepEqual(func('oklch(0.6 0.15 none)'), [
      'oklch',
      0.6,
      0.15,
      NONE,
      1
    ]);
    assert.deepEqual(func('lab(50 20 none)'), ['lab', 50, 20, NONE, 1]);
    assert.deepEqual(func('oklch(none 0.15 180.1234567)'), [
      'oklch',
      NONE,
      0.15,
      180.123,
      1
    ]);
    assert.deepEqual(func('lab(50 20 12.34567)', { format: VAL_MIX }), [
      'lab',
      50,
      20,
      12.3457,
      1
    ]);
    assert.deepEqual(func('lab(50 20 12.34567)'), ['lab', 50, 20, 12.3457, 1]);
  });

  it('should handle relative color with nested relative alpha func', () => {
    assert.deepEqual(func('hsl(from alpha(from red / 0.5) h s l / alpha)'), [
      'srgb',
      1,
      0,
      0,
      0.5
    ]);
  });

  it('should handle transparent keyword with comment', () => {
    assert.deepEqual(func('/**/transparent'), ['rgb', 0, 0, 0, 0]);
  });

  it('should not clamp out-of-gamut rgb channels and preserve none when isRelativeColor is true', () => {
    const outOfGamut = func('rgb(from color(display-p3 0 1 0) r g b / alpha)');
    assert.deepEqual(outOfGamut, ['srgb', -0.511605, 1.01827, -0.310675, 1]);

    const withNoneRA = func(
      'rgb(from color(srgb 1 0.5 0 / 0.5) none g b / none)'
    );
    assert.deepEqual(withNoneRA, ['srgb', NONE, 0.5, 0, NONE]);

    const withNoneGB = func(
      'rgb(from color(srgb 1 0.5 0 / 0.5) r none none / alpha)'
    );
    assert.deepEqual(withNoneGB, ['srgb', 1, NONE, NONE, 0.5]);

    const rounded = func('rgb(from color(srgb 0.1234567 0.5 1) r g b)');
    assert.deepEqual(rounded, ['srgb', 0.123457, 0.5, 1, 1]);
  });

  it('should serialize color-mix() out of gamut values correctly', () => {
    assert.deepEqual(
      func('color-mix(in hsl, color(display-p3 0 1 0) 100%, rgb(0, 0, 0) 0%)'),
      ['srgb', -0.511605, 1.01827, -0.310675, 1]
    );
  });
});
