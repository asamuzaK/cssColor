/**
 * convert.test
 */

/* api */
import { afterEach, assert, beforeEach, describe, it } from 'vitest';

/* test */
import { lruCache } from '../src/utils/cache';
import * as convert from '../src/converters/convert';

beforeEach(() => {
  lruCache.clear();
});

afterEach(() => {
  lruCache.clear();
});

describe('pre process', () => {
  const func = convert.preProcess;

  it('should get null object', () => {
    const res = func();
    assert.strictEqual(res, null, 'result');
  });

  it('should get null object', () => {
    const res = func(' ');
    assert.strictEqual(res, null, 'result');
  });

  it('should get null object', () => {
    const value = 'a'.repeat(11);
    const res = func(value, {
      maxLength: 10
    });
    assert.strictEqual(res, null, 'result');
  });

  it('should get null', () => {
    const res = func('foo');
    assert.strictEqual(res, null, 'result');
  });

  it('should get null', () => {
    const res = func('var(--foo)');
    assert.strictEqual(res, null, 'result');

    const res2 = func('var(--foo)');
    assert.strictEqual(res2, null, 'result');
  });

  it('should get null', () => {
    const res = func('var(--foo)', {
      customProperty: {
        callback: () => {}
      }
    });
    assert.strictEqual(res, null, 'result');

    const res2 = func('var(--foo)', {
      customProperty: {
        callback: () => {}
      }
    });
    assert.strictEqual(res2, null, 'result');
  });

  it('should get value', () => {
    const res = func('var(--foo)', {
      customProperty: {
        '--foo': 'red'
      }
    });
    assert.strictEqual(res, 'rgb(255, 0, 0)', 'result');
  });

  it('should get value', () => {
    const getPropertyValue = v => {
      let res;
      switch (v) {
        case '--foo':
          res = 'blue';
          break;
        case '--bar':
          res = 'green';
          break;
        case '--baz':
          res = 'yellow';
          break;
        default:
      }
      return res;
    };
    const res = func('var(--foo)', {
      customProperty: {
        callback: getPropertyValue
      }
    });
    assert.strictEqual(res, 'rgb(0, 0, 255)', 'result');
  });

  it('should get null', () => {
    const res = func('rgb(from rebeccapurple l a b)');
    assert.strictEqual(res, null, 'result');

    const res2 = func('rgb(from rebeccapurple l a b)');
    assert.strictEqual(res2, null, 'result');
  });

  it('should get null', () => {
    const res = func('rgb(from rebeccapurple l a b)', {
      dimension: {
        callback: () => {}
      }
    });
    assert.strictEqual(res, null, 'result');

    const res2 = func('rgb(from rebeccapurple l a b)', {
      dimension: {
        callback: () => {}
      }
    });
    assert.strictEqual(res2, null, 'result');
  });

  it('should get value', () => {
    const res = func('rgb(from rebeccapurple r g b)');
    assert.strictEqual(res, 'color(srgb 0.4 0.2 0.6)', 'result');

    const res2 = func('rgb(from rebeccapurple r g b)');
    assert.strictEqual(res2, 'color(srgb 0.4 0.2 0.6)', 'result');
  });

  it('should get null', () => {
    const res = func('color-mix(in oklab, red, foo)');
    assert.strictEqual(res, null, 'result');

    const res2 = func('color-mix(in oklab, red, foo)');
    assert.strictEqual(res2, null, 'result');
  });

  it('should get value', () => {
    const res = func('color-mix(in oklab, red, green)');
    assert.strictEqual(res, 'oklab(0.573854 0.0422803 0.116761)', 'result');

    const res2 = func('color-mix(in oklab, red, green)');
    assert.strictEqual(res2, 'oklab(0.573854 0.0422803 0.116761)', 'result');

    const res3 = func('color-mix(in oklab, red, green)');
    assert.strictEqual(res3, 'oklab(0.573854 0.0422803 0.116761)', 'result');
  });

  it('should get null', () => {
    const res = func('calc(1 / 2)');
    assert.strictEqual(res, null, 'result');
  });

  it('should get value', () => {
    const res = func('rgb(255 0 0 / calc(1 / 2))');
    assert.strictEqual(res, 'rgba(255, 0, 0, 0.5)', 'result');
  });
});

