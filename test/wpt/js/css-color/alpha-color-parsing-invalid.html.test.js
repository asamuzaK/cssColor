/**
 * Auto-generated from WPT css/css-color/parsing/
 */
import { assert, describe, it } from 'vitest';
import { resolve } from '../../../../src/index.js';

describe('WPT (css-color): alpha-color-parsing-invalid.html', () => {
  it("[test_invalid_value] alpha(red / 0.5)", () => {
    assert.strictEqual(resolve("alpha(red / 0.5)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] alpha()", () => {
    assert.strictEqual(resolve("alpha()", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] alpha(from / 0.5)", () => {
    assert.strictEqual(resolve("alpha(from / 0.5)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] alpha(from)", () => {
    assert.strictEqual(resolve("alpha(from)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] alpha(from red)", () => {
    assert.strictEqual(resolve("alpha(from red)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] alpha(from currentcolor)", () => {
    assert.strictEqual(resolve("alpha(from currentcolor)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] alpha(from rgba(255, 0, 0, 0.3))", () => {
    assert.strictEqual(resolve("alpha(from rgba(255, 0, 0, 0.3))", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] alpha(from alpha(from currentcolor / 0.5))", () => {
    assert.strictEqual(resolve("alpha(from alpha(from currentcolor / 0.5))", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] alpha(from alpha(from currentcolor) / 0.5)", () => {
    assert.strictEqual(resolve("alpha(from alpha(from currentcolor) / 0.5)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] alpha(from red / 0.5 0.5)", () => {
    assert.strictEqual(resolve("alpha(from red / 0.5 0.5)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] alpha(from red 0.5)", () => {
    assert.strictEqual(resolve("alpha(from red 0.5)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] alpha(from red r g b / 0.5)", () => {
    assert.strictEqual(resolve("alpha(from red r g b / 0.5)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] alpha(from 42 / 0.5)", () => {
    assert.strictEqual(resolve("alpha(from 42 / 0.5)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] alpha(from none / 0.5)", () => {
    assert.strictEqual(resolve("alpha(from none / 0.5)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] alpha(from red /)", () => {
    assert.strictEqual(resolve("alpha(from red /)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] alpha(from red / / 0.5)", () => {
    assert.strictEqual(resolve("alpha(from red / / 0.5)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] alpha(from red / 0.5 / 0.5)", () => {
    assert.strictEqual(resolve("alpha(from red / 0.5 / 0.5)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] alpha(from red / alpha alpha)", () => {
    assert.strictEqual(resolve("alpha(from red / alpha alpha)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] alpha(from red, blue)", () => {
    assert.strictEqual(resolve("alpha(from red, blue)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] alpha(from red / r)", () => {
    assert.strictEqual(resolve("alpha(from red / r)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] alpha(from red / l)", () => {
    assert.strictEqual(resolve("alpha(from red / l)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] alpha(from red / red)", () => {
    assert.strictEqual(resolve("alpha(from red / red)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] alpha(from red / calc(r * 0.5))", () => {
    assert.strictEqual(resolve("alpha(from red / calc(r * 0.5))", {"format":"specifiedValue"}), '');
  });
});
