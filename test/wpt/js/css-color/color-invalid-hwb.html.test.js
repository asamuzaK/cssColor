/**
 * Auto-generated from WPT css/css-color/parsing/
 */
import { assert, describe, it } from 'vitest';
import { resolve } from '../../../../src/index.js';

describe('WPT (css-color): color-invalid-hwb.html', () => {
  it("[test_invalid_value] hwba(120 30% 50%)", () => {
    assert.strictEqual(resolve("hwba(120 30% 50%)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hwba(120 30% 50% / 0.5)", () => {
    assert.strictEqual(resolve("hwba(120 30% 50% / 0.5)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hwb(90deg, 50%, 50%)", () => {
    assert.strictEqual(resolve("hwb(90deg, 50%, 50%)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hwb(90deg, 50%, 50%, 0.2)", () => {
    assert.strictEqual(resolve("hwb(90deg, 50%, 50%, 0.2)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hwb(90, 50%, 50%)", () => {
    assert.strictEqual(resolve("hwb(90, 50%, 50%)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hwb(90, 50%, 50%, 0.2)", () => {
    assert.strictEqual(resolve("hwb(90, 50%, 50%, 0.2)", {"format":"specifiedValue"}), '');
  });
});
