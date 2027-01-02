/**
 * Auto-generated from WPT css/css-images/parsing/
 */
import { assert, describe, it } from 'vitest';
import { resolveGradient } from '../../../../src/index.js';

describe('WPT (css-images): conic-gradient-calc-angle-percentage-invalid.html', () => {
  it("[test_invalid_value] linear-gradient(red calc(50% + 30deg), blue)", () => {
    assert.strictEqual(resolveGradient("linear-gradient(red calc(50% + 30deg), blue)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] radial-gradient(red calc(50% + 30deg), blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(red calc(50% + 30deg), blue)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] conic-gradient(from calc(50% + 30deg), red, blue)", () => {
    assert.strictEqual(resolveGradient("conic-gradient(from calc(50% + 30deg), red, blue)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] conic-gradient(red calc(50% + 0), blue)", () => {
    assert.strictEqual(resolveGradient("conic-gradient(red calc(50% + 0), blue)", {"format":"specifiedValue"}), '');
  });
});
