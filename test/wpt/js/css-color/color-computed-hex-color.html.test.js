/**
 * Auto-generated from WPT css/css-color/parsing/
 */
import { assert, describe, it } from 'vitest';
import { resolve } from '../../../../src/index.js';

describe('WPT (css-color): color-computed-hex-color.html', () => {
  it("[test_computed_value] #fff", () => {
    assert.strictEqual(resolve("#fff"), "rgb(255, 255, 255)");
  });
  it("[test_computed_value] #ffff", () => {
    assert.strictEqual(resolve("#ffff"), "rgb(255, 255, 255)");
  });
  it("[test_computed_value] #ffffff", () => {
    assert.strictEqual(resolve("#ffffff"), "rgb(255, 255, 255)");
  });
  it("[test_computed_value] #ffffffff", () => {
    assert.strictEqual(resolve("#ffffffff"), "rgb(255, 255, 255)");
  });
  it("[test_computed_value] #FFCc99", () => {
    assert.strictEqual(resolve("#FFCc99"), "rgb(255, 204, 153)");
  });
  it("[test_computed_value] #369", () => {
    assert.strictEqual(resolve("#369"), "rgb(51, 102, 153)");
  });
});
