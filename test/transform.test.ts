/**
 * transform.test
 */

/* api */
import { afterEach, assert, beforeEach, describe, it } from 'vitest';

/* test */
import { lruCache } from '../src/utils/cache';
import { ReadonlyColorMatrix } from '../src/typedef';
import * as transform from '../src/matrix/transform';

beforeEach(() => {
  lruCache.clear();
});

afterEach(() => {
  lruCache.clear();
});

describe('validate color components', () => {
  const func = transform.validateColorComponents;

  it('should throw TypeError when minLength is not a finite number', () => {
    const components = [0.5, 0.8, 0.2];
    assert.throws(
      () => func(components, { minLength: NaN }),
      TypeError,
      'NaN is not a number.'
    );
    assert.throws(
      () => func(components, { minLength: Infinity }),
      TypeError,
      'Infinity is not a number.'
    );
    assert.throws(
      () => func(components, { minLength: 'invalid' as any }),
      TypeError,
      'invalid is not a number.'
    );
  });

  it('should throw TypeError when maxLength is not a finite number', () => {
    const components = [0.5, 0.8, 0.2];
    assert.throws(
      () => func(components, { maxLength: NaN }),
      TypeError,
      'NaN is not a number.'
    );
    assert.throws(
      () => func(components, { maxLength: Infinity }),
      TypeError,
      'Infinity is not a number.'
    );
    assert.throws(
      () => func(components, { maxLength: 'invalid' as any }),
      TypeError,
      'invalid is not a number.'
    );
  });

  it('should throw TypeError when minRange is not a finite number', () => {
    const components = [0.5, 0.8, 0.2];
    assert.throws(
      () => func(components, { minRange: NaN }),
      TypeError,
      'NaN is not a number.'
    );
    assert.throws(
      () => func(components, { minRange: Infinity }),
      TypeError,
      'Infinity is not a number.'
    );
    assert.throws(
      () => func(components, { minRange: 'invalid' as any }),
      TypeError,
      'invalid is not a number.'
    );
  });

  it('should throw TypeError when maxRange is not a finite number', () => {
    const components = [0.5, 0.8, 0.2];
    assert.throws(
      () => func(components, { maxRange: NaN }),
      TypeError,
      'NaN is not a number.'
    );
    assert.throws(
      () => func(components, { maxRange: Infinity }),
      TypeError,
      'Infinity is not a number.'
    );
    assert.throws(
      () => func(components, { maxRange: 'invalid' as any }),
      TypeError,
      'invalid is not a number.'
    );
  });

  it('should return validated array when given valid components', () => {
    const input = [0.5, 0.8, 0.2];
    const res = func(input);
    assert.deepStrictEqual(res, [0.5, 0.8, 0.2]);
  });

  it('should process options when maxLength and validateRange are specified', () => {
    const input: [number, number, number] = [100, -200, 300];
    const res = func(input, { maxLength: 3, validateRange: false });
    assert.deepStrictEqual(res, [100, -200, 300]);
  });

  it('should throw TypeError when input is not an array', () => {
    assert.throws(() => func('invalid' as any), TypeError);
  });

  it('should throw Error when array length exceeds maxLength', () => {
    assert.throws(() => func([1, 2, 3, 4], { maxLength: 3 }), Error);
  });

  it('should throw Error when components contain NaN or non-numeric values', () => {
    assert.throws(() => func([1, NaN, 3]), Error);
  });

  it('should throw Error when values are out of range and validateRange is true', () => {
    assert.throws(() => func([256, 0, 0], { validateRange: true }), Error);
  });

  it('should throw RangeError when alpha at index 3 is out of range', () => {
    assert.throws(
      () => func([0.5, 0.8, 0.2, -0.1], { maxLength: 4 }),
      RangeError,
      '-0.1 is not between 0 and 1.'
    );
    assert.throws(
      () => func([0.5, 0.8, 0.2, 1.5], { maxLength: 4 }),
      RangeError,
      '1.5 is not between 0 and 1.'
    );
  });

  it('should append alpha value 1 when alpha is true and array length is 3', () => {
    const components = [0.5, 0.8, 0.2];
    const res = func(components, { alpha: true });
    assert.deepStrictEqual(res, [0.5, 0.8, 0.2, 1]);
  });

  it('should not append alpha value when alpha option is false', () => {
    const components = [0.5, 0.8, 0.2];
    const res = func(components, { alpha: false });
    assert.deepStrictEqual(res, [0.5, 0.8, 0.2]);
  });
});

describe('normalize color components', () => {
  const func = transform.normalizeColorComponents;

  it('should throw', () => {
    assert.throws(() => func(), TypeError, 'undefined is not an array.');
  });

  it('should throw', () => {
    assert.throws(() => func([]), Error, 'Unexpected array length 0.');
  });

  it('should throw', () => {
    assert.throws(
      () => func([1, 1, 1, 1]),
      TypeError,
      'undefined is not an array.'
    );
  });

  it('should throw', () => {
    assert.throws(
      () => func([1, 1, 1, 1], []),
      Error,
      'Unexpected array length 0.'
    );
  });

  it('should get values', () => {
    const res = func([1, 2, 3, 0.4], [5, 6, 7, 0.8]);
    assert.deepEqual(res, [
      [1, 2, 3, 0.4],
      [5, 6, 7, 0.8]
    ]);
  });

  it('should get values', () => {
    const res = func(['none', 2, 3, 0.4], ['none', 6, 7, 0.8]);
    assert.deepEqual(res, [
      [0, 2, 3, 0.4],
      [0, 6, 7, 0.8]
    ]);
  });

  it('should get values', () => {
    const res = func(['none', 2, 3, 0.4], [5, 6, 7, 0.8]);
    assert.deepEqual(res, [
      [5, 2, 3, 0.4],
      [5, 6, 7, 0.8]
    ]);
  });

  it('should get values', () => {
    const res = func(['none', 2, 3, 0.4], [5, 6, 7, 0.8], true);
    assert.deepEqual(res, [
      [5, 2, 3, 0.4],
      [5, 6, 7, 0.8]
    ]);
  });

  it('should get values', () => {
    const res = func([1, 2, 3, 0.4], ['none', 6, 7, 0.8]);
    assert.deepEqual(res, [
      [1, 2, 3, 0.4],
      [1, 6, 7, 0.8]
    ]);
  });

  it('should get values', () => {
    const res = func([1, 'none', 3, 0.4], [5, 'none', 7, 0.8]);
    assert.deepEqual(res, [
      [1, 0, 3, 0.4],
      [5, 0, 7, 0.8]
    ]);
  });

  it('should get values', () => {
    const res = func([1, 'none', 3, 0.4], [5, 6, 7, 0.8]);
    assert.deepEqual(res, [
      [1, 6, 3, 0.4],
      [5, 6, 7, 0.8]
    ]);
  });

  it('should get values', () => {
    const res = func([1, 2, 3, 0.4], [5, 'none', 7, 0.8]);
    assert.deepEqual(res, [
      [1, 2, 3, 0.4],
      [5, 2, 7, 0.8]
    ]);
  });

  it('should get values', () => {
    const res = func([1, 2, 'none', 0.4], [5, 6, 'none', 0.8]);
    assert.deepEqual(res, [
      [1, 2, 0, 0.4],
      [5, 6, 0, 0.8]
    ]);
  });

  it('should get values', () => {
    const res = func([1, 2, 'none', 0.4], [5, 6, 7, 0.8]);
    assert.deepEqual(res, [
      [1, 2, 7, 0.4],
      [5, 6, 7, 0.8]
    ]);
  });

  it('should get values', () => {
    const res = func([1, 2, 3, 0.4], [5, 6, 'none', 0.8]);
    assert.deepEqual(res, [
      [1, 2, 3, 0.4],
      [5, 6, 3, 0.8]
    ]);
  });

  it('should get values', () => {
    const res = func([1, 2, 3, 'none'], [5, 6, 7, 'none']);
    assert.deepEqual(res, [
      [1, 2, 3, 0],
      [5, 6, 7, 0]
    ]);
  });

  it('should get values', () => {
    const res = func([1, 2, 3, 'none'], [5, 6, 7, 0.8]);
    assert.deepEqual(res, [
      [1, 2, 3, 0.8],
      [5, 6, 7, 0.8]
    ]);
  });

  it('should get values', () => {
    const res = func([1, 2, 3, 0.4], [5, 6, 7, 'none']);
    assert.deepEqual(res, [
      [1, 2, 3, 0.4],
      [5, 6, 7, 0.4]
    ]);
  });
});

describe('transform matrix', () => {
  const func = transform.transformMatrix;

  it('should transform vector correctly with identity matrix', () => {
    const identityMatrix: ReadonlyColorMatrix = [
      [1, 0, 0],
      [0, 1, 0],
      [0, 0, 1]
    ];
    const vct: [number, number, number] = [10, 20, 30];
    const res = func(identityMatrix, vct);
    assert.deepStrictEqual(res, [10, 20, 30]);
  });

  it('should calculate matrix-vector product correctly', () => {
    const mtx: ReadonlyColorMatrix = [
      [1, 2, 3],
      [4, 5, 6],
      [7, 8, 9]
    ];
    const vct: [number, number, number] = [1, 2, 3];
    // p1 = 1*1 + 2*2 + 3*3 = 14
    // p2 = 4*1 + 5*2 + 6*3 = 32
    // p3 = 7*1 + 8*2 + 9*3 = 50
    const res = func(mtx, vct);
    assert.deepStrictEqual(res, [14, 32, 50]);
  });

  it('should skip validation and calculate when skip parameter is true', () => {
    const mtx: ReadonlyColorMatrix = [
      [2, 0, 0],
      [0, 2, 0],
      [0, 0, 2]
    ];
    const vct: [number, number, number] = [5, 10, 15];
    const res = func(mtx, vct, true);
    assert.deepStrictEqual(res, [10, 20, 30]);
  });

  it('should throw TypeError when matrix is not an array', () => {
    assert.throws(
      () => func('invalid matrix' as any, [1, 2, 3]),
      TypeError,
      'invalid matrix is not an array.'
    );
  });

  it('should throw Error when matrix length is not 3', () => {
    const invalidMtx = [
      [1, 0, 0],
      [0, 1, 0]
    ];
    assert.throws(
      () => func(invalidMtx as any, [1, 2, 3]),
      Error,
      'Unexpected array length 2.'
    );
  });
});

