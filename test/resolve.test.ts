/**
 * resolve.test
 */

/* api */
import { afterEach, assert, beforeEach, describe, it } from 'vitest';

/* test */
import { lruCache } from '../src/utils/cache';
import * as resolve from '../src/resolvers/resolve';

beforeEach(() => {
  lruCache.clear();
});

afterEach(() => {
  lruCache.clear();
});

describe('resolve CSS color', () => {
  const func = resolve.resolve;

  it('should resolve valid CSS color value to resolved string', () => {
    assert.strictEqual(func('red'), 'rgb(255, 0, 0)');
    assert.strictEqual(func('#ff0000'), 'rgb(255, 0, 0)');
  });

  it('should return empty string for invalid color when format is "specifiedValue"', () => {
    const res = func('invalid_color', { format: 'specifiedValue' });
    assert.strictEqual(res, '');
  });

  it('should return missing color for invalid color when format is "computedValue"', () => {
    const res = func('invalid_color', { format: 'computedValue' });
    assert.strictEqual(res, 'color(srgb none none none / none)');
  });

  it('should return null for invalid color when format is "hex"', () => {
    const res = func('invalid_color', { format: 'hex' });
    assert.isNull(res);
  });

  it('should return null for invalid color when format is "hexAlpha"', () => {
    const res = func('invalid_color', { format: 'hexAlpha' });
    assert.isNull(res);
  });

  it('should return serialized specified value', () => {
    const res = func(
      'color(from color-mix(in xyz, color(xyz 0.7 0.5 0.3), color(xyz 0.7 0.5 0.3)) xyz x y z / alpha)',
      { format: 'specifiedValue' }
    );
    assert.strictEqual(
      res,
      'color(from color-mix(in xyz-d65, color(xyz-d65 0.7 0.5 0.3), color(xyz-d65 0.7 0.5 0.3)) xyz-d65 x y z / alpha)'
    );
  });
});

describe('is color', () => {
  const func = resolve.isColor;

  it('should return true for valid CSS color values', () => {
    assert.isTrue(func('red'));
    assert.isTrue(func('#00ff00'));
    assert.isTrue(func('rgb(0 0 0)'));
  });

  it('should return false for invalid CSS color values', () => {
    assert.isFalse(func('not_a_color'));
    assert.isFalse(func(''));
  });

  it('should return false for non-string inputs', () => {
    assert.isFalse(func(123));
    assert.isFalse(func(null));
    assert.isFalse(func(undefined));
  });

  it('should set default format to VAL_SPEC if options format is missing', () => {
    assert.isTrue(func('blue', { preserveCustomIdent: true }));
  });
});
