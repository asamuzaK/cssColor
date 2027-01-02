/**
 * Auto-generated from WPT css/css-color/parsing/
 */
import { assert, describe, it } from 'vitest';
import { resolve } from '../../../../src/index.js';

describe('WPT (css-color): color-invalid-rgb.html', () => {
  it("[test_invalid_value] rgb(none, none, none)", () => {
    assert.strictEqual(resolve("rgb(none, none, none)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgba(none, none, none, none)", () => {
    assert.strictEqual(resolve("rgba(none, none, none, none)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgb(128, 0, none)", () => {
    assert.strictEqual(resolve("rgb(128, 0, none)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgb(255, 255, 255, none)", () => {
    assert.strictEqual(resolve("rgb(255, 255, 255, none)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgb(10%, 50%, 0)", () => {
    assert.strictEqual(resolve("rgb(10%, 50%, 0)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgb(255, 50%, 0%)", () => {
    assert.strictEqual(resolve("rgb(255, 50%, 0%)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgb(0, 0 0)", () => {
    assert.strictEqual(resolve("rgb(0, 0 0)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgb(0 0, 0)", () => {
    assert.strictEqual(resolve("rgb(0 0, 0)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgb(,0, 0, 0)", () => {
    assert.strictEqual(resolve("rgb(,0, 0, 0)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgb(0, 0, 0,)", () => {
    assert.strictEqual(resolve("rgb(0, 0, 0,)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgb(0, 0,, 0)", () => {
    assert.strictEqual(resolve("rgb(0, 0,, 0)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgb(0, 0, 0deg)", () => {
    assert.strictEqual(resolve("rgb(0, 0, 0deg)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgb(0, 0, light)", () => {
    assert.strictEqual(resolve("rgb(0, 0, light)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgb()", () => {
    assert.strictEqual(resolve("rgb()", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgb(0)", () => {
    assert.strictEqual(resolve("rgb(0)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgb(0, 0)", () => {
    assert.strictEqual(resolve("rgb(0, 0)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgb(0%)", () => {
    assert.strictEqual(resolve("rgb(0%)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgb(0%, 0%)", () => {
    assert.strictEqual(resolve("rgb(0%, 0%)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgba(10%, 50%, 0, 1)", () => {
    assert.strictEqual(resolve("rgba(10%, 50%, 0, 1)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgba(255, 50%, 0%, 1)", () => {
    assert.strictEqual(resolve("rgba(255, 50%, 0%, 1)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgba(0, 0, 0 0)", () => {
    assert.strictEqual(resolve("rgba(0, 0, 0 0)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgba(0, 0, 0, 0deg)", () => {
    assert.strictEqual(resolve("rgba(0, 0, 0, 0deg)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgba(0, 0, 0, light)", () => {
    assert.strictEqual(resolve("rgba(0, 0, 0, light)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgba()", () => {
    assert.strictEqual(resolve("rgba()", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgba(0)", () => {
    assert.strictEqual(resolve("rgba(0)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgba(0, 0, 0, 0, 0)", () => {
    assert.strictEqual(resolve("rgba(0, 0, 0, 0, 0)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgba(0%)", () => {
    assert.strictEqual(resolve("rgba(0%)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgba(0%, 0%)", () => {
    assert.strictEqual(resolve("rgba(0%, 0%)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgba(0%, 0%, 0%, 0%, 0%)", () => {
    assert.strictEqual(resolve("rgba(0%, 0%, 0%, 0%, 0%)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgb(257, 0, 5 / 0)", () => {
    assert.strictEqual(resolve("rgb(257, 0, 5 / 0)", {"format":"specifiedValue"}), '');
  });
});