describe('map tri channels', () => {
  const func = transform.mapTriChannels;

  it('should apply the transfer function to each channel in order', () => {
    const res = func([0.1, 0.2, 0.3], v => v * 2);
    assert.deepStrictEqual(res, [0.2, 0.4, 0.6]);
  });

  it('should pass each channel value and return a new tuple without mutating input', () => {
    const input: [number, number, number] = [1, 2, 3];
    const seen: number[] = [];
    const res = func(input, v => {
      seen.push(v);
      return v + 10;
    });
    assert.deepStrictEqual(seen, [1, 2, 3]);
    assert.deepStrictEqual(res, [11, 12, 13]);
    assert.deepStrictEqual(input, [1, 2, 3]);
    assert.notStrictEqual(res, input);
  });

  it('should work with exported channel transfer helpers', () => {
    assert.deepStrictEqual(
      func([0, 0.5, 1], transform.srgbOetfChannel).map(v =>
        Number(v.toFixed(6))
      ),
      [0, 0.735357, 1]
    );
    assert.deepStrictEqual(
      func([0, 0.0005, 0.5], transform.prophotoOetfChannel).map(v =>
        Number(v.toFixed(6))
      ),
      [0, 0.008, 0.680395]
    );
  });
});

describe('clamp01', () => {
  const func = transform.clamp01;

  it('should return the value unchanged when within [0, 1]', () => {
    assert.strictEqual(func(0), 0);
    assert.strictEqual(func(0.5), 0.5);
    assert.strictEqual(func(1), 1);
  });

  it('should clamp negative values to 0', () => {
    assert.strictEqual(func(-0.001), 0);
    assert.strictEqual(func(-100), 0);
    assert.strictEqual(func(-Infinity), 0);
  });

  it('should clamp values greater than 1 to 1', () => {
    assert.strictEqual(func(1.001), 1);
    assert.strictEqual(func(255), 1);
    assert.strictEqual(func(Infinity), 1);
  });

  it('should normalize -0 to +0 at the lower boundary', () => {
    assert.strictEqual(Object.is(func(-0), 0), true);
  });

  it('should return NaN when given NaN', () => {
    assert.isNaN(func(NaN));
  });
});

describe('srgb eotf channel', () => {
  const func = transform.srgbEotfChannel;

  it('should return 0 for 0 and -0', () => {
    assert.strictEqual(func(0), 0);
    assert.strictEqual(Object.is(func(-0), -0), true);
  });

  it('should apply linear division for values at or below the threshold (0.04045)', () => {
    const threshold = 0.04045;
    assert.closeTo(func(threshold), threshold / 12.92, 1e-12);
    assert.closeTo(func(0.02), 0.02 / 12.92, 1e-12);
  });

  it('should apply power curve for values above the threshold', () => {
    const val = 0.5;
    const expected = Math.pow((val + 0.055) / 1.055, 2.4);
    assert.closeTo(func(val), expected, 1e-12);
    assert.closeTo(func(1), 1, 1e-12);
  });

  it('should preserve sign for negative values in both linear and power regions', () => {
    const negLinear = -0.02;
    assert.closeTo(func(negLinear), negLinear / 12.92, 1e-12);

    const negPower = -0.5;
    const expectedNegPower = -Math.pow((0.5 + 0.055) / 1.055, 2.4);
    assert.closeTo(func(negPower), expectedNegPower, 1e-12);
  });

  it('should return NaN when given NaN', () => {
    assert.isNaN(func(NaN));
  });
});

describe('srgb oetf channel', () => {
  const func = transform.srgbOetfChannel;

  it('should return 0 for 0 and -0', () => {
    assert.strictEqual(func(0), 0);
    assert.strictEqual(Object.is(func(-0), -0), true);
  });

  it('should apply linear multiplication for values at or below the threshold', () => {
    const threshold = 809 / 258400;
    assert.closeTo(func(threshold), threshold * 12.92, 1e-12);
    assert.closeTo(func(0.001), 0.001 * 12.92, 1e-12);
  });

  it('should apply power curve for values above the threshold', () => {
    const val = 0.5;
    const expected = Math.pow(val, 1 / 2.4) * 1.055 - 0.055;
    assert.closeTo(func(val), expected, 1e-12);
    assert.closeTo(func(1), 1, 1e-6);
  });

  it('should return NaN when given NaN', () => {
    assert.isNaN(func(NaN));
  });
});

describe('rec2020 oetf channel', () => {
  const func = transform.rec2020OetfChannel;

  it('should return 0 for 0 and -0', () => {
    assert.strictEqual(func(0), 0);
    assert.strictEqual(Object.is(func(-0), -0), true);
  });

  it('should apply linear multiplication for values below the threshold', () => {
    const beta = 0.018053968510807;
    const coef = 4.5 * beta;
    assert.closeTo(func(0.01), 0.01 * 4.5, 1e-12);
    assert.closeTo(func(coef / 2), (coef / 2) * 4.5, 1e-12);
  });

  it('should apply power curve for values at or above the threshold', () => {
    const alpha = 1.09929682680944;
    const beta = 0.018053968510807;
    const coef = 4.5 * beta;
    const expectedAtThreshold = alpha * Math.pow(coef, 0.45) - (alpha - 1);
    assert.closeTo(func(coef), expectedAtThreshold, 1e-12);

    const val = 0.5;
    const expected = alpha * Math.pow(val, 0.45) - (alpha - 1);
    assert.closeTo(func(val), expected, 1e-12);
    assert.closeTo(func(1), 1, 1e-6);
  });

  it('should return NaN when given NaN', () => {
    assert.isNaN(func(NaN));
  });
});

describe('prophoto oetf channel', () => {
  const func = transform.prophotoOetfChannel;

  it('should return 0 for 0 and -0', () => {
    assert.strictEqual(func(0), 0);
    assert.strictEqual(Object.is(func(-0), -0), true);
  });

  it('should apply linear multiplication for values below the threshold (1 / 512)', () => {
    const threshold = 1 / 512;
    assert.closeTo(func(0.0005), 0.0005 * 16, 1e-12);
    assert.closeTo(func(threshold / 2), (threshold / 2) * 16, 1e-12);
  });

  it('should apply power curve for values at or above the threshold', () => {
    const threshold = 1 / 512;
    const gamma = 1.8;
    assert.closeTo(func(threshold), Math.pow(threshold, 1 / gamma), 1e-12);

    const val = 0.5;
    assert.closeTo(func(val), Math.pow(val, 1 / gamma), 1e-12);
    assert.closeTo(func(1), 1, 1e-12);
  });

  it('should return NaN when given NaN', () => {
    assert.isNaN(func(NaN));
  });
});

describe('transform srgb to linear rgb', () => {
  const func = transform.transformSrgbToLinearRgb;

  it('should return correct linear rgb values for standard 0-1 srgb array', () => {
    const res = func([0, 0.5, 1]);
    assert.isTrue(Array.isArray(res));
    assert.strictEqual(res[0], 0);
    assert.closeTo(res[1], 0.214041, 1e-4);
    assert.strictEqual(res[2], 1);
  });

  it('should handle sRGB gamma threshold values correctly', () => {
    const lowVal = 10;
    const highVal = 20;
    const res = func([lowVal / 255, highVal / 255, 0]);
    assert.closeTo(res[0], lowVal / 255 / 12.92, 1e-5);
    const normalizedHigh = highVal / 255;
    assert.closeTo(
      res[1],
      Math.pow((normalizedHigh + 0.055) / 1.055, 2.4),
      1e-5
    );
  });

  it('should throw an error if array length is not 3', () => {
    assert.throws(() => {
      func([1, 1, 1, 1]);
    }, /Unexpected array length/);
  });

  it('should throw a TypeError for non-array inputs', () => {
    assert.throws(() => {
      func({ r: 1, g: 1, b: 1 });
    }, TypeError);
  });
});

describe('transform rgb to linear rgb', () => {
  const func = transform.transformRgbToLinearRgb;

  it('should return correct linear rgb values for standard 0-255 rgb array', () => {
    const res = func([0, 128, 255]);
    assert.isTrue(Array.isArray(res));
    assert.strictEqual(res[0], 0);
    assert.closeTo(res[1], 0.21586, 1e-4);
    assert.strictEqual(res[2], 1);
  });

  it('should handle sRGB gamma threshold values correctly', () => {
    const lowVal = 10;
    const highVal = 20;
    const res = func([lowVal, highVal, 0]);
    assert.closeTo(res[0], lowVal / 255 / 12.92, 1e-5);
    const normalizedHigh = highVal / 255;
    assert.closeTo(
      res[1],
      Math.pow((normalizedHigh + 0.055) / 1.055, 2.4),
      1e-5
    );
  });

  it('should throw an error if array length is not 3', () => {
    assert.throws(() => {
      func([255, 255, 255, 1]);
    }, /Unexpected array length/);
  });

  it('should throw a TypeError for non-array inputs', () => {
    assert.throws(() => {
      func({ r: 255, g: 255, b: 255 });
    }, TypeError);
  });
});

describe('transform srgb to xyz', () => {
  const func = transform.transformSrgbToXyz;

  it('should transform black (0, 0, 0) to xyz (0, 0, 0)', () => {
    const res = func([0, 0, 0]);
    assert.deepEqual(res, [0, 0, 0]);
  });

  it('should transform white (1, 1, 1) to D65 white point xyz', () => {
    const res = func([1, 1, 1]);
    assert.closeTo(res[0], 0.95047, 1e-4);
    assert.closeTo(res[1], 1.0, 1e-4);
    assert.closeTo(res[2], 1.089057, 1e-4);
  });

  it('should transform pure red (1, 0, 0) correctly', () => {
    const res = func([1, 0, 0]);
    assert.closeTo(res[0], 0.412456, 1e-4);
    assert.closeTo(res[1], 0.212673, 1e-4);
    assert.closeTo(res[2], 0.019334, 1e-4);
  });

  it('should work when skip validation is true', () => {
    const res = func([1, 1, 1], true);
    assert.closeTo(res[0], 0.95047, 1e-4);
    assert.closeTo(res[1], 1.0, 1e-4);
    assert.closeTo(res[2], 1.089057, 1e-4);
  });

  it('should throw an error for invalid input when skip is false', () => {
    assert.throws(() => {
      func([1.1, 0, 0]);
    });
    assert.throws(() => {
      func([1, 0, 0, 1]);
    });
  });
});

