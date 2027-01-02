/**
 * Auto-generated from WPT css/css-images/parsing/
 */
import { assert, describe, it } from 'vitest';
import { resolveGradient } from '../../../../src/index.js';

describe('WPT (css-images): gradient-position-valid.html', () => {
  it("[test_valid_value] radial-gradient(at 10%, red, blue)", () => {
    assert.oneOf(resolveGradient("radial-gradient(at 10%, red, blue)", {"format":"specifiedValue"}), ["radial-gradient(at 10% center, red, blue)","radial-gradient(at 10%, red, blue)"]);
  });
  it("[test_valid_value] radial-gradient(at 20% 30px, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(at 20% 30px, red, blue)", {"format":"specifiedValue"}), "radial-gradient(at 20% 30px, red, blue)");
  });
  it("[test_valid_value] radial-gradient(at 30px center, red, blue)", () => {
    assert.oneOf(resolveGradient("radial-gradient(at 30px center, red, blue)", {"format":"specifiedValue"}), ["radial-gradient(at 30px center, red, blue)","radial-gradient(at 30px, red, blue)"]);
  });
  it("[test_valid_value] radial-gradient(at 40px top, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(at 40px top, red, blue)", {"format":"specifiedValue"}), "radial-gradient(at 40px top, red, blue)");
  });
  it("[test_valid_value] radial-gradient(at bottom 10% right 20%, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(at bottom 10% right 20%, red, blue)", {"format":"specifiedValue"}), "radial-gradient(at right 20% bottom 10%, red, blue)");
  });
  it("[test_valid_value] radial-gradient(at bottom right, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(at bottom right, red, blue)", {"format":"specifiedValue"}), "radial-gradient(at right bottom, red, blue)");
  });
  it("[test_valid_value] radial-gradient(at center, red, blue)", () => {
    assert.oneOf(resolveGradient("radial-gradient(at center, red, blue)", {"format":"specifiedValue"}), ["radial-gradient(at center center, red, blue)","radial-gradient(at center, red, blue)","radial-gradient(red, blue)"]);
  });
  it("[test_valid_value] radial-gradient(at center 50px, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(at center 50px, red, blue)", {"format":"specifiedValue"}), "radial-gradient(at center 50px, red, blue)");
  });
  it("[test_valid_value] radial-gradient(at center bottom, red, blue)", () => {
    assert.oneOf(resolveGradient("radial-gradient(at center bottom, red, blue)", {"format":"specifiedValue"}), ["radial-gradient(at center bottom, red, blue)","radial-gradient(at bottom, red, blue)"]);
  });
  it("[test_valid_value] radial-gradient(at center center, red, blue)", () => {
    assert.oneOf(resolveGradient("radial-gradient(at center center, red, blue)", {"format":"specifiedValue"}), ["radial-gradient(at center center, red, blue)","radial-gradient(at center, red, blue)","radial-gradient(red, blue)"]);
  });
  it("[test_valid_value] radial-gradient(at center left, red, blue)", () => {
    assert.oneOf(resolveGradient("radial-gradient(at center left, red, blue)", {"format":"specifiedValue"}), ["radial-gradient(at left center, red, blue)","radial-gradient(at left, red, blue)"]);
  });
  it("[test_valid_value] radial-gradient(at left, red, blue)", () => {
    assert.oneOf(resolveGradient("radial-gradient(at left, red, blue)", {"format":"specifiedValue"}), ["radial-gradient(at left center, red, blue)","radial-gradient(at left, red, blue)"]);
  });
  it("[test_valid_value] radial-gradient(at left bottom, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(at left bottom, red, blue)", {"format":"specifiedValue"}), "radial-gradient(at left bottom, red, blue)");
  });
  it("[test_valid_value] radial-gradient(at left center, red, blue)", () => {
    assert.oneOf(resolveGradient("radial-gradient(at left center, red, blue)", {"format":"specifiedValue"}), ["radial-gradient(at left center, red, blue)","radial-gradient(at left, red, blue)"]);
  });
  it("[test_valid_value] radial-gradient(at right 40%, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(at right 40%, red, blue)", {"format":"specifiedValue"}), "radial-gradient(at right 40%, red, blue)");
  });
  it("[test_valid_value] radial-gradient(at right 30% top 60px, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(at right 30% top 60px, red, blue)", {"format":"specifiedValue"}), "radial-gradient(at right 30% top 60px, red, blue)");
  });
  it("[test_valid_value] radial-gradient(at top, red, blue)", () => {
    assert.oneOf(resolveGradient("radial-gradient(at top, red, blue)", {"format":"specifiedValue"}), ["radial-gradient(at center top, red, blue)","radial-gradient(at top, red, blue)"]);
  });
  it("[test_valid_value] radial-gradient(at top center, red, blue)", () => {
    assert.oneOf(resolveGradient("radial-gradient(at top center, red, blue)", {"format":"specifiedValue"}), ["radial-gradient(at center top, red, blue)","radial-gradient(at top, red, blue)"]);
  });
  it("[test_valid_value] radial-gradient(circle closest-side at top, red, blue)", () => {
    assert.oneOf(resolveGradient("radial-gradient(circle closest-side at top, red, blue)", {"format":"specifiedValue"}), ["radial-gradient(circle closest-side at center top, red, blue)","radial-gradient(circle closest-side at top, red, blue)"]);
  });
  it("[test_valid_value] radial-gradient(circle closest-side at top left, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(circle closest-side at top left, red, blue)", {"format":"specifiedValue"}), "radial-gradient(circle closest-side at left top, red, blue)");
  });
  it("[test_valid_value] radial-gradient(circle closest-side at 10px 20%, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(circle closest-side at 10px 20%, red, blue)", {"format":"specifiedValue"}), "radial-gradient(circle closest-side at 10px 20%, red, blue)");
  });
  it("[test_valid_value] radial-gradient(10px 10px at center, red, blue)", () => {
    assert.oneOf(resolveGradient("radial-gradient(10px 10px at center, red, blue)", {"format":"specifiedValue"}), ["radial-gradient(10px 10px, red, blue)","radial-gradient(10px 10px at center center, red, blue)","radial-gradient(10px 10px at center, red, blue)"]);
  });
});
