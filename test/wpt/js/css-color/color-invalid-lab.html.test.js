/**
 * Auto-generated from WPT css/css-color/parsing/
 */
import { assert, describe, it } from 'vitest';
import { resolve } from '../../../../src/index.js';

describe('WPT (css-color): color-invalid-lab.html', () => {
  it("[test_invalid_value] lab(0% 0 0 1)", () => {
    assert.strictEqual(resolve("lab(0% 0 0 1)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] lab(0% 0 0 10%)", () => {
    assert.strictEqual(resolve("lab(0% 0 0 10%)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] lab(0% 0 0deg)", () => {
    assert.strictEqual(resolve("lab(0% 0 0deg)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] lab(0% 0% 0deg)", () => {
    assert.strictEqual(resolve("lab(0% 0% 0deg)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] lab(40% 0 0deg)", () => {
    assert.strictEqual(resolve("lab(40% 0 0deg)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(lab 20% 0 10 / 50%)", () => {
    assert.strictEqual(resolve("color(lab 20% 0 10 / 50%)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] oklab(0% 0 0 1)", () => {
    assert.strictEqual(resolve("oklab(0% 0 0 1)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] oklab(0% 0 0 10%)", () => {
    assert.strictEqual(resolve("oklab(0% 0 0 10%)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] oklab(0% 0 0deg)", () => {
    assert.strictEqual(resolve("oklab(0% 0 0deg)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] oklab(0% 0% 0deg)", () => {
    assert.strictEqual(resolve("oklab(0% 0% 0deg)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] oklab(40% 0 0deg)", () => {
    assert.strictEqual(resolve("oklab(40% 0 0deg)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(oklab 20% 0 10 / 50%)", () => {
    assert.strictEqual(resolve("color(oklab 20% 0 10 / 50%)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] lch(20% 10 10deg 10)", () => {
    assert.strictEqual(resolve("lch(20% 10 10deg 10)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] lch(20% 10 10deg 10 / 0.5)", () => {
    assert.strictEqual(resolve("lch(20% 10 10deg 10 / 0.5)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(lch 20% 0 10 / 50%)", () => {
    assert.strictEqual(resolve("color(lch 20% 0 10 / 50%)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] oklch(20% 10 10deg 10)", () => {
    assert.strictEqual(resolve("oklch(20% 10 10deg 10)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] oklch(20% 10 10deg 10 / 0.5)", () => {
    assert.strictEqual(resolve("oklch(20% 10 10deg 10 / 0.5)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(oklch 20% 0 10 / 50%)", () => {
    assert.strictEqual(resolve("color(oklch 20% 0 10 / 50%)", {"format":"specifiedValue"}), '');
  });
});