describe('transform rgb to xyz', () => {
  const func = transform.transformRgbToXyz;

  it('should transform black (0, 0, 0) to xyz (0, 0, 0)', () => {
    const res = func([0, 0, 0]);
    assert.deepEqual(res, [0, 0, 0]);
  });

  it('should transform white (255, 255, 255) to D65 white point xyz', () => {
    const res = func([255, 255, 255]);
    assert.closeTo(res[0], 0.95047, 1e-4);
    assert.closeTo(res[1], 1.0, 1e-4);
    assert.closeTo(res[2], 1.089057, 1e-4);
  });

  it('should transform pure red (255, 0, 0) correctly', () => {
    const res = func([255, 0, 0]);
    assert.closeTo(res[0], 0.412456, 1e-4);
    assert.closeTo(res[1], 0.212673, 1e-4);
    assert.closeTo(res[2], 0.019334, 1e-4);
  });

  it('should work when skip validation is true', () => {
    const res = func([255, 255, 255], true);
    assert.closeTo(res[0], 0.95047, 1e-4);
    assert.closeTo(res[1], 1.0, 1e-4);
    assert.closeTo(res[2], 1.089057, 1e-4);
  });

  it('should throw an error for invalid input when skip is false', () => {
    assert.throws(() => {
      func([256, 0, 0]);
    });
    assert.throws(() => {
      func([255, 0, 0, 1]);
    });
  });
});

describe('transform srgb to xyz-d50', () => {
  const func = transform.transformSrgbToXyzD50;

  it('should transform black (0, 0, 0) to xyz-d50 (0, 0, 0)', () => {
    const res = func([0, 0, 0]);
    assert.deepEqual(res, [0, 0, 0]);
  });

  it('should transform white (1, 1, 1) to D50 white point xyz', () => {
    const res = func([1, 1, 1]);
    assert.closeTo(res[0], 0.96422, 1e-4);
    assert.closeTo(res[1], 1.0, 1e-4);
    assert.closeTo(res[2], 0.8251, 1e-4);
  });

  it('should transform red (1, 0, 0) to D50 xyz correctly', () => {
    const res = func([1, 0, 0]);
    assert.closeTo(res[0], 0.43607, 1e-4);
    assert.closeTo(res[1], 0.2225, 1e-4);
    assert.closeTo(res[2], 0.01393, 1e-4);
  });

  it('should throw an error for invalid input', () => {
    assert.throws(() => {
      func([1.1, 0, 0]);
    });
    assert.throws(() => {
      func([1, 0, 0, 1]);
    });
  });
});

describe('transform rgb to xyz-d50', () => {
  const func = transform.transformRgbToXyzD50;

  it('should transform black (0, 0, 0) to xyz-d50 (0, 0, 0)', () => {
    const res = func([0, 0, 0]);
    assert.deepEqual(res, [0, 0, 0]);
  });

  it('should transform white (255, 255, 255) to D50 white point xyz', () => {
    const res = func([255, 255, 255]);
    assert.closeTo(res[0], 0.96422, 1e-4);
    assert.closeTo(res[1], 1.0, 1e-4);
    assert.closeTo(res[2], 0.8251, 1e-4);
  });

  it('should transform red (255, 0, 0) to D50 xyz correctly', () => {
    const res = func([255, 0, 0]);
    assert.closeTo(res[0], 0.43607, 1e-4);
    assert.closeTo(res[1], 0.2225, 1e-4);
    assert.closeTo(res[2], 0.01393, 1e-4);
  });

  it('should throw an error for invalid input', () => {
    assert.throws(() => {
      func([256, 0, 0]);
    });
    assert.throws(() => {
      func([255, 0, 0, 1]);
    });
  });
});

describe('transform linear rgb to srgb', () => {
  const func = transform.transformLinearRgbToSrgb;

  it('should transform linear rgb (0, 0, 0) to rgb (0, 0, 0)', () => {
    const res = func([0, 0, 0]);
    assert.deepEqual(res, [0, 0, 0]);
  });

  it('should transform linear rgb (1, 1, 1) to rgb (1, 1, 1)', () => {
    const res = func([1, 1, 1]);
    assert.closeTo(res[0], 1, 1e-4);
    assert.closeTo(res[1], 1, 1e-4);
    assert.closeTo(res[2], 1, 1e-4);
  });

  it('should transform linear rgb (0, 0.214041, 1) to rgb (0, 0.5, 1)', () => {
    const res = func([0, 0.214041, 1]);
    assert.closeTo(res[0], 0, 1e-4);
    assert.closeTo(res[1], 0.5, 1e-4);
    assert.closeTo(res[2], 1, 1e-4);
  });

  it('should handle values below and above the gamma threshold correctly', () => {
    const lowVal = 0.001;
    const highVal = 0.2;
    const res = func([lowVal, highVal, 0]);
    assert.closeTo(res[0], lowVal * 12.92, 1e-4);
    const expectedHigh = Math.pow(highVal, 1 / 2.4) * 1.055 - 0.055;
    assert.closeTo(res[1], expectedHigh, 1e-4);
    assert.strictEqual(res[2], 0);
  });

  it('should throw an error for invalid array length or values out of range', () => {
    assert.throws(() => {
      func([1.5, 0, 0]);
    });

    assert.throws(() => {
      func([0.5, 0.5, 0.5, 1]);
    });
  });
});

describe('transform linear rgb to rgb', () => {
  const func = transform.transformLinearRgbToRgb;

  it('should transform linear rgb (0, 0, 0) to rgb (0, 0, 0)', () => {
    const res = func([0, 0, 0]);
    assert.deepEqual(res, [0, 0, 0]);
  });

  it('should transform linear rgb (1, 1, 1) to rgb (255, 255, 255)', () => {
    const res = func([1, 1, 1]);
    assert.closeTo(res[0], 255, 1e-4);
    assert.closeTo(res[1], 255, 1e-4);
    assert.closeTo(res[2], 255, 1e-4);
  });

  it('should work when skip validation is true', () => {
    const res = func([1, 1, 1], false, true);
    assert.closeTo(res[0], 255, 1e-4);
    assert.closeTo(res[1], 255, 1e-4);
    assert.closeTo(res[2], 255, 1e-4);
  });

  it('should handle values below and above the gamma threshold correctly', () => {
    const lowVal = 0.001;
    const highVal = 0.2;
    const res = func([lowVal, highVal, 0]);
    // lowVal * 12.92 * 255 ≈ 3.2946
    assert.closeTo(res[0], lowVal * 12.92 * 255, 1e-4);
    // (0.2 ^ (1/2.4) * 1.055 - 0.055) * 255 ≈ 123.67
    const expectedHigh = (Math.pow(highVal, 1 / 2.4) * 1.055 - 0.055) * 255;
    assert.closeTo(res[1], expectedHigh, 1e-4);
    assert.strictEqual(res[2], 0);
  });

  it('should round result when round parameter is true', () => {
    const res = func([0.2, 0.5, 0.8], true);
    assert.strictEqual(Number.isInteger(res[0]), true);
    assert.strictEqual(Number.isInteger(res[1]), true);
    assert.strictEqual(Number.isInteger(res[2]), true);
    assert.deepEqual(res, [124, 188, 231]);
  });

  it('should throw an error for invalid array length or values out of range', () => {
    assert.throws(() => {
      func([1.5, 0, 0]);
    });

    assert.throws(() => {
      func([0.5, 0.5, 0.5, 1]);
    });
  });
});

describe('transform xyz to srgb', () => {
  const func = transform.transformXyzToSrgb;

  it('should transform xyz (0, 0, 0) to rgb (0, 0, 0)', () => {
    const res = func([0, 0, 0]);
    assert.closeTo(res[0], 0, 1e-4);
    assert.closeTo(res[1], 0, 1e-4);
    assert.closeTo(res[1], 0, 1e-4);
  });

  it('should transform D65 white point xyz to rgb (1, 1, 1)', () => {
    const res = func([0.95047, 1.0, 1.089057]);
    assert.closeTo(res[0], 1, 1e-4);
    assert.closeTo(res[1], 1, 1e-4);
    assert.closeTo(res[1], 1, 1e-4);
  });

  it('should transform pure red xyz to rgb (1, 0, 0)', () => {
    const res = func([0.412456, 0.212673, 0.019334]);
    assert.closeTo(res[0], 1, 1e-4);
    assert.closeTo(res[1], 0, 1e-4);
    assert.closeTo(res[2], 0, 1e-4);
  });

  it('should clamp out-of-gamut values to 0-1 range', () => {
    const res = func([-1, 2, -0.5]);
    assert.isTrue(res.every(val => val >= 0 && val <= 1));
  });

  it('should work when skip validation is true', () => {
    const res = func([0.95047, 1.0, 1.089057], true);
    assert.closeTo(res[0], 1, 1e-4);
    assert.closeTo(res[1], 1, 1e-4);
    assert.closeTo(res[2], 1, 1e-4);
  });

  it('should throw an error for invalid input when skip is false', () => {
    assert.throws(() => {
      func([0.5, 0.5]);
    });
    assert.throws(() => {
      func([0.5, 0.5, 0.5, 1]);
    });
  });
});

