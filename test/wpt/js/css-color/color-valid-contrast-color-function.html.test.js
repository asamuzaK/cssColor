/**
 * Auto-generated from WPT css/css-color/parsing/
 */
import { assert, describe, it } from 'vitest';
import { resolve } from '../../../../src/index.js';

describe('WPT (css-color): color-valid-contrast-color-function.html', () => {
  it("[test_valid_value] contrast-color(white)", () => {
    assert.strictEqual(resolve("contrast-color(white)", {"format":"specifiedValue"}), "contrast-color(white)");
  });
  it("[test_valid_value] contrast-color(black)", () => {
    assert.strictEqual(resolve("contrast-color(black)", {"format":"specifiedValue"}), "contrast-color(black)");
  });
  it("[test_valid_value] contrast-color(pink)", () => {
    assert.strictEqual(resolve("contrast-color(pink)", {"format":"specifiedValue"}), "contrast-color(pink)");
  });
  it("[test_valid_value] contrast-color(color(srgb 1 0 1 / 0.5))", () => {
    assert.strictEqual(resolve("contrast-color(color(srgb 1 0 1 / 0.5))", {"format":"specifiedValue"}), "contrast-color(color(srgb 1 0 1 / 0.5))");
  });
  it("[test_valid_value] contrast-color(lab(0.2 0.5 0.2))", () => {
    assert.strictEqual(resolve("contrast-color(lab(0.2 0.5 0.2))", {"format":"specifiedValue"}), "contrast-color(lab(0.2 0.5 0.2))");
  });
  it("[test_valid_value] contrast-color(color(srgb 10 10 10))", () => {
    assert.strictEqual(resolve("contrast-color(color(srgb 10 10 10))", {"format":"specifiedValue"}), "contrast-color(color(srgb 10 10 10))");
  });
  it("[test_valid_value] contrast-color(color(srgb -10 -10 -10))", () => {
    assert.strictEqual(resolve("contrast-color(color(srgb -10 -10 -10))", {"format":"specifiedValue"}), "contrast-color(color(srgb -10 -10 -10))");
  });
  it("[test_valid_value] contrast-color(contrast-color(pink))", () => {
    assert.strictEqual(resolve("contrast-color(contrast-color(pink))", {"format":"specifiedValue"}), "contrast-color(contrast-color(pink))");
  });
  it("[test_valid_value] contrast-color(currentcolor)", () => {
    assert.strictEqual(resolve("contrast-color(currentcolor)", {"format":"specifiedValue"}), "contrast-color(currentcolor)");
  });
  it("[test_valid_value] contrast-color(color(srgb calc(0.5) calc(1 + 1 / 1) 1 / .5))", () => {
    assert.oneOf(resolve("contrast-color(color(srgb calc(0.5) calc(1 + 1 / 1) 1 / .5))", {"format":"specifiedValue"}), ["contrast-color(color(srgb calc(0.5) calc(2) 1 / 0.5))","contrast-color(color(srgb 0.5 2 1 / 0.5))"]);
  });
  it("[test_valid_value] color-mix(contrast-color(blue) 100%, purple 0%)", () => {
    assert.strictEqual(resolve("color-mix(contrast-color(blue) 100%, purple 0%)", {"format":"specifiedValue"}), "color-mix(contrast-color(blue) 100%, purple 0%)");
  });
  it("[test_valid_value] rgb(from contrast-color(blue) r g b)", () => {
    assert.strictEqual(resolve("rgb(from contrast-color(blue) r g b)", {"format":"specifiedValue"}), "rgb(from contrast-color(blue) r g b)");
  });
  it("[test_valid_value] contrast-color(color-mix(blue, green))", () => {
    assert.strictEqual(resolve("contrast-color(color-mix(blue, green))", {"format":"specifiedValue"}), "contrast-color(color-mix(blue, green))");
  });
  it("[test_valid_value] contrast-color(rgb(from blue r g b))", () => {
    assert.strictEqual(resolve("contrast-color(rgb(from blue r g b))", {"format":"specifiedValue"}), "contrast-color(rgb(from blue r g b))");
  });
  it.skip("[test_valid_value] contrast-color(buttonface)", () => {
    assert.strictEqual(resolve("contrast-color(buttonface)", {"format":"specifiedValue"}), "contrast-color(buttonface)");
  });
  it("[test_valid_value] contrast-color(transparent)", () => {
    assert.strictEqual(resolve("contrast-color(transparent)", {"format":"specifiedValue"}), "contrast-color(transparent)");
  });
  it("[test_valid_value] contrast-color(rgba(255, 255, 255, 0.2))", () => {
    assert.strictEqual(resolve("contrast-color(rgba(255, 255, 255, 0.2))", {"format":"specifiedValue"}), "contrast-color(rgba(255, 255, 255, 0.2))");
  });
});