describe('convert color to hex', () => {
  const func = convert.colorToHex;

  it('should throw', () => {
    assert.throws(() => func(), TypeError, 'undefined is not a string.');
  });

  it('should get null', () => {
    const res = func(' ');
    assert.strictEqual(res, null, 'result');
  });

  it('should get null', () => {
    const res = func('foo');
    assert.strictEqual(res, null, 'result');

    const res2 = func('foo');
    assert.strictEqual(res2, null, 'result');
  });

  it('should get null', () => {
    const res = func('foo', {
      dimension: {
        callback: () => {}
      }
    });
    assert.strictEqual(res, null, 'result');

    const res2 = func('foo', {
      dimension: {
        callback: () => {}
      }
    });
    assert.strictEqual(res2, null, 'result');
  });

  it('should get value', () => {
    const res = func('color(srgb 0 0.5 0)');
    assert.strictEqual(res, '#008000', 'result');

    const res2 = func('color(srgb 0 0.5 0)');
    assert.strictEqual(res2, '#008000', 'result');
  });

  it('should get value', () => {
    const res = func('color(srgb 0 0.5 0 / 0.5)', {
      alpha: true
    });
    assert.strictEqual(res, '#00800080', 'result');

    const res2 = func('color(srgb 0 0.5 0 / 0.5)', {
      alpha: true
    });
    assert.strictEqual(res2, '#00800080', 'result');
  });

  it('should get value', () => {
    const res = func('color(srgb 0 0.5 0)', {
      alpha: true
    });
    assert.strictEqual(res, '#008000', 'result');

    const res2 = func('color(srgb 0 0.5 0)', {
      alpha: true
    });
    assert.strictEqual(res2, '#008000', 'result');
  });

  it('should get value', () => {
    const getPropertyValue = v => {
      let res;
      switch (v) {
        case '--foo':
          res = 'blue';
          break;
        case '--bar':
          res = 'green';
          break;
        case '--baz':
          res = 'yellow';
          break;
        default:
      }
      return res;
    };
    const res = func('var(--bar)', {
      customProperty: {
        callback: getPropertyValue
      }
    });
    assert.strictEqual(res, '#008000', 'result');

    const res2 = func('var(--bar)', {
      customProperty: {
        callback: getPropertyValue
      }
    });
    assert.strictEqual(res2, '#008000', 'result');
  });

  it('should get value', () => {
    const getPropertyValue = v => {
      let res;
      switch (v) {
        case '--foo':
          res = 'blue';
          break;
        case '--bar':
          res = 'green';
          break;
        case '--baz':
          res = '#ffff00';
          break;
        default:
      }
      return res;
    };
    const res = func('var(--baz)', {
      customProperty: {
        callback: getPropertyValue
      }
    });
    assert.strictEqual(res, '#ffff00', 'result');

    const res2 = func('var(--baz)', {
      customProperty: {
        callback: getPropertyValue
      }
    });
    assert.strictEqual(res2, '#ffff00', 'result');
  });
});

describe('convert color to hsl', () => {
  const func = convert.colorToHsl;

  it('should throw', () => {
    assert.throws(() => func(), TypeError, 'undefined is not a string.');
  });

  it('should get value', () => {
    const res = func(' ');
    assert.deepEqual(res, [0, 0, 0, 0], 'result');
  });

  it('should parse hsl() format correctly', () => {
    const res = func('hsl(120 100% 50% / 0.8)');
    assert.deepEqual(res, [120, 100, 50, 0.8]);
  });

  it('should get value', () => {
    const res = func('color(srgb 0 0.5 0)');
    res[2] = Math.round(res[2]);
    assert.deepEqual(res, [120, 100, 25, 1], 'result');

    const res2 = func('color(srgb 0 0.5 0)');
    res2[2] = Math.round(res2[2]);
    assert.deepEqual(res2, [120, 100, 25, 1], 'result');
  });

  it('should get value', () => {
    const getPropertyValue = v => {
      let res;
      switch (v) {
        case '--foo':
          res = 'blue';
          break;
        case '--bar':
          res = 'green';
          break;
        case '--baz':
          res = 'yellow';
          break;
        default:
      }
      return res;
    };
    const res = func('var(--bar)', {
      customProperty: {
        callback: getPropertyValue
      }
    });
    assert.deepEqual(res, [120, 100, 25, 1], 'result');

    const res2 = func('var(--bar)', {
      customProperty: {
        callback: getPropertyValue
      }
    });
    assert.deepEqual(res2, [120, 100, 25, 1], 'result');
  });

  it('should get value', () => {
    const getPropertyValue = v => {
      let res;
      switch (v) {
        case '--foo':
          res = 'blue';
          break;
        case '--bar':
          res = 'green';
          break;
        case '--baz':
          res = 'hsl(60 100 50)';
          break;
        default:
      }
      return res;
    };
    const res = func('var(--baz)', {
      customProperty: {
        callback: getPropertyValue
      }
    });
    assert.deepEqual(res, [60, 100, 50, 1], 'result');

    const res2 = func('var(--baz)', {
      customProperty: {
        callback: getPropertyValue
      }
    });
    assert.deepEqual(res2, [60, 100, 50, 1], 'result');
  });
});