describe('transform xyz to rgb', () => {
  const func = transform.transformXyzToRgb;

  it('should transform xyz (0, 0, 0) to rgb (0, 0, 0)', () => {
    const res = func([0, 0, 0]);
    assert.deepEqual(res, [0, 0, 0]);
  });

  it('should transform D65 white point xyz to rgb (255, 255, 255)', () => {
    const res = func([0.95047, 1.0, 1.089057]);
    assert.deepEqual(res, [255, 255, 255]);
  });

  it('should transform pure red xyz to rgb (255, 0, 0)', () => {
    const res = func([0.412456, 0.212673, 0.019334]);
    assert.deepEqual(res, [255, 0, 0]);
  });

  it('should clamp out-of-gamut values to 0-255 range', () => {
    const res = func([-1, 2, -0.5]);
    assert.isTrue(res.every(val => val >= 0 && val <= 255));
  });

  it('should work when skip validation is true', () => {
    const res = func([0.95047, 1.0, 1.089057], true);
    assert.deepEqual(res, [255, 255, 255]);
  });

  it('should throw an error for invalid input when skip is false', () => {
    assert.throws(() => {
      func([0.5, 0.5]);
    });
    assert.throws(() => {
      func([0.5, 0.5, 0.5, 1]);
    });
  });
});

describe('transform xyz to xyz-d50', () => {
  const func = transform.transformXyzToXyzD50;

  it('should transform xyz (0, 0, 0) to xyz-d50 (0, 0, 0)', () => {
    const res = func([0, 0, 0]);
    assert.deepEqual(res, [0, 0, 0]);
  });

  it('should transform D65 white point xyz to D50 white point xyz', () => {
    const res = func([0.95047, 1.0, 1.089057]);
    assert.closeTo(res[0], 0.96422, 1e-4);
    assert.closeTo(res[1], 1.0, 1e-4);
    assert.closeTo(res[2], 0.8251, 1e-4);
  });

  it('should accept out-of-range or negative values without throwing', () => {
    const res = func([-0.5, 1.5, 0.2]);
    assert.isTrue(Array.isArray(res));
    assert.strictEqual(res.length, 3);
  });

  it('should throw an error for invalid array length', () => {
    assert.throws(() => {
      func([0.5, 0.5]);
    });
    assert.throws(() => {
      func([0.5, 0.5, 0.5, 1]);
    });
  });
});

describe('transform xyz to hsl', () => {
  const func = transform.transformXyzToHsl;

  it('should transform xyz (0, 0, 0) to hsl (0, 0, 0)', () => {
    const res = func([0, 0, 0]);
    assert.deepEqual(res, [0, 0, 0]);
  });

  it('should transform D65 white point xyz to hsl (0, 0, 100)', () => {
    const res = func([0.95047, 1.0, 1.089057]);
    assert.deepEqual(res, [0, 0, 100]);
  });

  it('should transform pure red xyz to hsl (0, 100, 50)', () => {
    const res = func([0.412456, 0.212673, 0.019334]);
    assert.closeTo(res[0], 0, 1e-4);
    assert.closeTo(res[1], 100, 1e-4);
    assert.closeTo(res[2], 50, 1e-4);
  });

  it('should work when skip validation is true', () => {
    const res = func([0, 0, 0], true);
    assert.deepEqual(res, [0, 0, 0]);
  });

  it('should throw an error for invalid input when skip is false', () => {
    assert.throws(() => {
      func([0.5, 0.5]);
    });
    assert.throws(() => {
      func([0.5, 0.5, 0.5, 1]);
    });
  });

  it('should set h = 0 when saturation is 0', () => {
    assert.deepEqual(func([0, 0, 0]), [0, 0, 0]);
    const whiteRes = func([0.95047, 1.0, 1.089057]);
    assert.strictEqual(whiteRes[0], 0);
    assert.strictEqual(whiteRes[1], 0);
    const grayXyz = [0.95047 * 0.214, 1.0 * 0.214, 1.089057 * 0.214];
    const grayRes = func(grayXyz);
    assert.strictEqual(grayRes[0], 0);
    assert.strictEqual(grayRes[1], 0);
  });

  it('should calculate hue correctly when Red is max', () => {
    const redXyz = [0.412456, 0.212673, 0.019334];
    const res = func(redXyz);
    assert.closeTo(res[0], 0, 1e-1);
    assert.closeTo(res[1], 100, 1e-1);
    assert.closeTo(res[2], 50, 1e-1);
  });

  it('should calculate hue correctly when Green is max', () => {
    const greenXyz = [0.35758, 0.715152, 0.119192];
    const res = func(greenXyz);
    assert.closeTo(res[0], 120, 1e-1);
    assert.closeTo(res[1], 100, 1e-1);
    assert.closeTo(res[2], 50, 1e-1);
  });

  it('should calculate hue correctly when Blue is max', () => {
    const blueXyz = [0.180437, 0.072175, 0.950304];
    const res = func(blueXyz);
    assert.closeTo(res[0], 240, 1e-1);
    assert.closeTo(res[1], 100, 1e-1);
    assert.closeTo(res[2], 50, 1e-1);
  });

  it('should handle negative hue calculation', () => {
    const roseXyz = [0.49289, 0.2488, 0.26851];
    const res = func(roseXyz);
    assert.isTrue(res[0] > 300 && res[0] < 360);
  });
});

describe('transform xyz to hwb', () => {
  const func = transform.transformXyzToHwb;

  it('should transform xyz (0, 0, 0) to hwb (0, 0, 100)', () => {
    const res = func([0, 0, 0]);
    assert.deepEqual(res, [0, 0, 100]);
  });

  it('should transform D65 white point xyz to hwb (0, 100, 0)', () => {
    const res = func([0.95047, 1.0, 1.089057]);
    assert.deepEqual(res, [0, 100, 0]);
  });

  it('should transform pure red xyz to hwb (0, 0, 0)', () => {
    const res = func([0.412456, 0.212673, 0.019334]);
    assert.closeTo(res[0], 0, 1e-4);
    assert.closeTo(res[1], 0, 1e-4);
    assert.closeTo(res[2], 0, 1e-4);
  });

  it('should work when skip validation is true', () => {
    const res = func([0, 0, 0], true);
    assert.deepEqual(res, [0, 0, 100]);
  });

  it('should throw an error for invalid input when skip is false', () => {
    assert.throws(() => {
      func([0.5, 0.5]);
    });
    assert.throws(() => {
      func([0.5, 0.5, 0.5, 1]);
    });
  });
});

describe('transform xyz to oklab', () => {
  const func = transform.transformXyzToOklab;

  it('should transform xyz (0, 0, 0) to oklab (0, 0, 0)', () => {
    const res = func([0, 0, 0]);
    assert.deepEqual(res, [0, 0, 0]);
  });

  it('should transform D65 white point xyz to oklab white (1, 0, 0)', () => {
    const res = func([0.95047, 1.0, 1.089057]);
    assert.closeTo(res[0], 1, 1e-4);
    assert.strictEqual(res[1], 0);
    assert.strictEqual(res[2], 0);
  });

  it('should transform pure red xyz to oklab correctly', () => {
    const res = func([0.412456, 0.212673, 0.019334]);
    assert.closeTo(res[0], 0.6279, 1e-3);
    assert.closeTo(res[1], 0.2249, 1e-3);
    assert.closeTo(res[2], 0.1258, 1e-3);
  });

  it('should work when skip validation is true', () => {
    const res = func([0, 0, 0], true);
    assert.deepEqual(res, [0, 0, 0]);
  });

  it('should throw an error for invalid input when skip is false', () => {
    assert.throws(() => {
      func([0.5, 0.5]);
    });
    assert.throws(() => {
      func([0.5, 0.5, 0.5, 1]);
    });
  });
});

describe('transform xyz to oklch', () => {
  const func = transform.transformXyzToOklch;

  it('should transform xyz (0, 0, 0) to oklch (0, 0, 0)', () => {
    const res = func([0, 0, 0]);
    assert.deepEqual(res, [0, 0, 0]);
  });

  it('should transform D65 white point xyz to oklch white (1, 0, 0)', () => {
    const res = func([0.95047, 1.0, 1.089057]);
    assert.closeTo(res[0], 1, 1e-4);
    assert.strictEqual(res[1], 0);
    assert.strictEqual(res[2], 0);
  });

  it('should transform pure red xyz to oklch correctly', () => {
    const res = func([0.412456, 0.212673, 0.019334]);
    assert.closeTo(res[0], 0.6279, 1e-3);
    assert.closeTo(res[1], 0.2576, 1e-3);
    assert.closeTo(res[2], 29.23, 1e-1);
  });

  it('should work when skip validation is true', () => {
    const res = func([0, 0, 0], true);
    assert.deepEqual(res, [0, 0, 0]);
  });

  it('should throw an error for invalid input when skip is false', () => {
    assert.throws(() => {
      func([0.5, 0.5]);
    });
    assert.throws(() => {
      func([0.5, 0.5, 0.5, 1]);
    });
  });

  it('should set h = 0 when chroma is effectively zero', () => {
    const zeroRes = func([0, 0, 0]);
    assert.strictEqual(zeroRes[1], 0);
    assert.strictEqual(zeroRes[2], 0);
  });

  it('should set h = 0 when chroma is non-zero but rounds to 0', () => {
    const x = 0.95047 * 0.2;
    const y = 1.0 * 0.2;
    const z = 1.089057 * 0.2;
    const res = func([x, y, z]);
    assert.isTrue(res[0] > 0 && res[0] < 1);
    assert.isTrue(res[1] > 0 && res[1] < 1e-4);
    assert.strictEqual(res[2], 0);
  });

  it('should calculate positive hue when b >= 0', () => {
    const greenXyz = [0.35758, 0.715152, 0.119192];
    const res = func(greenXyz);
    assert.isTrue(res[1] > 0);
    assert.isTrue(res[2] >= 0 && res[2] <= 180);
  });

  it('should normalize negative hue by adding 360', () => {
    const magentaXyz = [0.592894, 0.284848, 0.969638];
    const res = func(magentaXyz);
    assert.isTrue(res[1] > 0);
    assert.isTrue(res[2] > 270 && res[2] < 360);
  });
});

