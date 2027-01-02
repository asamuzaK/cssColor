/**
 * Auto-generated from WPT css/css-images/parsing/
 */
import { assert, describe, it } from 'vitest';
import { resolveGradient } from '../../../../src/index.js';

describe('WPT (css-images): gradient-interpolation-method-invalid.html', () => {
  it("[test_invalid_value] linear-gradient(, red, blue)", () => {
    assert.strictEqual(resolveGradient("linear-gradient(, red, blue)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] radial-gradient(, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(, red, blue)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] conic-gradient(, red, blue)", () => {
    assert.strictEqual(resolveGradient("conic-gradient(, red, blue)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] linear-gradient(in, black, transparent)", () => {
    assert.strictEqual(resolveGradient("linear-gradient(in, black, transparent)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] linear-gradient(45deg in, black, transparent)", () => {
    assert.strictEqual(resolveGradient("linear-gradient(45deg in, black, transparent)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] linear-gradient(in 45deg, black, transparent)", () => {
    assert.strictEqual(resolveGradient("linear-gradient(in 45deg, black, transparent)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] linear-gradient(in to right, black, transparent)", () => {
    assert.strictEqual(resolveGradient("linear-gradient(in to right, black, transparent)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] radial-gradient(closest-side in, black, transparent)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(closest-side in, black, transparent)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] conic-gradient(in from 90deg, black, transparent)", () => {
    assert.strictEqual(resolveGradient("conic-gradient(in from 90deg, black, transparent)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] linear-gradient(90deg in hsl longer, black, transparent)", () => {
    assert.strictEqual(resolveGradient("linear-gradient(90deg in hsl longer, black, transparent)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] linear-gradient(90deg in hsl shorter, black)", () => {
    assert.strictEqual(resolveGradient("linear-gradient(90deg in hsl shorter, black)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] linear-gradient(to right in hsl increasing, black, transparent)", () => {
    assert.strictEqual(resolveGradient("linear-gradient(to right in hsl increasing, black, transparent)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] linear-gradient(to right in hsl decreasing, black, transparent)", () => {
    assert.strictEqual(resolveGradient("linear-gradient(to right in hsl decreasing, black, transparent)", {"format":"specifiedValue"}), '');
  });
});
