/**
 * parse.test
 */

/* api */
import { afterEach, assert, beforeEach, describe, it } from 'vitest';

/* test */
import { lruCache } from '../src/utils/cache';
import { NONE } from '../src/utils/constant';
import * as parse from '../src/resolvers/parse-color';

beforeEach(() => {
  lruCache.clear();
});

afterEach(() => {
  lruCache.clear();
});

describe('parse parseColorFunc()', () => {
  const func = parse.parseColorFunc;

  it('should throw a TypeError if the input is not a string', () => {
    assert.throws(
      () => func(null as unknown as string),
      TypeError,
      'null is not a string.'
    );
    assert.throws(
      () => func(123 as unknown as string),
      TypeError,
      '123 is not a string.'
    );
    assert.throws(
      () => func(undefined as unknown as string),
      TypeError,
      'undefined is not a string.'
    );
  });

  describe('specifiedValue / computedValue / colorSpace match format', () => {
    it('should return specified color space channels when format is specifiedValue', () => {
      assert.deepEqual(
        func('color(display-p3 1 0.5 0 / 0.8)', { format: 'specifiedValue' }),
        ['display-p3', 1, 0.5, 0, 0.8]
      );
    });

    it('should normalize xyz to xyz-d65', () => {
      assert.deepEqual(
        func('color(xyz 0.1 0.2 0.3)', { format: 'specifiedValue' }),
        ['xyz-d65', 0.1, 0.2, 0.3, 1]
      );
    });

    it('should parse percentage values to 0-1 range', () => {
      assert.deepEqual(
        func('color(srgb 100% 50% 0%)', { format: 'specifiedValue' }),
        ['srgb', 1, 0.5, 0, 1]
      );
    });

    it('should preserve "none" keywords in specifiedValue format', () => {
      assert.deepEqual(
        func('color(srgb none none none / none)', { format: 'specifiedValue' }),
        ['srgb', 'none', 'none', 'none', 'none']
      );
    });

    it('should preserve "none" keywords in computedValue format', () => {
      assert.deepEqual(
        func('color(srgb none none none / none)', { format: 'computedValue' }),
        ['srgb', 'none', 'none', 'none', 'none']
      );
    });

    it('should return specified array when format is color-mix and cs matches colorSpace', () => {
      assert.deepEqual(
        func('color(display-p3 0.5 0.5 0.5 / none)', {
          format: 'mixedValue',
          colorSpace: 'display-p3'
        }),
        ['display-p3', 0.5, 0.5, 0.5, 'none']
      );
    });
  });

  it('should convert srgb (default) to xyz-d65 and xyz-d50', () => {
    const resD65 = func('color(srgb 1 0 0)');
    assert.isArray(resD65);
    assert.strictEqual(resD65[0], 'xyz-d65');
    const resD50 = func('color(srgb 1 0 0)', { d50: true });
    assert.isArray(resD50);
    assert.strictEqual(resD50[0], 'xyz-d50');
  });

  it('should convert srgb-linear to xyz', () => {
    const res = func('color(srgb-linear 0.5 0.5 0.5)');
    assert.isArray(res);
    assert.strictEqual(res[0], 'xyz-d65');
    const resD50 = func('color(srgb-linear 0.5 0.5 0.5)', { d50: true });
    assert.isArray(resD50);
    assert.strictEqual(resD50[0], 'xyz-d50');
  });

  it('should convert display-p3 to xyz', () => {
    const res = func('color(display-p3 1 0 0)');
    assert.isArray(res);
    assert.strictEqual(res[0], 'xyz-d65');
    const resD50 = func('color(display-p3 1 0 0)', { d50: true });
    assert.isArray(resD50);
    assert.strictEqual(resD50[0], 'xyz-d50');
  });

  it('should convert rec2020 to xyz testing both linear threshold branches', () => {
    const resLinear = func('color(rec2020 0.05 0.05 0.05)');
    assert.isArray(resLinear);
    const resPower = func('color(rec2020 0.5 0.5 0.5)', { d50: true });
    assert.isArray(resPower);
    assert.strictEqual(resPower[0], 'xyz-d50');
  });

  it('should convert a98-rgb to xyz', () => {
    const res = func('color(a98-rgb 0.8 0.2 0.1)');
    assert.isArray(res);
    assert.strictEqual(res[0], 'xyz-d65');
    const resD50 = func('color(a98-rgb 0.8 0.2 0.1)', { d50: true });
    assert.isArray(resD50);
    assert.strictEqual(resD50[0], 'xyz-d50');
  });

  it('should convert prophoto-rgb to xyz testing both threshold branches', () => {
    const resLinear = func('color(prophoto-rgb 0.01 0.01 0.01)');
    assert.isArray(resLinear);
    assert.strictEqual(resLinear[0], 'xyz-d65');
    const resPower = func('color(prophoto-rgb 0.5 0.5 0.5)', { d50: true });
    assert.isArray(resPower);
    assert.strictEqual(resPower[0], 'xyz-d50');
  });

  it('should handle xyz, xyz-d50, and xyz-d65 color spaces correctly', () => {
    const resD50ToD65 = func('color(xyz-d50 0.2 0.2 0.2)');
    assert.isArray(resD50ToD65);
    assert.strictEqual(resD50ToD65[0], 'xyz-d65');

    const resD50ToD50 = func('color(xyz-d50 0.2 0.2 0.2)', { d50: true });
    assert.isArray(resD50ToD50);
    assert.strictEqual(resD50ToD50[0], 'xyz-d50');

    const resD65ToD50 = func('color(xyz-d65 0.2 0.2 0.2)', { d50: true });
    assert.isArray(resD65ToD50);
    assert.strictEqual(resD65ToD50[0], 'xyz-d50');

    const resD65ToD65 = func('color(xyz-d65 0.2 0.2 0.2)');
    assert.isArray(resD65ToD65);
    assert.strictEqual(resD65ToD65[0], 'xyz-d65');
  });

  it('should return null when nullable option is true', () => {
    assert.strictEqual(func('invalid-color', { nullable: true }), null);
  });

  it('should return an empty string when format option causes to return a string', () => {
    const res = func('invalid-color', { format: 'specifiedValue' });
    assert.isString(res);
    assert.strictEqual(res, '');
  });

  it('should return SpecifiedColorChannels array fallback by default', () => {
    assert.deepEqual(func('invalid-color'), ['srgb', NONE, NONE, NONE, NONE]);
  });

  it('should return "none" as 5th element when format is "mixedValue", v4 is "none"', () => {
    const res = func('color(srgb 1 0 0 / none)', {
      format: 'mixedValue',
      colorSpace: 'display-p3'
    });
    assert.isArray(res);
    assert.strictEqual(res[0], 'xyz-d65');
    assert.strictEqual(res[4], 'none');
  });

  it('should return numeric alpha when format is "mixedValue" but v4 is NOT "none"', () => {
    const res = func('color(srgb 1 0 0 / 0.5)', {
      format: 'mixedValue',
      colorSpace: 'display-p3'
    });
    assert.isArray(res);
    assert.strictEqual(res[0], 'xyz-d65');
    assert.strictEqual(res[4], 0.5);
  });

  it('should normalize xyz to xyz-d65 in standard conversion path', () => {
    const res = func('color(xyz 0.2 0.2 0.2)');
    assert.isArray(res);
    assert.strictEqual(res[0], 'xyz-d65');
  });
});

