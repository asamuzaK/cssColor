/**
 * Auto-generated from WPT css/css-images/parsing/
 */
import { assert, describe, it } from 'vitest';
import { resolveGradient } from '../../../../src/index.js';

describe('WPT (css-images): conic-gradient-calc-angle-percentage-valid.html', () => {
  it("[test_valid_value] conic-gradient(red, calc(0deg + 100%), blue)", () => {
    assert.strictEqual(resolveGradient("conic-gradient(red, calc(0deg + 100%), blue)", {"format":"specifiedValue"}), "conic-gradient(red, calc(100% + 0deg), blue)");
  });
  it("[test_valid_value] conic-gradient(red calc(0deg + 100%), blue)", () => {
    assert.strictEqual(resolveGradient("conic-gradient(red calc(0deg + 100%), blue)", {"format":"specifiedValue"}), "conic-gradient(red calc(100% + 0deg), blue)");
  });
  it("[test_valid_value] conic-gradient(red calc(90deg + 50%), blue)", () => {
    assert.strictEqual(resolveGradient("conic-gradient(red calc(90deg + 50%), blue)", {"format":"specifiedValue"}), "conic-gradient(red calc(50% + 90deg), blue)");
  });
  it("[test_valid_value] conic-gradient(red calc(90deg + 0%), blue)", () => {
    assert.strictEqual(resolveGradient("conic-gradient(red calc(90deg + 0%), blue)", {"format":"specifiedValue"}), "conic-gradient(red calc(0% + 90deg), blue)");
  });
  it("[test_valid_value] conic-gradient(red calc(100% - 45deg), blue)", () => {
    assert.strictEqual(resolveGradient("conic-gradient(red calc(100% - 45deg), blue)", {"format":"specifiedValue"}), "conic-gradient(red calc(100% - 45deg), blue)");
  });
  it("[test_valid_value] repeating-conic-gradient(red calc(90deg + 50%), blue)", () => {
    assert.strictEqual(resolveGradient("repeating-conic-gradient(red calc(90deg + 50%), blue)", {"format":"specifiedValue"}), "repeating-conic-gradient(red calc(50% + 90deg), blue)");
  });
});
