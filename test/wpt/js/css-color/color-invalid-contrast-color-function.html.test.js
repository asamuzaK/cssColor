/**
 * Auto-generated from WPT css/css-color/parsing/
 */
import { assert, describe, it } from 'vitest';
import { resolve } from '../../../../src/index.js';

describe('WPT (css-color): color-invalid-contrast-color-function.html', () => {
  it("[test_invalid_value] contrast-color()", () => {
    assert.strictEqual(resolve("contrast-color()", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] contrast-color(1)", () => {
    assert.strictEqual(resolve("contrast-color(1)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] contrast-color(max)", () => {
    assert.strictEqual(resolve("contrast-color(max)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] contrast-color(max max)", () => {
    assert.strictEqual(resolve("contrast-color(max max)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] contrast-color(max white)", () => {
    assert.strictEqual(resolve("contrast-color(max white)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] contrast-color(white white)", () => {
    assert.strictEqual(resolve("contrast-color(white white)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] contrast-color(white max)", () => {
    assert.strictEqual(resolve("contrast-color(white max)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] contrast-color(white min)", () => {
    assert.strictEqual(resolve("contrast-color(white min)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] contrast-color(white max bar)", () => {
    assert.strictEqual(resolve("contrast-color(white max bar)", {"format":"specifiedValue"}), '');
  });
});
