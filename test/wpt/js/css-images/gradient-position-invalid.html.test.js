/**
 * Auto-generated from WPT css/css-images/parsing/
 */
import { assert, describe, it } from 'vitest';
import { resolveGradient } from '../../../../src/index.js';

describe('WPT (css-images): gradient-position-invalid.html', () => {
  it("[test_invalid_value] radial-gradient(at top 0px, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(at top 0px, red, blue)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] radial-gradient(at 10px 20% circle closest-side, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(at 10px 20% circle closest-side, red, blue)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] radial-gradient(circle at 10px 20% circle, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(circle at 10px 20% circle, red, blue)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] radial-gradient(at center left 1px, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(at center left 1px, red, blue)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] radial-gradient(at center top 2px, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(at center top 2px, red, blue)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] radial-gradient(at right 3% center, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(at right 3% center, red, blue)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] radial-gradient(at left 4px top, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(at left 4px top, red, blue)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] radial-gradient(at right top 5px, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(at right top 5px, red, blue)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] radial-gradient(at bottom 6% center, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(at bottom 6% center, red, blue)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] radial-gradient(at bottom 7% left, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(at bottom 7% left, red, blue)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] radial-gradient(at bottom right 8%, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(at bottom right 8%, red, blue)", {"format":"specifiedValue"}), '');
  });
});
