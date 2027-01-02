/**
 * Auto-generated from WPT css/css-images/parsing/
 */
import { assert, describe, it } from 'vitest';
import { resolveGradient } from '../../../../src/index.js';

describe('WPT (css-images): gradient-color-mix-variadic-computed.html', () => {
  it("[test_computed_value] linear-gradient(color-mix(in srgb, red, lime, blue), blue)", () => {
    assert.strictEqual(resolveGradient("linear-gradient(color-mix(in srgb, red, lime, blue), blue)"), "linear-gradient(color(srgb 0.333333 0.333333 0.333333), rgb(0, 0, 255))");
  });
  it("[test_computed_value] radial-gradient(color-mix(in srgb, red, lime, blue) 10%, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(color-mix(in srgb, red, lime, blue) 10%, blue)"), "radial-gradient(color(srgb 0.333333 0.333333 0.333333) 10%, rgb(0, 0, 255))");
  });
  it("[test_computed_value] conic-gradient(color-mix(in srgb, red 50%, lime, blue), blue)", () => {
    assert.strictEqual(resolveGradient("conic-gradient(color-mix(in srgb, red 50%, lime, blue), blue)"), "conic-gradient(color(srgb 0.5 0.25 0.25), rgb(0, 0, 255))");
  });
  it("[test_computed_value] linear-gradient(color-mix(in srgb, rgb(85 85 85)), blue)", () => {
    assert.strictEqual(resolveGradient("linear-gradient(color-mix(in srgb, rgb(85 85 85)), blue)"), "linear-gradient(color(srgb 0.333333 0.333333 0.333333), rgb(0, 0, 255))");
  });
});
