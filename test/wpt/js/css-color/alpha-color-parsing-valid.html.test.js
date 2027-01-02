/**
 * Auto-generated from WPT css/css-color/parsing/
 */
import { assert, describe, it } from 'vitest';
import { resolve } from '../../../../src/index.js';

describe('WPT (css-color): alpha-color-parsing-valid.html', () => {
  it("[test_valid_value] alpha(from red / 0.5)", () => {
    assert.strictEqual(resolve("alpha(from red / 0.5)", {"format":"specifiedValue"}), "alpha(from red / 0.5)");
  });
  it("[test_valid_value] alpha(from blue / 1)", () => {
    assert.strictEqual(resolve("alpha(from blue / 1)", {"format":"specifiedValue"}), "alpha(from blue / 1)");
  });
  it("[test_valid_value] alpha(from green / 0)", () => {
    assert.strictEqual(resolve("alpha(from green / 0)", {"format":"specifiedValue"}), "alpha(from green / 0)");
  });
  it("[test_valid_value] alpha(from rgba(0, 0, 0, 0.5) / 1)", () => {
    assert.strictEqual(resolve("alpha(from rgba(0, 0, 0, 0.5) / 1)", {"format":"specifiedValue"}), "alpha(from rgba(0, 0, 0, 0.5) / 1)");
  });
  it("[test_valid_value] alpha(from currentcolor / 1)", () => {
    assert.strictEqual(resolve("alpha(from currentcolor / 1)", {"format":"specifiedValue"}), "alpha(from currentcolor / 1)");
  });
  it("[test_valid_value] alpha(from currentcolor / 100%)", () => {
    assert.strictEqual(resolve("alpha(from currentcolor / 100%)", {"format":"specifiedValue"}), "alpha(from currentcolor / 100%)");
  });
  it("[test_valid_value] alpha(from alpha(from currentcolor / 0.5) / 1)", () => {
    assert.strictEqual(resolve("alpha(from alpha(from currentcolor / 0.5) / 1)", {"format":"specifiedValue"}), "alpha(from alpha(from currentcolor / 0.5) / 1)");
  });
  it("[test_valid_value] alpha(from red / 50%)", () => {
    assert.strictEqual(resolve("alpha(from red / 50%)", {"format":"specifiedValue"}), "alpha(from red / 50%)");
  });
  it("[test_valid_value] alpha(from red / 0%)", () => {
    assert.strictEqual(resolve("alpha(from red / 0%)", {"format":"specifiedValue"}), "alpha(from red / 0%)");
  });
  it("[test_valid_value] alpha(from red / 100%)", () => {
    assert.strictEqual(resolve("alpha(from red / 100%)", {"format":"specifiedValue"}), "alpha(from red / 100%)");
  });
  it("[test_valid_value] alpha(from red / none)", () => {
    assert.strictEqual(resolve("alpha(from red / none)", {"format":"specifiedValue"}), "alpha(from red / none)");
  });
  it("[test_valid_value] alpha(from currentcolor / alpha)", () => {
    assert.strictEqual(resolve("alpha(from currentcolor / alpha)", {"format":"specifiedValue"}), "alpha(from currentcolor / alpha)");
  });
  it("[test_valid_value] alpha(from currentcolor / calc(alpha * 0.5))", () => {
    assert.strictEqual(resolve("alpha(from currentcolor / calc(alpha * 0.5))", {"format":"specifiedValue"}), "alpha(from currentcolor / calc(0.5 * alpha))");
  });
  it("[test_valid_value] alpha(from currentcolor / calc(alpha + 0.1))", () => {
    assert.strictEqual(resolve("alpha(from currentcolor / calc(alpha + 0.1))", {"format":"specifiedValue"}), "alpha(from currentcolor / calc(0.1 + alpha))");
  });
  it("[test_valid_value] color-mix(in srgb, alpha(from red / 0.5), blue)", () => {
    assert.strictEqual(resolve("color-mix(in srgb, alpha(from red / 0.5), blue)", {"format":"specifiedValue"}), "color-mix(in srgb, alpha(from red / 0.5), blue)");
  });
  it("[test_valid_value] rgb(from alpha(from currentcolor / 0.5) r g b)", () => {
    assert.strictEqual(resolve("rgb(from alpha(from currentcolor / 0.5) r g b)", {"format":"specifiedValue"}), "rgb(from alpha(from currentcolor / 0.5) r g b)");
  });
  it("[test_valid_value] alpha(from color-mix(in srgb, red, blue) / 0.5)", () => {
    assert.strictEqual(resolve("alpha(from color-mix(in srgb, red, blue) / 0.5)", {"format":"specifiedValue"}), "alpha(from color-mix(in srgb, red, blue) / 0.5)");
  });
  it("[test_valid_value] alpha(from rgb(from red r g b) / 0.8)", () => {
    assert.strictEqual(resolve("alpha(from rgb(from red r g b) / 0.8)", {"format":"specifiedValue"}), "alpha(from rgb(from red r g b) / 0.8)");
  });
  it("[test_valid_value] alpha(from color(display-p3 1 0 0) / 0.5)", () => {
    assert.strictEqual(resolve("alpha(from color(display-p3 1 0 0) / 0.5)", {"format":"specifiedValue"}), "alpha(from color(display-p3 1 0 0) / 0.5)");
  });
  it("[test_valid_value] alpha(from lab(50 20 -30) / 0.5)", () => {
    assert.strictEqual(resolve("alpha(from lab(50 20 -30) / 0.5)", {"format":"specifiedValue"}), "alpha(from lab(50 20 -30) / 0.5)");
  });
  it("[test_valid_value] alpha(from oklch(0.5 0.2 120) / 0.5)", () => {
    assert.strictEqual(resolve("alpha(from oklch(0.5 0.2 120) / 0.5)", {"format":"specifiedValue"}), "alpha(from oklch(0.5 0.2 120) / 0.5)");
  });
  it("[test_valid_value] alpha(from currentcolor / 0.5)", () => {
    assert.strictEqual(resolve("alpha(from currentcolor / 0.5)", {"format":"specifiedValue"}), "alpha(from currentcolor / 0.5)");
  });
  it("[test_valid_value] alpha(from red / 2)", () => {
    assert.strictEqual(resolve("alpha(from red / 2)", {"format":"specifiedValue"}), "alpha(from red / 2)");
  });
  it("[test_valid_value] alpha(from red / -1)", () => {
    assert.strictEqual(resolve("alpha(from red / -1)", {"format":"specifiedValue"}), "alpha(from red / -1)");
  });
  it("[test_valid_value] alpha(from rgba(255, 0, 0, 0.8) / alpha)", () => {
    assert.strictEqual(resolve("alpha(from rgba(255, 0, 0, 0.8) / alpha)", {"format":"specifiedValue"}), "alpha(from rgba(255, 0, 0, 0.8) / alpha)");
  });
  it("[test_valid_value] alpha(from color(srgb 1 0 0) / 50%)", () => {
    assert.strictEqual(resolve("alpha(from color(srgb 1 0 0) / 50%)", {"format":"specifiedValue"}), "alpha(from color(srgb 1 0 0) / 50%)");
  });
  it("[test_valid_value] alpha(from oklab(0.5 0.2 -0.3) / 0.5)", () => {
    assert.strictEqual(resolve("alpha(from oklab(0.5 0.2 -0.3) / 0.5)", {"format":"specifiedValue"}), "alpha(from oklab(0.5 0.2 -0.3) / 0.5)");
  });
  it("[test_valid_value] alpha(from lch(50% 20 30) / 0.5)", () => {
    assert.strictEqual(resolve("alpha(from lch(50% 20 30) / 0.5)", {"format":"specifiedValue"}), "alpha(from lch(50 20 30) / 0.5)");
  });
  it("[test_valid_value] alpha(from hsl(120 50% 50%) / 0.5)", () => {
    assert.strictEqual(resolve("alpha(from hsl(120 50% 50%) / 0.5)", {"format":"specifiedValue"}), "alpha(from rgb(64, 191, 64) / 0.5)");
  });
  it("[test_valid_value] alpha(from hwb(120 0% 0%) / 0.5)", () => {
    assert.strictEqual(resolve("alpha(from hwb(120 0% 0%) / 0.5)", {"format":"specifiedValue"}), "alpha(from rgb(0, 255, 0) / 0.5)");
  });
  it.skip("[test_valid_value] alpha(from ActiveText / 0.5)", () => {
    assert.strictEqual(resolve("alpha(from ActiveText / 0.5)", {"format":"specifiedValue"}), "alpha(from activetext / 0.5)");
  });
  it.skip("[test_valid_value] alpha(from green / sibling-index())", () => {
    assert.strictEqual(resolve("alpha(from green / sibling-index())", {"format":"specifiedValue"}), "alpha(from green / sibling-index())");
  });
  it.skip("[test_valid_value] alpha(from green / sibling-count())", () => {
    assert.strictEqual(resolve("alpha(from green / sibling-count())", {"format":"specifiedValue"}), "alpha(from green / sibling-count())");
  });
  it.skip("[test_valid_value] alpha(from green / calc(sibling-index() * 0.2))", () => {
    assert.strictEqual(resolve("alpha(from green / calc(sibling-index() * 0.2))", {"format":"specifiedValue"}), "alpha(from green / calc(0.2 * sibling-index()))");
  });
  it("[test_valid_value] alpha(from red / var(--alpha))", () => {
    assert.strictEqual(resolve("alpha(from red / var(--alpha))", {"format":"specifiedValue"}), "alpha(from red / var(--alpha))");
  });
  it("[test_valid_value] alpha(from alpha(from currentcolor / 0.5) / alpha)", () => {
    assert.strictEqual(resolve("alpha(from alpha(from currentcolor / 0.5) / alpha)", {"format":"specifiedValue"}), "alpha(from alpha(from currentcolor / 0.5) / alpha)");
  });
  it("[test_valid_value] alpha(from alpha(from currentcolor / 0.5) / calc(alpha + 0.25))", () => {
    assert.strictEqual(resolve("alpha(from alpha(from currentcolor / 0.5) / calc(alpha + 0.25))", {"format":"specifiedValue"}), "alpha(from alpha(from currentcolor / 0.5) / calc(0.25 + alpha))");
  });
  it("[test_valid_value] rgb(from alpha(from red / 0.5) r g b / alpha)", () => {
    assert.strictEqual(resolve("rgb(from alpha(from red / 0.5) r g b / alpha)", {"format":"specifiedValue"}), "rgb(from alpha(from red / 0.5) r g b / alpha)");
  });
  it("[test_valid_value] hsl(from alpha(from currentcolor / 0.5) h s l / alpha)", () => {
    assert.strictEqual(resolve("hsl(from alpha(from currentcolor / 0.5) h s l / alpha)", {"format":"specifiedValue"}), "hsl(from alpha(from currentcolor / 0.5) h s l / alpha)");
  });
  it("[test_valid_value] hwb(from alpha(from currentcolor / 0.5) h w b / alpha)", () => {
    assert.strictEqual(resolve("hwb(from alpha(from currentcolor / 0.5) h w b / alpha)", {"format":"specifiedValue"}), "hwb(from alpha(from currentcolor / 0.5) h w b / alpha)");
  });
  it("[test_valid_value] lab(from alpha(from currentcolor / 0.5) l a b / alpha)", () => {
    assert.strictEqual(resolve("lab(from alpha(from currentcolor / 0.5) l a b / alpha)", {"format":"specifiedValue"}), "lab(from alpha(from currentcolor / 0.5) l a b / alpha)");
  });
  it("[test_valid_value] lch(from alpha(from currentcolor / 0.5) l c h / alpha)", () => {
    assert.strictEqual(resolve("lch(from alpha(from currentcolor / 0.5) l c h / alpha)", {"format":"specifiedValue"}), "lch(from alpha(from currentcolor / 0.5) l c h / alpha)");
  });
  it("[test_valid_value] oklab(from alpha(from currentcolor / 0.5) l a b / alpha)", () => {
    assert.strictEqual(resolve("oklab(from alpha(from currentcolor / 0.5) l a b / alpha)", {"format":"specifiedValue"}), "oklab(from alpha(from currentcolor / 0.5) l a b / alpha)");
  });
  it("[test_valid_value] oklch(from alpha(from currentcolor / 0.5) l c h / alpha)", () => {
    assert.strictEqual(resolve("oklch(from alpha(from currentcolor / 0.5) l c h / alpha)", {"format":"specifiedValue"}), "oklch(from alpha(from currentcolor / 0.5) l c h / alpha)");
  });
  it("[test_valid_value] color(from alpha(from currentcolor / 0.5) display-p3 r g b / alpha)", () => {
    assert.strictEqual(resolve("color(from alpha(from currentcolor / 0.5) display-p3 r g b / alpha)", {"format":"specifiedValue"}), "color(from alpha(from currentcolor / 0.5) display-p3 r g b / alpha)");
  });
});