describe('convert color to hwb', () => {
  const func = convert.colorToHwb;

  it('should throw', () => {
    assert.throws(() => func(), TypeError, 'undefined is not a string.');
  });

  it('should get value', () => {
    const res = func(' ');
    assert.deepEqual(res, [0, 0, 0, 0], 'result');
  });

  it('should parse hwb() format correctly', () => {
    const res = func('hwb(120 10% 20% / 0.8)');
    assert.deepEqual(res, [120, 10, 20, 0.8]);
  });

  it('should get value', () => {
    const res = func('color(srgb 0 0.5 0)');
    res[2] = Math.round(res[2]);
    assert.deepEqual(res, [120, 0, 50, 1], 'result');

    const res2 = func('color(srgb 0 0.5 0)');
    res2[2] = Math.round(res2[2]);
    assert.deepEqual(res2, [120, 0, 50, 1], 'result');
  });

  it('should get value', () => {
    const getPropertyValue = v => {
      let res;
      switch (v) {
        case '--foo':
          res = 'blue';
          break;
        case '--bar':
          res = 'green';
          break;
        case '--baz':
          res = 'yellow';
          break;
        default:
      }
      return res;
    };
    const res = func('var(--bar)', {
      customProperty: {
        callback: getPropertyValue
      }
    });
    res[2] = Math.round(res[2]);
    assert.deepEqual(res, [120, 0, 50, 1], 'result');

    const res2 = func('var(--bar)', {
      customProperty: {
        callback: getPropertyValue
      }
    });
    res2[2] = Math.round(res2[2]);
    assert.deepEqual(res2, [120, 0, 50, 1], 'result');
  });

  it('should get value', () => {
    const getPropertyValue = v => {
      let res;
      switch (v) {
        case '--foo':
          res = 'blue';
          break;
        case '--bar':
          res = 'green';
          break;
        case '--baz':
          res = 'hwb(60 0 0)';
          break;
        default:
      }
      return res;
    };
    const res = func('var(--baz)', {
      customProperty: {
        callback: getPropertyValue
      }
    });
    res[2] = Math.round(res[2]);
    assert.deepEqual(res, [60, 0, 0, 1], 'result');

    const res2 = func('var(--baz)', {
      customProperty: {
        callback: getPropertyValue
      }
    });
    res2[2] = Math.round(res2[2]);
    assert.deepEqual(res2, [60, 0, 0, 1], 'result');
  });
});