describe('transform xyz-d50 to srgb', () => {
  const func = transform.transformXyzD50ToSrgb;

  it('should transform xyz-d50 (0, 0, 0) to rgb (0, 0, 0)', () => {
    const res = func([0, 0, 0]);
    assert.closeTo(res[0], 0, 1e-3);
    assert.closeTo(res[1], 0, 1e-3);
    assert.closeTo(res[2], 0, 1e-3);
  });

  it('should transform D50 white point xyz to rgb (1, 1, 1)', () => {
    const res = func([0.96422, 1.0, 0.8251]);
    assert.closeTo(res[0], 1, 1e-3);
    assert.closeTo(res[1], 1, 1e-3);
    assert.closeTo(res[2], 1, 1e-3);
  });

  it('should transform red D50 xyz to rgb (1, 0, 0)', () => {
    const res = func([0.43607, 0.2225, 0.01393]);
    assert.closeTo(res[0], 1, 1e-3);
    assert.closeTo(res[1], 0, 1e-3);
    assert.closeTo(res[2], 0, 1e-3);
  });

  it('should work when skip validation is true', () => {
    const res = func([0, 0, 0], true);
    assert.closeTo(res[0], 0, 1e-3);
    assert.closeTo(res[1], 0, 1e-3);
    assert.closeTo(res[2], 0, 1e-3);
  });

  it('should throw an error for invalid input when skip is false', () => {
    assert.throws(() => {
      func([0.5, 0.5]);
    });
    assert.throws(() => {
      func([0.5, 0.5, 0.5, 1]);
    });
  });
});

describe('transform xyz-d50 to rgb', () => {
  const func = transform.transformXyzD50ToRgb;

  it('should transform xyz-d50 (0, 0, 0) to rgb (0, 0, 0)', () => {
    const res = func([0, 0, 0]);
    assert.deepEqual(res, [0, 0, 0]);
  });

  it('should transform D50 white point xyz to rgb (255, 255, 255)', () => {
    const res = func([0.96422, 1.0, 0.8251]);
    assert.deepEqual(res, [255, 255, 255]);
  });

  it('should transform pure red D50 xyz to rgb (255, 0, 0)', () => {
    const res = func([0.43607, 0.2225, 0.01393]);
    assert.deepEqual(res, [255, 0, 0]);
  });

  it('should work when skip validation is true', () => {
    const res = func([0, 0, 0], true);
    assert.deepEqual(res, [0, 0, 0]);
  });

  it('should throw an error for invalid input when skip is false', () => {
    assert.throws(() => {
      func([0.5, 0.5]);
    });
    assert.throws(() => {
      func([0.5, 0.5, 0.5, 1]);
    });
  });
});

describe('transform lab to xyz-d50', () => {
  const func = transform.transformLabToXyzD50;

  it('should transform lab (0, 0, 0) to xyz-d50 (0, 0, 0)', () => {
    const res = func([0, 0, 0]);
    assert.deepEqual(res, [0, 0, 0]);
  });

  it('should transform lab white (100, 0, 0) to D50 white point xyz', () => {
    const res = func([100, 0, 0]);
    assert.closeTo(res[0], 0.96422, 1e-4);
    assert.closeTo(res[1], 1.0, 1e-4);
    assert.closeTo(res[2], 0.8251, 1e-4);
  });

  it('should transform pure red lab to D50 xyz correctly', () => {
    const res = func([54.291, 80.803, 69.885]);
    assert.closeTo(res[0], 0.43607, 1e-3);
    assert.closeTo(res[1], 0.2225, 1e-3);
    assert.closeTo(res[2], 0.01393, 1e-3);
  });

  it('should handle values below linear thresholds (l <= 8, powFa/powFb <= LAB_EPSILON)', () => {
    const res = func([5, -50, 50]);
    assert.isArray(res);
    assert.strictEqual(res.length, 3);
    assert.closeTo(res[1], 5 / (24389 / 27), 1e-5);
  });

  it('should work when skip validation is true', () => {
    const res = func([100, 0, 0], true);
    assert.closeTo(res[0], 0.96422, 1e-4);
    assert.closeTo(res[1], 1.0, 1e-4);
    assert.closeTo(res[2], 0.8251, 1e-4);
  });

  it('should throw an error for invalid input when skip is false', () => {
    assert.throws(() => {
      func([50, 0]);
    });
    assert.throws(() => {
      func([50, 0, 0, 1]);
    });
  });
});

describe('transform lch to xyz-d50', () => {
  const func = transform.transformLchToXyzD50;

  it('should transform lch (0, 0, 0) to xyz-d50 (0, 0, 0)', () => {
    const res = func([0, 0, 0]);
    assert.deepEqual(res, [0, 0, 0]);
  });

  it('should transform lch white (100, 0, 0) to D50 white point xyz', () => {
    const res = func([100, 0, 0]);
    assert.closeTo(res[0], 0.96422, 1e-4);
    assert.closeTo(res[1], 1.0, 1e-4);
    assert.closeTo(res[2], 0.8251, 1e-4);
  });

  it('should transform pure red lch to D50 xyz correctly', () => {
    const res = func([54.291, 106.832, 40.85]);
    assert.closeTo(res[0], 0.43607, 1e-3);
    assert.closeTo(res[1], 0.2225, 1e-3);
    assert.closeTo(res[2], 0.01393, 1e-3);
  });

  it('should work when skip validation is true', () => {
    const res = func([100, 0, 0], true);
    assert.closeTo(res[0], 0.96422, 1e-4);
    assert.closeTo(res[1], 1.0, 1e-4);
    assert.closeTo(res[2], 0.8251, 1e-4);
  });

  it('should throw an error for invalid input when skip is false', () => {
    assert.throws(() => {
      func([50, 20]);
    });
    assert.throws(() => {
      func([50, 20, 180, 1]);
    });
  });
});

describe('transform oklab to xyz', () => {
  const func = transform.transformOklabToXyz;

  it('should transform oklab (0, 0, 0) to xyz (0, 0, 0)', () => {
    const res = func([0, 0, 0]);
    assert.deepEqual(res, [0, 0, 0]);
  });

  it('should transform oklab white (1, 0, 0) to D65 white point xyz', () => {
    const res = func([1, 0, 0]);
    assert.closeTo(res[0], 0.95047, 1e-3);
    assert.closeTo(res[1], 1.0, 1e-3);
    assert.closeTo(res[2], 1.089057, 1e-3);
  });

  it('should transform pure red oklab to D65 xyz correctly', () => {
    const res = func([0.6279, 0.2249, 0.1258]);
    assert.closeTo(res[0], 0.412456, 1e-3);
    assert.closeTo(res[1], 0.212673, 1e-3);
    assert.closeTo(res[2], 0.019334, 1e-3);
  });

  it('should work when skip validation is true', () => {
    const res = func([0, 0, 0], true);
    assert.deepEqual(res, [0, 0, 0]);
  });

  it('should throw an error for invalid input when skip is false', () => {
    assert.throws(() => {
      func([0.5, 0]);
    });
    assert.throws(() => {
      func([0.5, 0, 0, 1]);
    });
  });
});

describe('transform oklch to xyz', () => {
  const func = transform.transformOklchToXyz;

  it('should transform oklch (0, 0, 0) to xyz (0, 0, 0)', () => {
    const res = func([0, 0, 0]);
    assert.deepEqual(res, [0, 0, 0]);
  });

  it('should transform oklch white (1, 0, 0) to D65 white point xyz', () => {
    const res = func([1, 0, 0]);
    assert.closeTo(res[0], 0.95047, 1e-3);
    assert.closeTo(res[1], 1.0, 1e-3);
    assert.closeTo(res[2], 1.089057, 1e-3);
  });

  it('should transform pure red oklch to D65 xyz correctly', () => {
    const res = func([0.6279, 0.2576, 29.23]);
    assert.closeTo(res[0], 0.412456, 1e-3);
    assert.closeTo(res[1], 0.212673, 1e-3);
    assert.closeTo(res[2], 0.019334, 1e-3);
  });

  it('should work when skip validation is true', () => {
    const res = func([0, 0, 0], true);
    assert.deepEqual(res, [0, 0, 0]);
  });

  it('should throw an error for invalid input when skip is false', () => {
    assert.throws(() => {
      func([0.5, 0.1]);
    });
    assert.throws(() => {
      func([0.5, 0.1, 180, 1]);
    });
  });
});

describe('transform xyz-d50 to lab', () => {
  const func = transform.transformXyzD50ToLab;

  it('should transform xyz-d50 (0, 0, 0) to lab (0, 0, 0)', () => {
    const res = func([0, 0, 0]);
    assert.deepEqual(res, [0, 0, 0]);
  });

  it('should transform D50 white point xyz to lab white (100, 0, 0)', () => {
    const res = func([0.96422, 1.0, 0.8251]);
    assert.closeTo(res[0], 100, 1e-4);
    assert.strictEqual(res[1], 0);
    assert.strictEqual(res[2], 0);
  });

  it('should transform pure red D50 xyz to lab correctly', () => {
    const res = func([0.43607, 0.2225, 0.01393]);
    assert.closeTo(res[0], 54.291, 1e-3);
    assert.closeTo(res[1], 80.803, 1e-3);
    assert.closeTo(res[2], 69.885, 1e-3);
  });

  it('should work when skip validation is true', () => {
    const res = func([0, 0, 0], true);
    assert.deepEqual(res, [0, 0, 0]);
  });

  it('should throw an error for invalid input when skip is false', () => {
    assert.throws(() => {
      func([0.5, 0.5]);
    });
    assert.throws(() => {
      func([0.5, 0.5, 0.5, 1]);
    });
  });
});

