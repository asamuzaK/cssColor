/**
 * Auto-generated from WPT css/css-color/parsing/
 */
import { assert, describe, it } from 'vitest';
import { resolve } from '../../../../src/index.js';

describe('WPT (css-color): color-invalid-hex-color.html', () => {
  it("[test_invalid_value] #", () => {
    assert.strictEqual(resolve("#", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] #f", () => {
    assert.strictEqual(resolve("#f", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] #ff", () => {
    assert.strictEqual(resolve("#ff", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] #ffg", () => {
    assert.strictEqual(resolve("#ffg", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] #fffg", () => {
    assert.strictEqual(resolve("#fffg", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] #fffff", () => {
    assert.strictEqual(resolve("#fffff", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] #fffffg", () => {
    assert.strictEqual(resolve("#fffffg", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] #fffffff", () => {
    assert.strictEqual(resolve("#fffffff", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] #fffffffg", () => {
    assert.strictEqual(resolve("#fffffffg", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] #fffffffff", () => {
    assert.strictEqual(resolve("#fffffffff", {"format":"specifiedValue"}), '');
  });
});
