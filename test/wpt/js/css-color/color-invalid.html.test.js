/**
 * Auto-generated from WPT css/css-color/parsing/
 */
import { assert, describe, it } from 'vitest';
import { resolve } from '../../../../src/index.js';

describe('WPT (css-color): color-invalid.html', () => {
  it("[test_invalid_value] auto", () => {
    assert.strictEqual(resolve("auto", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] 123", () => {
    assert.strictEqual(resolve("123", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] #12", () => {
    assert.strictEqual(resolve("#12", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] #123456789", () => {
    assert.strictEqual(resolve("#123456789", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgb", () => {
    assert.strictEqual(resolve("rgb", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgb(1)", () => {
    assert.strictEqual(resolve("rgb(1)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgb(1,2,3,4,5)", () => {
    assert.strictEqual(resolve("rgb(1,2,3,4,5)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hsla(1,2,3,4,5)", () => {
    assert.strictEqual(resolve("hsla(1,2,3,4,5)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgb(10%, 20, 30%)", () => {
    assert.strictEqual(resolve("rgb(10%, 20, 30%)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgba(-2, 300, 400%, -0.5)", () => {
    assert.strictEqual(resolve("rgba(-2, 300, 400%, -0.5)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgb(sign(0% - 0px), 0, 0)", () => {
    assert.strictEqual(resolve("rgb(sign(0% - 0px), 0, 0)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hsl(calc(0.56turn * -0.43turn), 47%, 4884.6%)", () => {
    assert.strictEqual(resolve("hsl(calc(0.56turn * -0.43turn), 47%, 4884.6%)", {"format":"specifiedValue"}), '');
  });
});