describe('transform xyz-d50 to lch', () => {
  const func = transform.transformXyzD50ToLch;

  it('should transform xyz-d50 (0, 0, 0) to lch (0, 0, 0)', () => {
    const res = func([0, 0, 0]);
    assert.deepEqual(res, [0, 0, 0]);
  });

  it('should transform D50 white point xyz to lch white (100, 0, 0)', () => {
    const res = func([0.96422, 1.0, 0.8251]);
    assert.closeTo(res[0], 100, 1e-4);
    assert.strictEqual(res[1], 0);
    assert.strictEqual(res[2], 0);
  });

  it('should transform pure red D50 xyz to lch correctly', () => {
    const res = func([0.43607, 0.2225, 0.01393]);
    assert.closeTo(res[0], 54.291, 1e-3);
    assert.closeTo(res[1], 106.832, 1e-3);
    assert.closeTo(res[2], 40.85, 1e-1);
  });

  it('should work when skip validation is true', () => {
    const res = func([0, 0, 0], true);
    assert.deepEqual(res, [0, 0, 0]);
  });

  it('should throw an error for invalid input when skip is false', () => {
    assert.throws(() => {
      func([0.5, 0.5]);
    });
    assert.throws(() => {
      func([0.5, 0.5, 0.5, 1]);
    });
  });

  it('should normalize negative hue by adding 360 when b < 0 and a > 0', () => {
    const magentaD50Xyz = [0.49289, 0.2488, 0.26851];
    const res = func(magentaD50Xyz);
    assert.isTrue(res[1] > 0);
    assert.isTrue(res[2] > 270 && res[2] < 360);
  });
});

describe('transform linear p3 to p3', () => {
  const func = transform.transformLinearP3ToP3;

  it('should transform linear p3 (0, 0, 0) to p3 (0, 0, 0)', () => {
    const res = func([0, 0, 0]);
    assert.deepEqual(res, [0, 0, 0]);
  });

  it('should transform linear p3 (1, 1, 1) to p3 (1, 1, 1)', () => {
    const res = func([1, 1, 1]);
    assert.closeTo(res[0], 1, 1e-4);
    assert.closeTo(res[1], 1, 1e-4);
    assert.closeTo(res[2], 1, 1e-4);
  });

  it('should handle values below and above the gamma threshold correctly', () => {
    const lowVal = 0.001;
    const highVal = 0.2;
    const res = func([lowVal, highVal, 0]);
    // lowVal * 12.92 ≈ 0.01292
    assert.closeTo(res[0], lowVal * 12.92, 1e-4);
    // (0.2 ^ (1/2.4) * 1.055 - 0.055) ≈ 0.48496
    const expectedHigh = Math.pow(highVal, 1 / 2.4) * 1.055 - 0.055;
    assert.closeTo(res[1], expectedHigh, 1e-4);
    assert.strictEqual(res[2], 0);
  });

  it('should throw an error for invalid array length or values out of range', () => {
    assert.throws(() => {
      func([1.5, 0, 0]);
    });

    assert.throws(() => {
      func([0.5, 0.5, 0.5, 1]);
    });
  });
});

describe('transform xyz to display p3', () => {
  const func = transform.transformXyzToDisplayP3;

  it('should transform xyz (0, 0, 0) to display p3 (0, 0, 0)', () => {
    const res = func([0, 0, 0]);
    assert.deepEqual(res, [0, 0, 0]);
  });

  it('should transform D65 white point xyz to display p3 (1, 1, 1)', () => {
    const res = func([0.95047, 1.0, 1.089057]);
    assert.closeTo(res[0], 1, 1e-4);
    assert.closeTo(res[1], 1, 1e-4);
    assert.closeTo(res[2], 1, 1e-4);
  });

  it('should clamp out-of-gamut values to 0-1 range', () => {
    const res = func([-1, 2, -0.5]);
    assert.isTrue(res.every(val => val >= 0 && val <= 1));
  });

  it('should work when skip validation is true', () => {
    const res = func([0, 0, 0], true);
    assert.deepEqual(res, [0, 0, 0]);
  });

  it('should throw an error for invalid input when skip is false', () => {
    assert.throws(() => {
      func([0.5, 0.5]);
    });
    assert.throws(() => {
      func([0.5, 0.5, 0.5, 1]);
    });
  });
});

describe('transform xyz to linear p3', () => {
  const func = transform.transformXyzToLinearP3;

  it('should transform xyz (0, 0, 0) to linear p3 (0, 0, 0)', () => {
    const res = func([0, 0, 0]);
    assert.deepEqual(res, [0, 0, 0]);
  });

  it('should transform D65 white point xyz to linear p3 (1, 1, 1)', () => {
    const res = func([0.95047, 1.0, 1.089057]);
    assert.closeTo(res[0], 1, 1e-4);
    assert.closeTo(res[1], 1, 1e-4);
    assert.closeTo(res[2], 1, 1e-4);
  });

  it('should work when skip validation is true', () => {
    const res = func([0, 0, 0], true);
    assert.deepEqual(res, [0, 0, 0]);
  });

  it('should throw an error for invalid input when skip is false', () => {
    assert.throws(() => {
      func([0.5, 0.5]);
    });
    assert.throws(() => {
      func([0.5, 0.5, 0.5, 1]);
    });
  });
});

describe('transform linear a98 to a98', () => {
  const func = transform.transformLinearA98ToA98;

  it('should transform linear a98 (0, 0, 0) to a98 (0, 0, 0)', () => {
    const res = func([0, 0, 0]);
    assert.deepEqual(res, [0, 0, 0]);
  });

  it('should transform linear a98 (1, 1, 1) to a98 (1, 1, 1)', () => {
    const res = func([1, 1, 1]);
    assert.closeTo(res[0], 1, 1e-4);
    assert.closeTo(res[1], 1, 1e-4);
    assert.closeTo(res[2], 1, 1e-4);
  });

  it('should apply gamma correction correctly for intermediate values', () => {
    const val = 0.2;
    const res = func([val, val, val]);
    const GAMMA = 563 / 256;
    const expected = Math.pow(val, 1 / GAMMA);
    assert.closeTo(res[0], expected, 1e-4);
    assert.closeTo(res[1], expected, 1e-4);
    assert.closeTo(res[2], expected, 1e-4);
  });

  it('should throw an error for invalid array length or values out of range', () => {
    assert.throws(() => {
      func([1.5, 0, 0]);
    });

    assert.throws(() => {
      func([0.5, 0.5, 0.5, 1]);
    });
  });
});

describe('transform xyz to a98 rgb', () => {
  const func = transform.transformXyzToA98Rgb;

  it('should transform xyz (0, 0, 0) to a98 rgb (0, 0, 0)', () => {
    const res = func([0, 0, 0]);
    assert.deepEqual(res, [0, 0, 0]);
  });

  it('should transform D65 white point xyz to a98 rgb (1, 1, 1)', () => {
    const res = func([0.95047, 1.0, 1.089057]);
    assert.closeTo(res[0], 1, 1e-4);
    assert.closeTo(res[1], 1, 1e-4);
    assert.closeTo(res[2], 1, 1e-4);
  });

  it('should clamp out-of-gamut values to 0-1 range', () => {
    const res = func([-1, 2, -0.5]);
    assert.isTrue(res.every(val => val >= 0 && val <= 1));
  });

  it('should work when skip validation is true', () => {
    const res = func([0, 0, 0], true);
    assert.deepEqual(res, [0, 0, 0]);
  });

  it('should throw an error for invalid input when skip is false', () => {
    assert.throws(() => {
      func([0.5, 0.5]);
    });
    assert.throws(() => {
      func([0.5, 0.5, 0.5, 1]);
    });
  });
});

describe('transform linear rec2020 to rec2020', () => {
  const func = transform.transformLinearRec2020ToRec2020;

  it('should transform linear rec2020 (0, 0, 0) to rec2020 (0, 0, 0)', () => {
    const res = func([0, 0, 0]);
    assert.deepEqual(res, [0, 0, 0]);
  });

  it('should transform linear rec2020 (1, 1, 1) to rec2020 (1, 1, 1)', () => {
    const res = func([1, 1, 1]);
    assert.closeTo(res[0], 1, 1e-4);
    assert.closeTo(res[1], 1, 1e-4);
    assert.closeTo(res[2], 1, 1e-4);
  });

  it('should apply linear transformation when value is below the threshold', () => {
    const val = 0.05;
    const res = func([val, val, val]);
    const expected = val * 4.5;
    assert.closeTo(res[0], expected, 1e-4);
    assert.closeTo(res[1], expected, 1e-4);
    assert.closeTo(res[2], expected, 1e-4);
  });

  it('should apply power curve transformation when value is above or equal to the threshold', () => {
    const ALPHA = 1.09929682680944;
    const val = 0.5;
    const res = func([val, val, val]);
    const expected = ALPHA * Math.pow(val, 0.45) - (ALPHA - 1);
    assert.closeTo(res[0], expected, 1e-4);
    assert.closeTo(res[1], expected, 1e-4);
    assert.closeTo(res[2], expected, 1e-4);
  });

  it('should throw an error for invalid input or array length', () => {
    assert.throws(() => {
      func([1.5, 0, 0]);
    });
    assert.throws(() => {
      func([0.5, 0.5]);
    });
  });
});

describe('transform xyz to rec2020', () => {
  const func = transform.transformXyzToRec2020;

  it('should transform xyz (0, 0, 0) to rec2020 (0, 0, 0)', () => {
    const res = func([0, 0, 0]);
    assert.deepEqual(res, [0, 0, 0]);
  });

  it('should transform D65 white point xyz to rec2020 (1, 1, 1)', () => {
    const res = func([0.95047, 1.0, 1.089057]);
    assert.closeTo(res[0], 1, 1e-4);
    assert.closeTo(res[1], 1, 1e-4);
    assert.closeTo(res[2], 1, 1e-4);
  });

  it('should clamp out-of-gamut values to 0-1 range', () => {
    const res = func([-1, 2, -0.5]);
    assert.isTrue(res.every(val => val >= 0 && val <= 1));
  });

  it('should work when skip validation is true', () => {
    const res = func([0, 0, 0], true);
    assert.deepEqual(res, [0, 0, 0]);
  });

  it('should throw an error for invalid input when skip is false', () => {
    assert.throws(() => {
      func([0.5, 0.5]);
    });
    assert.throws(() => {
      func([0.5, 0.5, 0.5, 1]);
    });
  });
});

