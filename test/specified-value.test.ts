/**
 * specified-value.test
 */

/* api */
import { afterEach, assert, beforeEach, describe, it } from 'vitest';

/* test */
import { lruCache } from '../src/utils/cache';
import { VAL_COMP, VAL_SPEC } from '../src/utils/constant';
import * as specifiedValue from '../src/resolvers/specified-value';

beforeEach(() => {
  lruCache.clear();
});

afterEach(() => {
  lruCache.clear();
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
      'alpha(from rebeccapurple / calc(0.5))'
    );
    assert.strictEqual(
      func('ALPHA(FROM #ff00aa / 50%)', { format: VAL_SPEC }),
      'alpha(from rgb(255, 0, 170) / calc(50%))'
    );
    assert.strictEqual(
      func('alpha(from rebeccapurple / none)', { format: VAL_SPEC }),
      'alpha(from rebeccapurple / none)'
    );
    assert.strictEqual(
      func('alpha(from hsl(120deg 50% 25%) / calc(0.2 + 0.3))', {
        format: VAL_SPEC
      }),
      'alpha(from rgb(31.9, 95.6, 31.9) / calc(0.5))'
    );
    assert.strictEqual(
      func('alpha(from light-dark(green, red) / 0.5)', {
        format: VAL_SPEC,
        colorScheme: 'dark'
      }),
      'alpha(from light-dark(green, red) / calc(0.5))'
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
    assert.strictEqual(cached1, 'alpha(from rgb(17, 34, 51) / calc(0.25))');
    assert.strictEqual(cached2, 'alpha(from rgb(17, 34, 51) / calc(0.25))');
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
});