describe('convert color to lab', () => {
  const func = convert.colorToLab;

  it('should throw', () => {
    assert.throws(() => func(), TypeError, 'undefined is not a string.');
  });

  it('should get value', () => {
    const res = func(' ');
    assert.deepEqual(res, [0, 0, 0, 0], 'result');
  });

  it('should parse lab() format correctly', () => {
    const res = func('lab(50 20 -30 / 0.8)');
    assert.deepEqual(res, [50, 20, -30, 0.8]);
  });

  it('should get value', () => {
    const res = func('color(srgb 0 0.5 0)');
    assert.deepEqual(res, [46.1022, -47.4184, 48.4494, 1], 'result');

    const res2 = func('color(srgb 0 0.5 0)');
    assert.deepEqual(res2, [46.1022, -47.4184, 48.4494, 1], 'result');
  });

  it('should get value', () => {
    const getPropertyValue = v => {
      let res;
      switch (v) {
        case '--foo':
          res = 'blue';
          break;
        case '--bar':
          res = 'green';
          break;
        case '--baz':
          res = 'yellow';
          break;
        default:
      }
      return res;
    };
    const res = func('var(--bar)', {
      customProperty: {
        callback: getPropertyValue
      }
    });
    assert.deepEqual(res, [46.2777, -47.5524, 48.5863, 1], 'result');

    const res2 = func('var(--bar)', {
      customProperty: {
        callback: getPropertyValue
      }
    });
    assert.deepEqual(res2, [46.2777, -47.5524, 48.5863, 1], 'result');
  });

  it('should get value', () => {
    const getPropertyValue = v => {
      let res;
      switch (v) {
        case '--foo':
          res = 'blue';
          break;
        case '--bar':
          res = 'color(srgb 0 0.5 0)';
          break;
        case '--baz':
          res = 'yellow';
          break;
        default:
      }
      return res;
    };
    const res = func('var(--bar)', {
      customProperty: {
        callback: getPropertyValue
      }
    });
    assert.deepEqual(res, [46.1022, -47.4184, 48.4494, 1], 'result');

    const res2 = func('var(--bar)', {
      customProperty: {
        callback: getPropertyValue
      }
    });
    assert.deepEqual(res2, [46.1022, -47.4184, 48.4494, 1], 'result');
  });
});

describe('convert color to lch', () => {
  const func = convert.colorToLch;

  it('should throw', () => {
    assert.throws(() => func(), TypeError, 'undefined is not a string.');
  });

  it('should get value', () => {
    const res = func(' ');
    assert.deepEqual(res, [0, 0, 0, 0], 'result');
  });

  it('should parse lch() format correctly', () => {
    const res = func('lch(50 30 120 / 0.8)');
    assert.deepEqual(res, [50, 30, 120, 0.8]);
  });

  it('should get value', () => {
    const res = func('color(srgb 0 0.5 0)');
    assert.deepEqual(res, [46.1022, 67.7927, 134.384, 1], 'result');

    const res2 = func('color(srgb 0 0.5 0)');
    assert.deepEqual(res2, [46.1022, 67.7927, 134.384, 1], 'result');
  });

  it('should get value', () => {
    const getPropertyValue = v => {
      let res;
      switch (v) {
        case '--foo':
          res = 'blue';
          break;
        case '--bar':
          res = 'green';
          break;
        case '--baz':
          res = 'yellow';
          break;
        default:
      }
      return res;
    };
    const res = func('var(--bar)', {
      customProperty: {
        callback: getPropertyValue
      }
    });
    assert.deepEqual(res, [46.2777, 67.9842, 134.384, 1], 'result');

    const res2 = func('var(--bar)', {
      customProperty: {
        callback: getPropertyValue
      }
    });
    assert.deepEqual(res2, [46.2777, 67.9842, 134.384, 1], 'result');
  });
});

describe('convert color to oklab', () => {
  const func = convert.colorToOklab;

  it('should throw', () => {
    assert.throws(() => func(), TypeError, 'undefined is not a string.');
  });

  it('should get value', () => {
    const res = func(' ');
    assert.deepEqual(res, [0, 0, 0, 0], 'result');
  });

  it('should parse oklab() format correctly', () => {
    const res = func('oklab(0.6 0.1 -0.1 / 0.8)');
    assert.deepEqual(res, [0.6, 0.1, -0.1, 0.8]);
  });

  it('should get value', () => {
    const res = func('color(srgb 0 0.5 0)');
    assert.deepEqual(res, [0.518287, -0.139907, 0.107373, 1], 'result');

    const res2 = func('color(srgb 0 0.5 0)');
    assert.deepEqual(res2, [0.518287, -0.139907, 0.107373, 1], 'result');
  });

  it('should get value', () => {
    const getPropertyValue = v => {
      let res;
      switch (v) {
        case '--foo':
          res = 'blue';
          break;
        case '--bar':
          res = 'green';
          break;
        case '--baz':
          res = 'yellow';
          break;
        default:
      }
      return res;
    };
    const res = func('var(--bar)', {
      customProperty: {
        callback: getPropertyValue
      }
    });
    assert.deepEqual(res, [0.519752, -0.140302, 0.107676, 1], 'result');

    const res2 = func('var(--bar)', {
      customProperty: {
        callback: getPropertyValue
      }
    });
    assert.deepEqual(res2, [0.519752, -0.140302, 0.107676, 1], 'result');
  });
});