describe('transform linear prophoto to prophoto', () => {
  const func = transform.transformLinearProphotoToProphoto;

  it('should transform linear prophoto (0, 0, 0) to prophoto (0, 0, 0)', () => {
    const res = func([0, 0, 0]);
    assert.deepEqual(res, [0, 0, 0]);
  });

  it('should transform linear prophoto (1, 1, 1) to prophoto (1, 1, 1)', () => {
    const res = func([1, 1, 1]);
    assert.closeTo(res[0], 1, 1e-4);
    assert.closeTo(res[1], 1, 1e-4);
    assert.closeTo(res[2], 1, 1e-4);
  });

  it('should apply linear transformation when value is below the threshold', () => {
    const HEX = 16;
    const val = 0.001; // < 1 / 512
    const res = func([val, val, val]);
    const expected = val * HEX;
    assert.closeTo(res[0], expected, 1e-4);
    assert.closeTo(res[1], expected, 1e-4);
    assert.closeTo(res[2], expected, 1e-4);
  });

  it('should apply gamma correction when value is above or equal to the threshold', () => {
    const GAMMA = 1.8;
    const val = 0.5;
    const res = func([val, val, val]);
    const expected = Math.pow(val, 1 / GAMMA);
    assert.closeTo(res[0], expected, 1e-4);
    assert.closeTo(res[1], expected, 1e-4);
    assert.closeTo(res[2], expected, 1e-4);
  });

  it('should throw an error for invalid input or array length', () => {
    assert.throws(() => {
      func([1.5, 0, 0]);
    });
    assert.throws(() => {
      func([0.5, 0.5]);
    });
  });
});

describe('transform xyz-d50 to prophoto rgb', () => {
  const func = transform.transformXyzD50ToProphotoRgb;

  it('should transform xyz (0, 0, 0) to prophoto rgb (0, 0, 0)', () => {
    const res = func([0, 0, 0]);
    assert.deepEqual(res, [0, 0, 0]);
  });

  it('should transform white point xyz to prophoto rgb (1, 1, 1)', () => {
    const d50White: [number, number, number] = [
      0.7977666449006423 + 0.13518129740053308 + 0.0313477341283922,
      0.2880748288194013 + 0.711835234241873 + 0.00008993693872564,
      0.8251046025104602
    ];
    const res = func(d50White);
    assert.closeTo(res[0], 1, 1e-4);
    assert.closeTo(res[1], 1, 1e-4);
    assert.closeTo(res[2], 1, 1e-4);
  });

  it('should clamp out-of-gamut values to 0-1 range', () => {
    const res = func([-1, 2, -0.5]);
    assert.isTrue(res.every(val => val >= 0 && val <= 1));
  });

  it('should work when skip validation is true', () => {
    const res = func([0, 0, 0], true);
    assert.deepEqual(res, [0, 0, 0]);
  });

  it('should throw an error for invalid input when skip is false', () => {
    assert.throws(() => {
      func([0.5, 0.5]);
    });
    assert.throws(() => {
      func([0.5, 0.5, 0.5, 1]);
    });
  });
});

describe('transform color function channels to xyz', () => {
  const func = transform.transformColorFunctionChannelsToXyz;

  it('should convert srgb channels to xyz-d65 and xyz-d50', () => {
    const resD65 = func(['srgb', 1, 0, 0, 1]);
    assert.isArray(resD65);
    assert.closeTo(resD65![0], 0.412456, 1e-4);
    assert.closeTo(resD65![1], 0.212673, 1e-4);
    assert.closeTo(resD65![2], 0.019334, 1e-4);

    const resD50 = func(['srgb', 1, 0, 0, 1], { d50: true });
    assert.isArray(resD50);
    assert.closeTo(resD50![0], 0.43607, 1e-4);
    assert.closeTo(resD50![1], 0.2225, 1e-4);
    assert.closeTo(resD50![2], 0.01393, 1e-4);
  });

  it('should convert srgb-linear channels to xyz-d65 and xyz-d50', () => {
    const resD65 = func(['srgb-linear', 0.5, 0.5, 0.5, 1]);
    assert.isArray(resD65);
    assert.strictEqual(resD65!.length, 3);

    const resD50 = func(['srgb-linear', 0.5, 0.5, 0.5, 1], { d50: true });
    assert.isArray(resD50);
    assert.strictEqual(resD50!.length, 3);
  });

  it('should convert display-p3 channels to xyz-d65 and xyz-d50', () => {
    const resD65 = func(['display-p3', 1, 0, 0, 1]);
    assert.isArray(resD65);
    assert.strictEqual(resD65!.length, 3);

    const resD50 = func(['display-p3', 1, 0, 0, 1], { d50: true });
    assert.isArray(resD50);
    assert.strictEqual(resD50!.length, 3);
  });

  it('should convert display-p3-linear channels to xyz-d65 and xyz-d50', () => {
    const resD65 = func(['display-p3-linear', 0.5, 0.5, 0.5, 1]);
    assert.isArray(resD65);
    assert.strictEqual(resD65!.length, 3);

    const resD50 = func(['display-p3-linear', 0.5, 0.5, 0.5, 1], { d50: true });
    assert.isArray(resD50);
    assert.strictEqual(resD50!.length, 3);
  });

  it('should convert rec2020 channels testing both linear and power curve branches', () => {
    const resLinear = func(['rec2020', 0.05, 0.05, 0.05, 1]);
    assert.isArray(resLinear);
    assert.strictEqual(resLinear!.length, 3);

    const resPower = func(['rec2020', 0.5, 0.5, 0.5, 1], { d50: true });
    assert.isArray(resPower);
    assert.strictEqual(resPower!.length, 3);
  });

  it('should apply linear division when rec2020 channel is below threshold', () => {
    const BETA = 0.018053968510807;
    const COEF = 4.5 * BETA;
    const c = 0.01;
    assert.isBelow(c, COEF);
    const res = func(['rec2020', c, c, c, 1]);
    assert.isArray(res);
    assert.strictEqual(res!.length, 3);
    const expectedCl = c / 4.5;
    const expectedX = (0.636958 + 0.144617 + 0.168881) * expectedCl;
    assert.closeTo(res![0], expectedX, 1e-4);
  });

  it('should convert a98-rgb channels to xyz-d65 and xyz-d50', () => {
    const resD65 = func(['a98-rgb', 0.8, 0.2, 0.1, 1]);
    assert.isArray(resD65);
    assert.strictEqual(resD65!.length, 3);

    const resD50 = func(['a98-rgb', 0.8, 0.2, 0.1, 1], { d50: true });
    assert.isArray(resD50);
    assert.strictEqual(resD50!.length, 3);
  });

  it('should convert prophoto-rgb channels testing both threshold branches and d50 option', () => {
    const resLinear = func(['prophoto-rgb', 0.01, 0.01, 0.01, 1]);
    assert.isArray(resLinear);
    assert.strictEqual(resLinear!.length, 3);

    const resPowerD50 = func(['prophoto-rgb', 0.5, 0.5, 0.5, 1], { d50: true });
    assert.isArray(resPowerD50);
    assert.strictEqual(resPowerD50!.length, 3);
  });

  it('should handle xyz, xyz-d65, and xyz-d50 color spaces with and without d50 option', () => {
    const xyzD65 = func(['xyz', 0.2, 0.3, 0.4, 1]);
    assert.deepStrictEqual(xyzD65, [0.2, 0.3, 0.4]);

    const xyzD65ToD50 = func(['xyz-d65', 0.2, 0.3, 0.4, 1], { d50: true });
    assert.isArray(xyzD65ToD50);
    assert.strictEqual(xyzD65ToD50!.length, 3);

    const xyzD50ToD65 = func(['xyz-d50', 0.2, 0.3, 0.4, 1]);
    assert.isArray(xyzD50ToD65);
    assert.strictEqual(xyzD50ToD65!.length, 3);

    const xyzD50Keep = func(['xyz-d50', 0.2, 0.3, 0.4, 1], { d50: true });
    assert.deepStrictEqual(xyzD50Keep, [0.2, 0.3, 0.4]);
  });

  it('should treat NaN channel values as 0', () => {
    const res = func(['xyz', NaN, NaN, NaN, 1]);
    assert.deepStrictEqual(res, [0, 0, 0]);
  });

  it('should return null for unsupported color spaces', () => {
    assert.isNull(func(['lab', 50, 0, 0, 1] as any));
    assert.isNull(func(['unknown' as any, 0, 0, 0, 1]));
  });
});

