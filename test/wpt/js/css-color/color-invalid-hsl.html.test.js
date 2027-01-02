/**
 * Auto-generated from WPT css/css-color/parsing/
 */
import { assert, describe, it } from 'vitest';
import { resolve } from '../../../../src/index.js';

describe('WPT (css-color): color-invalid-hsl.html', () => {
  it("[test_invalid_value] hsl(none, none, none)", () => {
    assert.strictEqual(resolve("hsl(none, none, none)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hsla(none, none, none, none)", () => {
    assert.strictEqual(resolve("hsla(none, none, none, none)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hsl(none, 100%, 50%)", () => {
    assert.strictEqual(resolve("hsl(none, 100%, 50%)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hsla(120, 100%, 50%, none)", () => {
    assert.strictEqual(resolve("hsla(120, 100%, 50%, none)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hsl(10, 50%, 0)", () => {
    assert.strictEqual(resolve("hsl(10, 50%, 0)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hsl(50%, 50%, 0%)", () => {
    assert.strictEqual(resolve("hsl(50%, 50%, 0%)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hsl(0, 0% 0%)", () => {
    assert.strictEqual(resolve("hsl(0, 0% 0%)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hsl(0, 0%, light)", () => {
    assert.strictEqual(resolve("hsl(0, 0%, light)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hsl()", () => {
    assert.strictEqual(resolve("hsl()", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hsl(0)", () => {
    assert.strictEqual(resolve("hsl(0)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hsl(0, 0%)", () => {
    assert.strictEqual(resolve("hsl(0, 0%)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hsl(0, 50, 30%)", () => {
    assert.strictEqual(resolve("hsl(0, 50, 30%)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hsl(0, 50%, 30)", () => {
    assert.strictEqual(resolve("hsl(0, 50%, 30)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hsla(10, 50%, 0, 1)", () => {
    assert.strictEqual(resolve("hsla(10, 50%, 0, 1)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hsla(50%, 50%, 0%, 1)", () => {
    assert.strictEqual(resolve("hsla(50%, 50%, 0%, 1)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hsla(0, 0% 0%, 1)", () => {
    assert.strictEqual(resolve("hsla(0, 0% 0%, 1)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hsla(0, 0%, light, 1)", () => {
    assert.strictEqual(resolve("hsla(0, 0%, light, 1)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hsla()", () => {
    assert.strictEqual(resolve("hsla()", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hsla(0)", () => {
    assert.strictEqual(resolve("hsla(0)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hsla(0, 0%)", () => {
    assert.strictEqual(resolve("hsla(0, 0%)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hsla(0, 0%, 0%, 1, 0%)", () => {
    assert.strictEqual(resolve("hsla(0, 0%, 0%, 1, 0%)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hsl(0, 50, 30%, 1)", () => {
    assert.strictEqual(resolve("hsl(0, 50, 30%, 1)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hsl(0, 50%, 30, 1)", () => {
    assert.strictEqual(resolve("hsl(0, 50%, 30, 1)", {"format":"specifiedValue"}), '');
  });
});