describe('convert color to oklch', () => {
  const func = convert.colorToOklch;

  it('should throw', () => {
    assert.throws(() => func(), TypeError, 'undefined is not a string.');
  });

  it('should get value', () => {
    const res = func(' ');
    assert.deepEqual(res, [0, 0, 0, 0], 'result');
  });

  it('should parse oklch() format correctly', () => {
    const res = func('oklch(0.6 0.15 120 / 0.8)');
    assert.deepEqual(res, [0.6, 0.15, 120, 0.8]);
  });

  it('should get value', () => {
    const res = func('color(srgb 0 0.5 0)');
    assert.deepEqual(res, [0.518287, 0.17636, 142.495, 1], 'result');

    const res2 = func('color(srgb 0 0.5 0)');
    assert.deepEqual(res2, [0.518287, 0.17636, 142.495, 1], 'result');
  });

  it('should get value', () => {
    const getPropertyValue = v => {
      let res;
      switch (v) {
        case '--foo':
          res = 'blue';
          break;
        case '--bar':
          res = 'green';
          break;
        case '--baz':
          res = 'yellow';
          break;
        default:
      }
      return res;
    };
    const res = func('var(--bar)', {
      customProperty: {
        callback: getPropertyValue
      }
    });
    assert.deepEqual(res, [0.519752, 0.176858, 142.495, 1], 'result');

    const res2 = func('var(--bar)', {
      customProperty: {
        callback: getPropertyValue
      }
    });
    assert.deepEqual(res2, [0.519752, 0.176858, 142.495, 1], 'result');
  });
});

describe('convert color to rgb', () => {
  const func = convert.colorToRgb;

  it('should throw', () => {
    assert.throws(() => func(), TypeError, 'undefined is not a string.');
  });

  it('should get value', () => {
    const res = func(' ');
    assert.deepEqual(res, [0, 0, 0, 0], 'result');
  });

  it('should get value', () => {
    const res = func('color(srgb none none none / none)');
    assert.deepEqual(res, [0, 0, 0, 0], 'result');

    const res2 = func('color(srgb none none none / none)');
    assert.deepEqual(res2, [0, 0, 0, 0], 'result');
  });

  it('should get value', () => {
    const res = func('color(srgb 0 0.5 0)');
    assert.deepEqual(res, [0, 128, 0, 1], 'result');

    const res2 = func('color(srgb 0 0.5 0)');
    assert.deepEqual(res2, [0, 128, 0, 1], 'result');
  });

  it('should get value', () => {
    const getPropertyValue = v => {
      let res;
      switch (v) {
        case '--foo':
          res = 'blue';
          break;
        case '--bar':
          res = 'green';
          break;
        case '--baz':
          res = 'yellow';
          break;
        default:
      }
      return res;
    };
    const res = func('var(--bar)', {
      customProperty: {
        callback: getPropertyValue
      }
    });
    assert.deepEqual(res, [0, 128, 0, 1], 'result');

    const res2 = func('var(--bar)', {
      customProperty: {
        callback: getPropertyValue
      }
    });
    assert.deepEqual(res2, [0, 128, 0, 1], 'result');
  });

  it('should get value', () => {
    const getPropertyValue = v => {
      let res;
      switch (v) {
        case '--foo':
          res = 'blue';
          break;
        case '--bar':
          res = 'green';
          break;
        case '--baz':
          res = 'rgb(127.5 127.5 0)';
          break;
        default:
      }
      return res;
    };
    const res = func('var(--baz)', {
      customProperty: {
        callback: getPropertyValue
      }
    });
    assert.deepEqual(res, [128, 128, 0, 1], 'result');

    const res2 = func('var(--baz)', {
      customProperty: {
        callback: getPropertyValue
      }
    });
    assert.deepEqual(res2, [128, 128, 0, 1], 'result');
  });
});

