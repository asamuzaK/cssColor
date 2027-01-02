/**
 * Auto-generated from WPT css/css-color/parsing/
 */
import { assert, describe, it } from 'vitest';
import { resolve } from '../../../../src/index.js';

describe('WPT (css-color): color-valid.html', () => {
  it("[test_valid_value] currentcolor", () => {
    assert.strictEqual(resolve("currentcolor", {"format":"specifiedValue"}), "currentcolor");
  });
  it("[test_valid_value] transparent", () => {
    assert.strictEqual(resolve("transparent", {"format":"specifiedValue"}), "transparent");
  });
  it("[test_valid_value] red", () => {
    assert.strictEqual(resolve("red", {"format":"specifiedValue"}), "red");
  });
  it("[test_valid_value] magenta", () => {
    assert.strictEqual(resolve("magenta", {"format":"specifiedValue"}), "magenta");
  });
  it("[test_valid_value] #234", () => {
    assert.strictEqual(resolve("#234", {"format":"specifiedValue"}), "rgb(34, 51, 68)");
  });
  it("[test_valid_value] #FEDCBA", () => {
    assert.strictEqual(resolve("#FEDCBA", {"format":"specifiedValue"}), "rgb(254, 220, 186)");
  });
  it("[test_valid_value] rgb(2, 3, 4)", () => {
    assert.strictEqual(resolve("rgb(2, 3, 4)", {"format":"specifiedValue"}), "rgb(2, 3, 4)");
  });
  it("[test_valid_value] rgb(100%, 0%, 0%)", () => {
    assert.strictEqual(resolve("rgb(100%, 0%, 0%)", {"format":"specifiedValue"}), "rgb(255, 0, 0)");
  });
  it("[test_valid_value] rgba(2, 3, 4, 0.5)", () => {
    assert.strictEqual(resolve("rgba(2, 3, 4, 0.5)", {"format":"specifiedValue"}), "rgba(2, 3, 4, 0.5)");
  });
  it("[test_valid_value] rgba(2, 3, 4, 50%)", () => {
    assert.strictEqual(resolve("rgba(2, 3, 4, 50%)", {"format":"specifiedValue"}), "rgba(2, 3, 4, 0.5)");
  });
  it("[test_valid_value] hsl(120, 100%, 50%)", () => {
    assert.strictEqual(resolve("hsl(120, 100%, 50%)", {"format":"specifiedValue"}), "rgb(0, 255, 0)");
  });
  it("[test_valid_value] hsla(120, 100%, 50%, 0.25)", () => {
    assert.strictEqual(resolve("hsla(120, 100%, 50%, 0.25)", {"format":"specifiedValue"}), "rgba(0, 255, 0, 0.25)");
  });
  it("[test_valid_value] rgb(-2, 3, 4)", () => {
    assert.strictEqual(resolve("rgb(-2, 3, 4)", {"format":"specifiedValue"}), "rgb(0, 3, 4)");
  });
  it("[test_valid_value] rgb(100, 200, 300)", () => {
    assert.strictEqual(resolve("rgb(100, 200, 300)", {"format":"specifiedValue"}), "rgb(100, 200, 255)");
  });
  it("[test_valid_value] rgb(20, 10, 0, -10)", () => {
    assert.strictEqual(resolve("rgb(20, 10, 0, -10)", {"format":"specifiedValue"}), "rgba(20, 10, 0, 0)");
  });
  it("[test_valid_value] rgb(100%, 200%, 300%)", () => {
    assert.strictEqual(resolve("rgb(100%, 200%, 300%)", {"format":"specifiedValue"}), "rgb(255, 255, 255)");
  });
  it("[test_valid_value] light-dark(black, white)", () => {
    assert.strictEqual(resolve("light-dark(black, white)", {"format":"specifiedValue"}), "light-dark(black, white)");
  });
});
