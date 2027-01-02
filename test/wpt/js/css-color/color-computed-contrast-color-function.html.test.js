/**
 * Auto-generated from WPT css/css-color/parsing/
 */
import { assert, describe, it } from 'vitest';
import { resolve } from '../../../../src/index.js';

describe('WPT (css-color): color-computed-contrast-color-function.html', () => {
  it("[test_computed_value] contrast-color(white)", () => {
    assert.oneOf(resolve("contrast-color(white)"), ["rgb(0, 0, 0)","rgb(255, 255, 255)"]);
  });
  it("[test_computed_value] contrast-color(black)", () => {
    assert.oneOf(resolve("contrast-color(black)"), ["rgb(0, 0, 0)","rgb(255, 255, 255)"]);
  });
  it("[test_computed_value] contrast-color(pink)", () => {
    assert.oneOf(resolve("contrast-color(pink)"), ["rgb(0, 0, 0)","rgb(255, 255, 255)"]);
  });
  it("[test_computed_value] contrast-color(color(srgb 1 0 1 / 0.5))", () => {
    assert.oneOf(resolve("contrast-color(color(srgb 1 0 1 / 0.5))"), ["rgb(0, 0, 0)","rgb(255, 255, 255)"]);
  });
  it("[test_computed_value] contrast-color(lab(0.2 0.5 0.2))", () => {
    assert.oneOf(resolve("contrast-color(lab(0.2 0.5 0.2))"), ["rgb(0, 0, 0)","rgb(255, 255, 255)"]);
  });
  it("[test_computed_value] contrast-color(color(srgb 10 10 10))", () => {
    assert.oneOf(resolve("contrast-color(color(srgb 10 10 10))"), ["rgb(0, 0, 0)","rgb(255, 255, 255)"]);
  });
  it("[test_computed_value] contrast-color(color(srgb -10 -10 -10))", () => {
    assert.oneOf(resolve("contrast-color(color(srgb -10 -10 -10))"), ["rgb(0, 0, 0)","rgb(255, 255, 255)"]);
  });
  it("[test_computed_value] contrast-color(contrast-color(pink))", () => {
    assert.oneOf(resolve("contrast-color(contrast-color(pink))"), ["rgb(0, 0, 0)","rgb(255, 255, 255)"]);
  });
  it.skip("[test_computed_value] contrast-color(currentcolor)", () => {
    assert.oneOf(resolve("contrast-color(currentcolor)"), ["rgb(0, 0, 0)","rgb(255, 255, 255)"]);
  });
  it.skip("[test_computed_value] contrast-color(color(srgb calc(1 + 1 / 1) calc(1 + 1 / 1) calc(1 + 1 / 1)))", () => {
    assert.oneOf(resolve("contrast-color(color(srgb calc(1 + 1 / 1) calc(1 + 1 / 1) calc(1 + 1 / 1)))"), ["rgb(0, 0, 0)","rgb(255, 255, 255)"]);
  });
  it("[test_computed_value] color-mix(in srgb, contrast-color(blue) 100%, purple)", () => {
    assert.oneOf(resolve("color-mix(in srgb, contrast-color(blue) 100%, purple)"), ["color(srgb 0 0 0)","color(srgb 1 1 1)"]);
  });
  it("[test_computed_value] rgb(from contrast-color(blue) r g b)", () => {
    assert.oneOf(resolve("rgb(from contrast-color(blue) r g b)"), ["color(srgb 0 0 0)","color(srgb 1 1 1)"]);
  });
  it("[test_computed_value] contrast-color(color-mix(blue, green))", () => {
    assert.oneOf(resolve("contrast-color(color-mix(blue, green))"), ["rgb(0, 0, 0)","rgb(255, 255, 255)"]);
  });
  it("[test_computed_value] contrast-color(rgb(from orange r g b))", () => {
    assert.oneOf(resolve("contrast-color(rgb(from orange r g b))"), ["rgb(0, 0, 0)","rgb(255, 255, 255)"]);
  });
  it.skip("[test_computed_value] contrast-color(buttonface)", () => {
    assert.oneOf(resolve("contrast-color(buttonface)"), ["rgb(0, 0, 0)","rgb(255, 255, 255)"]);
  });
  it("[test_computed_value] contrast-color(transparent)", () => {
    assert.oneOf(resolve("contrast-color(transparent)"), ["rgb(0, 0, 0)","rgb(255, 255, 255)"]);
  });
  it("[test_computed_value] contrast-color(rgba(255, 255, 255, 0.2))", () => {
    assert.oneOf(resolve("contrast-color(rgba(255, 255, 255, 0.2))"), ["rgb(0, 0, 0)","rgb(255, 255, 255)"]);
  });
});