describe('convert color to srgb', () => {
  const func = convert.colorToSrgb;

  it('should throw', () => {
    assert.throws(() => func(), TypeError, 'undefined is not a string.');
  });

  it('should get value', () => {
    const res = func(' ');
    assert.deepEqual(res, [0, 0, 0, 0], 'result');
  });

  it('should get value', () => {
    const res = func('color(srgb none none none / none)');
    assert.deepEqual(res, [0, 0, 0, 0], 'result');

    const res2 = func('color(srgb none none none / none)');
    assert.deepEqual(res2, [0, 0, 0, 0], 'result');
  });

  it('should get value', () => {
    const res = func('color(srgb 0 0.5 0)');
    assert.deepEqual(res, [0, 0.5, 0, 1], 'result');

    const res2 = func('color(srgb 0 0.5 0)');
    assert.deepEqual(res2, [0, 0.5, 0, 1], 'result');
  });

  it('should get value', () => {
    const getPropertyValue = v => {
      let res;
      switch (v) {
        case '--foo':
          res = 'blue';
          break;
        case '--bar':
          res = 'green';
          break;
        case '--baz':
          res = 'yellow';
          break;
        default:
      }
      return res;
    };
    const res = func('var(--bar)', {
      customProperty: {
        callback: getPropertyValue
      }
    });
    assert.deepEqual(res, [0, 0.501961, 0, 1], 'result');

    const res2 = func('var(--bar)', {
      customProperty: {
        callback: getPropertyValue
      }
    });
    assert.deepEqual(res2, [0, 0.501961, 0, 1], 'result');
  });

  it('should get value', () => {
    const getPropertyValue = v => {
      let res;
      switch (v) {
        case '--foo':
          res = 'blue';
          break;
        case '--bar':
          res = 'green';
          break;
        case '--baz':
          res = 'rgb(127.5 127.5 0)';
          break;
        default:
      }
      return res;
    };
    const res = func('var(--baz)', {
      customProperty: {
        callback: getPropertyValue
      }
    });
    assert.deepEqual(res, [0.501961, 0.501961, 0, 1], 'result');

    const res2 = func('var(--baz)', {
      customProperty: {
        callback: getPropertyValue
      }
    });
    assert.deepEqual(res2, [0.501961, 0.501961, 0, 1], 'result');
  });
});

describe('convert color to xyz', () => {
  const func = convert.colorToXyz;

  it('should throw', () => {
    assert.throws(() => func(), TypeError, 'undefined is not a string.');
  });

  it('should get value', () => {
    const res = func(' ');
    assert.deepEqual(res, [0, 0, 0, 0], 'result');
  });

  it('should get value', () => {
    const res = func('color(srgb 0 0.5 0)');
    assert.deepEqual(res, [0.0765378, 0.153076, 0.0255126, 1], 'result');

    const res2 = func('color(srgb 0 0.5 0)');
    assert.deepEqual(res2, [0.0765378, 0.153076, 0.0255126, 1], 'result');
  });

  it('should get value', () => {
    const res = func('color(srgb 0 0.5 0)', {
      d50: true
    });
    assert.deepEqual(res, [0.0824383, 0.153443, 0.0207794, 1], 'result');

    const res2 = func('color(srgb 0 0.5 0)', {
      d50: true
    });
    assert.deepEqual(res2, [0.0824383, 0.153443, 0.0207794, 1], 'result');
  });

  it('should get value', () => {
    const getPropertyValue = v => {
      let res;
      switch (v) {
        case '--foo':
          res = 'blue';
          break;
        case '--bar':
          res = 'green';
          break;
        case '--baz':
          res = 'yellow';
          break;
        default:
      }
      return res;
    };
    const res = func('var(--bar)', {
      customProperty: {
        callback: getPropertyValue
      }
    });
    assert.deepEqual(res, [0.0771883, 0.154377, 0.0257294, 1], 'result');

    const res2 = func('var(--bar)', {
      customProperty: {
        callback: getPropertyValue
      }
    });
    assert.deepEqual(res2, [0.0771883, 0.154377, 0.0257294, 1], 'result');
  });

  it('should get value', () => {
    const res = func('color-mix(in oklab, red, green)');
    assert.deepEqual(res, [0.20827, 0.182606, 0.0243384, 1], 'result');

    const res2 = func('color-mix(in oklab, red, green)');
    assert.deepEqual(res2, [0.20827, 0.182606, 0.0243384, 1], 'result');
  });
});