describe('parse parseColorValue()', () => {
  const func = parse.parseColorValue;

  it('should throw a TypeError if the input is not a string', () => {
    assert.throws(
      () => func(null as unknown as string),
      TypeError,
      'null is not a string.'
    );
    assert.throws(
      () => func(123 as unknown as string),
      TypeError,
      '123 is not a string.'
    );
    assert.throws(
      () => func(undefined as unknown as string),
      TypeError,
      'undefined is not a string.'
    );
  });

  it('should handle currentcolor keyword', () => {
    assert.deepEqual(func('currentcolor', { format: 'computedValue' }), [
      'srgb',
      NONE,
      NONE,
      NONE,
      NONE
    ]);
    assert.strictEqual(
      func('currentcolor', { format: 'specifiedValue' }),
      'currentcolor'
    );
  });

  it('should parse named colors correctly', () => {
    assert.strictEqual(func('red', { format: 'specifiedValue' }), 'red');
    assert.deepEqual(func('red', { format: 'computedValue' }), [
      'rgb',
      255,
      0,
      0,
      1
    ]);

    const resD65 = func('red');
    assert.isArray(resD65);
    assert.strictEqual(resD65[0], 'xyz-d65');

    const resD50 = func('red', { d50: true });
    assert.isArray(resD50);
    assert.strictEqual(resD50[0], 'xyz-d50');
  });

  it('should handle "transparent" and unknown named color strings', () => {
    assert.strictEqual(
      func('transparent', { format: 'specifiedValue' }),
      'transparent'
    );
    assert.deepEqual(func('transparent', { format: 'computedValue' }), [
      'rgb',
      0,
      0,
      0,
      0
    ]);
    assert.deepEqual(func('transparent', { format: 'mixedValue' }), [
      'xyz-d65',
      0,
      0,
      0,
      0
    ]);
    assert.strictEqual(func('unknowncolor', { format: 'specifiedValue' }), '');
    assert.deepEqual(func('unknowncolor', { format: 'computedValue' }), [
      'srgb',
      NONE,
      NONE,
      NONE,
      NONE
    ]);
    assert.strictEqual(
      func('unknowncolor', { format: 'computedValue', nullable: true }),
      null
    );
    assert.strictEqual(func('unknowncolor', { format: 'mixedValue' }), null);
  });

  it('should parse hex colors correctly', () => {
    assert.deepEqual(func('#ff0000', { format: 'specifiedValue' }), [
      'rgb',
      255,
      0,
      0,
      1
    ]);

    const resD65 = func('#ff0000');
    assert.isArray(resD65);
    assert.strictEqual(resD65[0], 'xyz-d65');

    const resD50 = func('#ff0000', { d50: true });
    assert.isArray(resD50);
    assert.strictEqual(resD50[0], 'xyz-d50');
  });

  it('should parse lab() colors correctly', () => {
    assert.deepEqual(func('lab(50 20 -30)', { format: 'specifiedValue' }), [
      'lab',
      50,
      20,
      -30,
      1
    ]);

    const resD65 = func('lab(50 20 -30)');
    assert.isArray(resD65);
    assert.strictEqual(resD65[0], 'xyz-d65');

    const resD50 = func('lab(50 20 -30)', { d50: true });
    assert.isArray(resD50);
    assert.strictEqual(resD50[0], 'xyz-d50');
  });

  it('should parse lch() colors correctly', () => {
    assert.deepEqual(func('lch(50 20 180)', { format: 'specifiedValue' }), [
      'lch',
      50,
      20,
      180,
      1
    ]);

    const resD65 = func('lch(50 20 180)');
    assert.isArray(resD65);
    assert.strictEqual(resD65[0], 'xyz-d65');

    const resD50 = func('lch(50 20 180)', { d50: true });
    assert.isArray(resD50);
    assert.strictEqual(resD50[0], 'xyz-d50');
  });

  it('should parse oklab() colors correctly', () => {
    assert.deepEqual(
      func('oklab(0.6 0.1 -0.1)', { format: 'specifiedValue' }),
      ['oklab', 0.6, 0.1, -0.1, 1]
    );

    const resD65 = func('oklab(0.6 0.1 -0.1)');
    assert.isArray(resD65);
    assert.strictEqual(resD65[0], 'xyz-d65');

    const resD50 = func('oklab(0.6 0.1 -0.1)', { d50: true });
    assert.isArray(resD50);
    assert.strictEqual(resD50[0], 'xyz-d50');
  });

  it('should parse oklch() colors correctly', () => {
    assert.deepEqual(func('oklch(0.6 0.1 180)', { format: 'specifiedValue' }), [
      'oklch',
      0.6,
      0.1,
      180,
      1
    ]);

    const resD65 = func('oklch(0.6 0.1 180)');
    assert.isArray(resD65);
    assert.strictEqual(resD65[0], 'xyz-d65');

    const resD50 = func('oklch(0.6 0.1 180)', { d50: true });
    assert.isArray(resD50);
    assert.strictEqual(resD50[0], 'xyz-d50');
  });

  it('should parse hsl(), hwb(), and rgb() colors correctly', () => {
    assert.deepEqual(func('hsl(0 100% 50%)', { format: 'specifiedValue' }), [
      'rgb',
      255,
      0,
      0,
      1
    ]);
    assert.deepEqual(func('hwb(0 0% 0%)', { format: 'specifiedValue' }), [
      'rgb',
      255,
      0,
      0,
      1
    ]);
    assert.deepEqual(func('rgb(255 0 0)', { format: 'specifiedValue' }), [
      'rgb',
      255,
      0,
      0,
      1
    ]);

    const resD65 = func('hsl(0 100% 50%)');
    assert.isArray(resD65);
    assert.strictEqual(resD65[0], 'xyz-d65');

    const resD50 = func('hsl(0 100% 50%)', { d50: true });
    assert.isArray(resD50);
    assert.strictEqual(resD50[0], 'xyz-d50');
  });

  it('should return fallback values for invalid color strings', () => {
    assert.strictEqual(func('invalid-color', { nullable: true }), null);
    assert.strictEqual(func('invalid-color', { format: 'specifiedValue' }), '');
    assert.deepEqual(func('invalid-color'), ['srgb', NONE, NONE, NONE, NONE]);
  });

  it('should return the lowercased string for currentcolor', () => {
    assert.strictEqual(
      func('currentcolor', { format: 'specifiedValue' }),
      'currentcolor'
    );
    assert.strictEqual(
      func('CurrentColor', { format: 'specifiedValue' }),
      'currentcolor'
    );
    assert.strictEqual(
      func('CURRENTCOLOR', { format: 'specifiedValue' }),
      'currentcolor'
    );
  });

  it('should handle currentcolor when format is omitted or set to other values', () => {
    const resDefault = func('currentcolor');
    assert.isArray(resDefault);
    assert.strictEqual(resDefault[0], 'xyz-d65');

    const resEmptyObj = func('currentcolor', {});
    assert.deepEqual(resEmptyObj, resDefault);

    const resUndefined = func('currentcolor', { format: undefined });
    assert.deepEqual(resUndefined, resDefault);

    const resD50 = func('currentcolor', { d50: true });
    assert.isArray(resD50);
    assert.strictEqual(resD50[0], 'xyz-d50');

    const resMix = func('currentcolor', { format: 'mixedValue' });
    assert.isArray(resMix);

    const resCustomFormat = func('currentcolor', { format: 'foo' as any });
    assert.deepEqual(resCustomFormat, resDefault);
  });

  it('should return the fallback value when format is unknown', () => {
    const resUnknownFormat = func('unknowncolor', { format: 'foo' as any });
    assert.deepEqual(resUnknownFormat, ['srgb', NONE, NONE, NONE, NONE]);

    const resUndefinedFormat = func('unknowncolor', { format: undefined });
    assert.deepEqual(resUndefinedFormat, ['srgb', NONE, NONE, NONE, NONE]);

    const resD50 = func('unknowncolor', { format: 'baz' as any, d50: true });
    assert.deepEqual(resD50, ['srgb', NONE, NONE, NONE, NONE]);

    const resTransparent = func('transparent', { format: 'bar' as any });
    assert.deepEqual(resTransparent, ['xyz-d65', 0, 0, 0, 0]);
  });
});
