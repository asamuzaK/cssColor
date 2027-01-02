/**
 * Auto-generated from WPT css/css-color/parsing/
 */
import { assert, describe, it } from 'vitest';
import { resolve } from '../../../../src/index.js';

describe('WPT (css-color): color-computed.html', () => {
  it.skip("[test_computed_value] currentcolor", () => {
    assert.strictEqual(resolve("currentcolor"), "rgb(255, 0, 0)");
  });
  it("[test_computed_value] transparent", () => {
    assert.strictEqual(resolve("transparent"), "rgba(0, 0, 0, 0)");
  });
  it("[test_computed_value] red", () => {
    assert.strictEqual(resolve("red"), "rgb(255, 0, 0)");
  });
  it("[test_computed_value] magenta", () => {
    assert.strictEqual(resolve("magenta"), "rgb(255, 0, 255)");
  });
  it("[test_computed_value] #234", () => {
    assert.strictEqual(resolve("#234"), "rgb(34, 51, 68)");
  });
  it("[test_computed_value] #FEDCBA", () => {
    assert.strictEqual(resolve("#FEDCBA"), "rgb(254, 220, 186)");
  });
  it("[test_computed_value] rgb(2, 3, 4)", () => {
    assert.strictEqual(resolve("rgb(2, 3, 4)"), "rgb(2, 3, 4)");
  });
  it("[test_computed_value] rgb(100%, 0%, 0%)", () => {
    assert.strictEqual(resolve("rgb(100%, 0%, 0%)"), "rgb(255, 0, 0)");
  });
  it("[test_computed_value] rgba(2, 3, 4, 0.5)", () => {
    assert.strictEqual(resolve("rgba(2, 3, 4, 0.5)"), "rgba(2, 3, 4, 0.5)");
  });
  it("[test_computed_value] rgba(2, 3, 4, 50%)", () => {
    assert.strictEqual(resolve("rgba(2, 3, 4, 50%)"), "rgba(2, 3, 4, 0.5)");
  });
  it("[test_computed_value] hsl(120, 100%, 50%)", () => {
    assert.strictEqual(resolve("hsl(120, 100%, 50%)"), "rgb(0, 255, 0)");
  });
  it("[test_computed_value] hsla(120, 100%, 50%, 0.25)", () => {
    assert.strictEqual(resolve("hsla(120, 100%, 50%, 0.25)"), "rgba(0, 255, 0, 0.25)");
  });
  it("[test_computed_value] rgb(-2, 3, 4)", () => {
    assert.strictEqual(resolve("rgb(-2, 3, 4)"), "rgb(0, 3, 4)");
  });
  it("[test_computed_value] rgb(100, 200, 300)", () => {
    assert.strictEqual(resolve("rgb(100, 200, 300)"), "rgb(100, 200, 255)");
  });
  it("[test_computed_value] rgb(20, 10, 0, -10)", () => {
    assert.strictEqual(resolve("rgb(20, 10, 0, -10)"), "rgba(20, 10, 0, 0)");
  });
  it("[test_computed_value] rgb(100%, 200%, 300%)", () => {
    assert.strictEqual(resolve("rgb(100%, 200%, 300%)"), "rgb(255, 255, 255)");
  });
});