describe('convert color to xyz-d50', () => {
  const func = convert.colorToXyzD50;

  it('should get value', () => {
    const res = func(' ');
    assert.deepEqual(res, [0, 0, 0, 0], 'result');
  });

  it('should get value', () => {
    const res = func('color(srgb 0 0.5 0)');
    assert.deepEqual(res, [0.0824383, 0.153443, 0.0207794, 1], 'result');

    const res2 = func('color(srgb 0 0.5 0)');
    assert.deepEqual(res2, [0.0824383, 0.153443, 0.0207794, 1], 'result');
  });

  it('should get value', () => {
    const opt = {
      currentColor: 'red'
    };
    const res = func('color-mix(in oklab, currentColor, green)', opt);
    assert.deepEqual(res, [0.221221, 0.186615, 0.0191236, 1], 'result');
  });
});

describe('convert color to display p3', () => {
  const func = convert.colorToDisplayP3;

  it('should throw', () => {
    assert.throws(() => func(), TypeError, 'undefined is not a string.');
  });

  it('should get value', () => {
    const res = func(' ');
    assert.deepEqual(res, [0, 0, 0, 0], 'result');
  });

  it('should get value', () => {
    const res = func('color(display-p3 0.2 0.4 0.6 / 0.8)');
    assert.deepEqual(res, [0.2, 0.4, 0.6, 0.8]);
  });

  it('should get value', () => {
    const res = func('color(srgb 0 0.5 0)');
    assert.deepEqual(res, [0.215083, 0.492248, 0.130856, 1]);
  });
});

describe('convert color to linear p3', () => {
  const func = convert.colorToLinearP3;

  it('should throw', () => {
    assert.throws(() => func(), TypeError, 'undefined is not a string.');
  });

  it('should get value', () => {
    const res = func(' ');
    assert.deepEqual(res, [0, 0, 0, 0], 'result');
  });

  it('should get value', () => {
    const res = func('color(display-p3-linear 0.2 0.4 0.6 / 0.8)');
    assert.deepEqual(res, [0.2, 0.4, 0.6, 0.8]);
  });

  it('should get value', () => {
    const res = func('color(srgb 0 0.5 0)');
    assert.deepEqual(res, [0.0380004, 0.206936, 0.015496, 1]);
  });
});

describe('convert color to a98 rgb', () => {
  const func = convert.colorToA98Rgb;

  it('should throw', () => {
    assert.throws(() => func(), TypeError, 'undefined is not a string.');
  });

  it('should get value', () => {
    const res = func(' ');
    assert.deepEqual(res, [0, 0, 0, 0], 'result');
  });

  it('should get value', () => {
    const res = func('color(a98-rgb 0.2 0.4 0.6 / 0.8)');
    assert.deepEqual(res, [0.2, 0.4, 0.6, 0.8]);
  });

  it('should get value', () => {
    const res = func('color(srgb 0 0.5 0)');
    assert.deepEqual(res, [0.280285, 0.496104, 0.116299, 1]);
  });
});

describe('convert color to prophoto rgb', () => {
  const func = convert.colorToProphotoRgb;

  it('should throw', () => {
    assert.throws(() => func(), TypeError, 'undefined is not a string.');
  });

  it('should get value', () => {
    const res = func(' ');
    assert.deepEqual(res, [0, 0, 0, 0], 'result');
  });

  it('should get value', () => {
    const res = func('color(prophoto-rgb 0.2 0.4 0.6 / 0.8)');
    assert.deepEqual(res, [0.2, 0.4, 0.6, 0.8]);
  });

  it('should get value', () => {
    const res = func('color(srgb 0 0.5 0)');
    assert.deepEqual(res, [0.0484225, 0.325965, 0.0109589, 1]);
  });
});

describe('convert color to rec2020', () => {
  const func = convert.colorToRec2020;

  it('should throw', () => {
    assert.throws(() => func(), TypeError, 'undefined is not a string.');
  });

  it('should get value', () => {
    const res = func(' ');
    assert.deepEqual(res, [0, 0, 0, 0], 'result');
  });

  it('should get value', () => {
    const res = func('color(rec2020 0.2 0.4 0.6 / 0.8)');
    assert.deepEqual(res, [0.2, 0.4, 0.6, 0.8]);
  });

  it('should get value', () => {
    const res = func('color(srgb 0 0.5 0)');
    assert.deepEqual(res, [0.317161, 0.429691, 0.0847731, 1]);
  });
});

describe('convert', () => {
  it('should get functions', () => {
    const keys = Object.keys(convert.convert);
    for (const key of keys) {
      assert.strictEqual(typeof convert.convert[key], 'function');
    }
  });
});