describe('transform color value channels to xyz', () => {
  const func = transform.transformColorValueChannelsToXyz;

  it('should convert rgb channels to xyz-d65 and xyz-d50', () => {
    const resD65 = func(['rgb', 255, 0, 0, 1]);
    assert.isArray(resD65);
    assert.closeTo(resD65![0], 0.412456, 1e-4);
    assert.closeTo(resD65![1], 0.212673, 1e-4);
    assert.closeTo(resD65![2], 0.019334, 1e-4);

    const resD50 = func(['rgb', 255, 0, 0, 1], { d50: true });
    assert.isArray(resD50);
    assert.closeTo(resD50![0], 0.43607, 1e-4);
    assert.closeTo(resD50![1], 0.2225, 1e-4);
    assert.closeTo(resD50![2], 0.01393, 1e-4);
  });

  it('should convert hsl channels to xyz-d65 and xyz-d50', () => {
    const resD65 = func(['hsl', 0, 100, 50, 1]);
    assert.isArray(resD65);
    assert.closeTo(resD65![0], 0.412456, 1e-4);
    assert.closeTo(resD65![1], 0.212673, 1e-4);
    assert.closeTo(resD65![2], 0.019334, 1e-4);

    const resD50 = func(['hsl', 0, 100, 50, 1], { d50: true });
    assert.isArray(resD50);
    assert.closeTo(resD50![0], 0.43607, 1e-4);
    assert.closeTo(resD50![1], 0.2225, 1e-4);
    assert.closeTo(resD50![2], 0.01393, 1e-4);
  });

  it('should convert hwb channels to xyz-d65 and xyz-d50', () => {
    const resD65 = func(['hwb', 0, 0, 0, 1]);
    assert.isArray(resD65);
    assert.closeTo(resD65![0], 0.412456, 1e-4);
    assert.closeTo(resD65![1], 0.212673, 1e-4);
    assert.closeTo(resD65![2], 0.019334, 1e-4);

    const resD50 = func(['hwb', 0, 0, 0, 1], { d50: true });
    assert.isArray(resD50);
    assert.closeTo(resD50![0], 0.43607, 1e-4);
    assert.closeTo(resD50![1], 0.2225, 1e-4);
    assert.closeTo(resD50![2], 0.01393, 1e-4);
  });

  it('should normalize hwb grayscale when wh + bk >= 100%', () => {
    const resD65 = func(['hwb', 0, 100, 0, 1]);
    assert.isArray(resD65);
    assert.closeTo(resD65![0], 0.95047, 1e-4);
    assert.closeTo(resD65![1], 1.0, 1e-4);
    assert.closeTo(resD65![2], 1.089057, 1e-4);

    const resD50 = func(['hwb', 0, 100, 0, 1], { d50: true });
    assert.isArray(resD50);
    assert.closeTo(resD50![0], 0.96422, 1e-4);
    assert.closeTo(resD50![1], 1.0, 1e-4);
    assert.closeTo(resD50![2], 0.8251, 1e-4);
  });

  it('should convert lab channels to xyz-d65 and xyz-d50', () => {
    const resD65 = func(['lab', 54.291, 80.803, 69.885, 1]);
    assert.isArray(resD65);
    assert.closeTo(resD65![0], 0.412456, 1e-3);
    assert.closeTo(resD65![1], 0.212673, 1e-3);
    assert.closeTo(resD65![2], 0.019334, 1e-3);

    const resD50 = func(['lab', 54.291, 80.803, 69.885, 1], { d50: true });
    assert.isArray(resD50);
    assert.closeTo(resD50![0], 0.43607, 1e-3);
    assert.closeTo(resD50![1], 0.2225, 1e-3);
    assert.closeTo(resD50![2], 0.01393, 1e-3);
  });

  it('should convert lch channels to xyz-d65 and xyz-d50', () => {
    const resD65 = func(['lch', 54.291, 106.832, 40.85, 1]);
    assert.isArray(resD65);
    assert.closeTo(resD65![0], 0.412456, 1e-3);
    assert.closeTo(resD65![1], 0.212673, 1e-3);
    assert.closeTo(resD65![2], 0.019334, 1e-3);

    const resD50 = func(['lch', 54.291, 106.832, 40.85, 1], { d50: true });
    assert.isArray(resD50);
    assert.closeTo(resD50![0], 0.43607, 1e-3);
    assert.closeTo(resD50![1], 0.2225, 1e-3);
    assert.closeTo(resD50![2], 0.01393, 1e-3);
  });

  it('should convert oklab channels to xyz-d65 and xyz-d50', () => {
    const resD65 = func(['oklab', 0.6279, 0.2249, 0.1258, 1]);
    assert.isArray(resD65);
    assert.closeTo(resD65![0], 0.412456, 1e-3);
    assert.closeTo(resD65![1], 0.212673, 1e-3);
    assert.closeTo(resD65![2], 0.019334, 1e-3);

    const resD50 = func(['oklab', 0.6279, 0.2249, 0.1258, 1], { d50: true });
    assert.isArray(resD50);
    assert.closeTo(resD50![0], 0.43607, 1e-3);
    assert.closeTo(resD50![1], 0.2225, 1e-3);
    assert.closeTo(resD50![2], 0.01393, 1e-3);
  });

  it('should convert oklch channels to xyz-d65 and xyz-d50', () => {
    const resD65 = func(['oklch', 0.6279, 0.2576, 29.23, 1]);
    assert.isArray(resD65);
    assert.closeTo(resD65![0], 0.412456, 1e-3);
    assert.closeTo(resD65![1], 0.212673, 1e-3);
    assert.closeTo(resD65![2], 0.019334, 1e-3);

    const resD50 = func(['oklch', 0.6279, 0.2576, 29.23, 1], { d50: true });
    assert.isArray(resD50);
    assert.closeTo(resD50![0], 0.43607, 1e-3);
    assert.closeTo(resD50![1], 0.2225, 1e-3);
    assert.closeTo(resD50![2], 0.01393, 1e-3);
  });

  it('should delegate color() spaces to transformColorFunctionChannelsToXyz', () => {
    const resSrgb = func(['srgb', 1, 0, 0, 1]);
    assert.isArray(resSrgb);
    assert.closeTo(resSrgb![0], 0.412456, 1e-4);

    const resP3 = func(['display-p3', 1, 0, 0, 1], { d50: true });
    assert.isArray(resP3);
    assert.strictEqual(resP3!.length, 3);
  });

  it('should treat NaN channel values as 0', () => {
    const res = func(['rgb', NaN, NaN, NaN, 1]);
    assert.deepStrictEqual(res, [0, 0, 0]);
  });

  it('should return null for unsupported color spaces', () => {
    assert.isNull(func(['unknown' as any, 0, 0, 0, 1]));
  });
});

describe('color function round-trip (to XYZ -> from XYZ)', () => {
  const toXyz = transform.transformColorFunctionChannelsToXyz;

  it('should round-trip srgb accurately including linear threshold', () => {
    const samples: [number, number, number][] = [
      [0, 0, 0],
      [0.02, 0.04, 0.04045],
      [0.2, 0.5, 0.8],
      [1, 1, 1]
    ];
    for (const input of samples) {
      const xyz = toXyz(['srgb', ...input, 1]);
      assert.isNotNull(xyz);
      const output = transform.transformXyzToSrgb(xyz!);
      assert.closeTo(output[0], input[0], 1e-4);
      assert.closeTo(output[1], input[1], 1e-4);
      assert.closeTo(output[2], input[2], 1e-4);
    }
  });

  it('should round-trip display-p3 accurately including linear threshold', () => {
    const samples: [number, number, number][] = [
      [0, 0, 0],
      [0.02, 0.04, 0.04045],
      [0.2, 0.5, 0.8],
      [1, 0, 0],
      [1, 1, 1]
    ];
    for (const input of samples) {
      const xyz = toXyz(['display-p3', ...input, 1]);
      assert.isNotNull(xyz);
      const output = transform.transformXyzToDisplayP3(xyz!);
      assert.closeTo(output[0], input[0], 1e-4);
      assert.closeTo(output[1], input[1], 1e-4);
      assert.closeTo(output[2], input[2], 1e-4);
    }
  });

  it('should round-trip display-p3-linear accurately', () => {
    const samples: [number, number, number][] = [
      [0, 0, 0],
      [0.01, 0.05, 0.2],
      [0.5, 0.5, 0.5],
      [1, 1, 1]
    ];
    for (const input of samples) {
      const xyz = toXyz(['display-p3-linear', ...input, 1]);
      assert.isNotNull(xyz);
      const output = transform.transformXyzToLinearP3(xyz!);
      assert.closeTo(output[0], input[0], 1e-4);
      assert.closeTo(output[1], input[1], 1e-4);
      assert.closeTo(output[2], input[2], 1e-4);
    }
  });

  it('should round-trip a98-rgb accurately', () => {
    const samples: [number, number, number][] = [
      [0, 0, 0],
      [0.1, 0.5, 0.9],
      [0.8, 0.2, 0.1],
      [1, 1, 1]
    ];
    for (const input of samples) {
      const xyz = toXyz(['a98-rgb', ...input, 1]);
      assert.isNotNull(xyz);
      const output = transform.transformXyzToA98Rgb(xyz!);
      assert.closeTo(output[0], input[0], 1e-4);
      assert.closeTo(output[1], input[1], 1e-4);
      assert.closeTo(output[2], input[2], 1e-4);
    }
  });

  it('should round-trip rec2020 accurately for neutral/in-gamut samples', () => {
    const samples: [number, number, number][] = [
      [0, 0, 0],
      [0.01, 0.01, 0.01],
      [0.5, 0.5, 0.5],
      [1, 1, 1]
    ];
    for (const input of samples) {
      const xyz = toXyz(['rec2020', ...input, 1]);
      assert.isNotNull(xyz);
      const output = transform.transformXyzToRec2020(xyz!);
      assert.closeTo(output[0], input[0], 1e-4);
      assert.closeTo(output[1], input[1], 1e-4);
      assert.closeTo(output[2], input[2], 1e-4);
    }
  });

  it('should round-trip prophoto-rgb accurately (linear and gamma curve)', () => {
    const samples: [number, number, number][] = [
      [0, 0, 0],
      [0.01, 0.01, 0.01],
      [0.5, 0.5, 0.5],
      [1, 1, 1]
    ];
    for (const input of samples) {
      const xyzD50 = toXyz(['prophoto-rgb', ...input, 1], { d50: true });
      assert.isNotNull(xyzD50);
      const output = transform.transformXyzD50ToProphotoRgb(xyzD50!);
      assert.closeTo(output[0], input[0], 1e-4);
      assert.closeTo(output[1], input[1], 1e-4);
      assert.closeTo(output[2], input[2], 1e-4);
    }
  });
});

describe('rec2020 transfer function reference check', () => {
  const toXyz = transform.transformColorFunctionChannelsToXyz;

  it('should match BT.2020 inverse EOTF for linear segment (c = 0.05)', () => {
    const c = 0.05;
    const cl = c / 4.5;
    const res = toXyz(['rec2020', c, c, c, 1]);
    assert.isNotNull(res);
    const white = toXyz(['rec2020', 1, 1, 1, 1])!;
    assert.closeTo(res![0], white[0] * cl, 1e-4);
    assert.closeTo(res![1], white[1] * cl, 1e-4);
    assert.closeTo(res![2], white[2] * cl, 1e-4);
  });

  it('should match BT.2020 inverse EOTF for power segment (c = 0.5)', () => {
    const ALPHA = 1.09929682680944;
    const c = 0.5;
    const cl = Math.pow((c + ALPHA - 1) / ALPHA, 1 / 0.45);
    const res = toXyz(['rec2020', c, c, c, 1]);
    assert.isNotNull(res);
    const white = toXyz(['rec2020', 1, 1, 1, 1])!;
    assert.closeTo(res![0], white[0] * cl, 1e-4);
    assert.closeTo(res![1], white[1] * cl, 1e-4);
    assert.closeTo(res![2], white[2] * cl, 1e-4);
  });
});
