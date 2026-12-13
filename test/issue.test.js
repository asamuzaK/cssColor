/**
 * issue.test.js
 */

/* api */
import { assert, describe, it } from 'vitest';

/* test */
import { convert, resolve, resolveGradient, utils } from '../src/index.js';

describe('#161', () => {
  it('should get results', () => {
    const input = 'rgb(00, 51, 102)';
    const resolved = resolve(input);
    const validated = utils.isColor(input);
    const converted = convert.colorToRgb(input);
    assert.strictEqual(resolved, 'rgb(0, 51, 102)', `resolve ${input}`);
    assert.strictEqual(validated, true, `validate ${input}`);
    assert.deepEqual(converted, [0, 51, 102, 1], `convert ${input}`);
  });

  it('should get results', () => {
    const input = 'hsl(000 100% 50%)';
    const resolved = resolve(input);
    const validated = utils.isColor(input);
    const converted = convert.colorToRgb(input);
    assert.strictEqual(resolved, 'rgb(255, 0, 0)', `resolve ${input}`);
    assert.strictEqual(validated, true, `validate ${input}`);
    assert.deepEqual(converted, [255, 0, 0, 1], `convert ${input}`);
  });

  it('should get results', () => {
    const input = 'rgb(255 0 0 / 00.5)';
    const resolved = resolve(input);
    const validated = utils.isColor(input);
    const converted = convert.colorToRgb(input);
    assert.strictEqual(resolved, 'rgba(255, 0, 0, 0.5)', `resolve ${input}`);
    assert.strictEqual(validated, true, `validate ${input}`);
    assert.deepEqual(converted, [255, 0, 0, 0.5], `convert ${input}`);
  });

  it('should get results', () => {
    const input = 'rgb(1e+2 0 0)';
    const resolved = resolve(input);
    const validated = utils.isColor(input);
    const converted = convert.colorToRgb(input);
    assert.strictEqual(resolved, 'rgb(100, 0, 0)', `resolve ${input}`);
    assert.strictEqual(validated, true, `validate ${input}`);
    assert.deepEqual(converted, [100, 0, 0, 1], `convert ${input}`);
  });

  it('should get results', () => {
    const input = 'rgb(1e2 0 0)';
    const resolved = resolve(input);
    const validated = utils.isColor(input);
    const converted = convert.colorToRgb(input);
    assert.strictEqual(resolved, 'rgb(100, 0, 0)', `resolve ${input}`);
    assert.strictEqual(validated, true, `validate ${input}`);
    assert.deepEqual(converted, [100, 0, 0, 1], `convert ${input}`);
  });

  it('should get results', () => {
    const input = 'rgb(/* R */ 0, /* G */ 51, /* B */ 255)';
    const resolved = resolve(input);
    const validated = utils.isColor(input);
    const converted = convert.colorToRgb(input);
    assert.strictEqual(resolved, 'rgb(0, 51, 255)', `resolve ${input}`);
    assert.strictEqual(validated, true, `validate ${input}`);
    assert.deepEqual(converted, [0, 51, 255, 1], `convert ${input}`);
  });

  it('should get results', () => {
    const input =
      'linear-gradient(rgb(/* R */ 0, /* G */ 51, /* B */ 255), #fff)';
    const resolved = resolveGradient(input);
    assert.strictEqual(
      resolved,
      'linear-gradient(rgb(0, 51, 255), rgb(255, 255, 255))',
      `resolve ${input}`
    );
  });

  it('should get results', () => {
    const input = 'color(srgb 00.5 0 0)';
    const resolved = resolve(input);
    const validated = utils.isColor(input);
    const converted = convert.colorToRgb(input);
    assert.strictEqual(resolved, 'color(srgb 0.5 0 0)', `resolve ${input}`);
    assert.strictEqual(validated, true, `validate ${input}`);
    assert.deepEqual(converted, [128, 0, 0, 1], `convert ${input}`);
  });

  it('should get results', () => {
    const input = 'color(srgb 1e+0 0 0)';
    const resolved = resolve(input);
    const validated = utils.isColor(input);
    const converted = convert.colorToRgb(input);
    assert.strictEqual(resolved, 'color(srgb 1 0 0)', `resolve ${input}`);
    assert.strictEqual(validated, true, `validate ${input}`);
    assert.deepEqual(converted, [255, 0, 0, 1], `convert ${input}`);
  });
});

describe('#170', () => {
  // TODO: File new feature issue
  it.skip('should get result', () => {
    const resolved = resolve('color(display-p3-linear 0% 0% 0%)');
    assert.strictEqual(resolved, 'color(display-p3-linear 0 0 0)');
  });

  // TODO: File new feature issue
  it.skip('should get result', () => {
    const resolved = resolve('contrast-color(pink)');
    assert.strictEqual(resolved, 'rgb(0, 0, 0)');
  });

  it('should get result', () => {
    const resolved = resolve(
      'color-mix(in a98-rgb, 25% color(a98-rgb .1 .2 .3), color(a98-rgb .5 .6 .7))'
    );
    assert.strictEqual(resolved, 'color(a98-rgb 0.4 0.5 0.6)');
  });

  it('should get result', () => {
    const resolved = resolve(
      'color(from color(from color(xyz 7 -20.5 100) xyz x y z) xyz x y z)'
    );
    assert.strictEqual(resolved, 'color(xyz-d65 7 -20.5 100)');
  });

  it('should get result', () => {
    const resolved = resolve('color-mix(in oklch, teal calc(-10%), olive 0%)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(
      resolved,
      'color-mix(in oklch, teal calc(-10%), olive 0%)'
    );
  });

  it('should get result', () => {
    const resolved = resolve('color-mix(in oklch, teal calc(-10%), olive 0%)');
    const converted = convert.colorToOklch(resolved);
    assert.strictEqual(resolved.startsWith('oklch('), true, 'colorspace');
    assert.closeTo(converted[0], 0.561894, 1e-6, 'l');
    assert.closeTo(converted[1], 0.109643, 1e-6, 'c');
    assert.closeTo(converted[2], 152.2691, 1e-3, 'h');
    assert.strictEqual(converted[3], 0, 'alpha');
  });
});

describe('#171', () => {
  it('should get result', () => {
    const resolved = resolve('hwb(0 200% 100%)');
    assert.strictEqual(resolved, 'rgb(170, 170, 170)');
  });

  it('should get result', () => {
    const resolved = resolve('hwb(0 -200% 110%)');
    assert.strictEqual(resolved, 'rgb(0, 0, 0)');
  });

  it('should get result', () => {
    const resolved = resolve('color-mix(in srgb, red 0%, green 0%, blue 0%)');
    assert.strictEqual(resolved, 'color(srgb 0.25 0.12549 0.5 / 0)');
  });
});
