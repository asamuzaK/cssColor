/**
 * Auto-generated from WPT css-color/parsing
 */
import { assert, describe, it } from 'vitest';
import { resolve } from '../../../src/index.js';

describe('WPT: alpha-color-computed.html', () => {
  it.skip("[test_computed_value] alpha(from red / 0.5)", () => {
    assert.strictEqual(resolve("alpha(from red / 0.5)"), "color(srgb 1 0 0 / 0.5)");
  });
  it.skip("[test_computed_value] alpha(from blue / 0)", () => {
    assert.strictEqual(resolve("alpha(from blue / 0)"), "color(srgb 0 0 1 / 0)");
  });
  it.skip("[test_computed_value] alpha(from rebeccapurple / 1)", () => {
    assert.strictEqual(resolve("alpha(from rebeccapurple / 1)"), "color(srgb 0.4 0.2 0.6)");
  });
  it.skip("[test_computed_value] alpha(from red / 50%)", () => {
    assert.strictEqual(resolve("alpha(from red / 50%)"), "color(srgb 1 0 0 / 0.5)");
  });
  it.skip("[test_computed_value] alpha(from red / 0%)", () => {
    assert.strictEqual(resolve("alpha(from red / 0%)"), "color(srgb 1 0 0 / 0)");
  });
  it.skip("[test_computed_value] alpha(from red / none)", () => {
    assert.strictEqual(resolve("alpha(from red / none)"), "color(srgb 1 0 0 / none)");
  });
  it.skip("[test_computed_value] color-mix(in srgb, rgb(255 0 0 / 0.5), alpha(from red / none))", () => {
    assert.strictEqual(resolve("color-mix(in srgb, rgb(255 0 0 / 0.5), alpha(from red / none))"), "color(srgb 1 0 0 / 0.5)");
  });
  it.skip("[test_computed_value] alpha(from red / 2)", () => {
    assert.strictEqual(resolve("alpha(from red / 2)"), "color(srgb 1 0 0)");
  });
  it.skip("[test_computed_value] alpha(from red / -1)", () => {
    assert.strictEqual(resolve("alpha(from red / -1)"), "color(srgb 1 0 0 / 0)");
  });
  it.skip("[test_computed_value] alpha(from rgba(255, 0, 0, 0.3) / 0.8)", () => {
    assert.strictEqual(resolve("alpha(from rgba(255, 0, 0, 0.3) / 0.8)"), "color(srgb 1 0 0 / 0.8)");
  });
  it.skip("[test_computed_value] alpha(from color(display-p3 1 0 0) / 0.5)", () => {
    assert.strictEqual(resolve("alpha(from color(display-p3 1 0 0) / 0.5)"), "color(display-p3 1 0 0 / 0.5)");
  });
  it.skip("[test_computed_value] alpha(from color(srgb 1 0 0) / 0.5)", () => {
    assert.strictEqual(resolve("alpha(from color(srgb 1 0 0) / 0.5)"), "color(srgb 1 0 0 / 0.5)");
  });
  it.skip("[test_computed_value] alpha(from color(srgb 1 0 0) / 50%)", () => {
    assert.strictEqual(resolve("alpha(from color(srgb 1 0 0) / 50%)"), "color(srgb 1 0 0 / 0.5)");
  });
  it.skip("[test_computed_value] alpha(from rgba(255, 0, 0, 0.8) / calc(alpha + 0.1))", () => {
    assert.strictEqual(resolve("alpha(from rgba(255, 0, 0, 0.8) / calc(alpha + 0.1))"), "color(srgb 1 0 0 / 0.9)");
  });
  it.skip("[test_computed_value] alpha(from rebeccapurple / calc(alpha / 1))", () => {
    assert.strictEqual(resolve("alpha(from rebeccapurple / calc(alpha / 1))"), "color(srgb 0.4 0.2 0.6)");
  });
  it.skip("[test_computed_value] alpha(from alpha(from red / 0.5) / calc(alpha + 0.25))", () => {
    assert.strictEqual(resolve("alpha(from alpha(from red / 0.5) / calc(alpha + 0.25))"), "color(srgb 1 0 0 / 0.75)");
  });
  it.skip("[test_computed_value] alpha(from alpha(from rebeccapurple / 0%) / 100%)", () => {
    assert.strictEqual(resolve("alpha(from alpha(from rebeccapurple / 0%) / 100%)"), "color(srgb 0.4 0.2 0.6)");
  });
  it.skip("[test_computed_value] alpha(from color-mix(in srgb, red, blue) / 0.5)", () => {
    assert.strictEqual(resolve("alpha(from color-mix(in srgb, red, blue) / 0.5)"), "color(srgb 0.5 0 0.5 / 0.5)");
  });
  it.skip("[test_computed_value] alpha(from rgb(from red r g b) / 0.8)", () => {
    assert.strictEqual(resolve("alpha(from rgb(from red r g b) / 0.8)"), "color(srgb 1 0 0 / 0.8)");
  });
  it.skip("[test_computed_value] alpha(from rgb(none none none / none) / alpha)", () => {
    assert.strictEqual(resolve("alpha(from rgb(none none none / none) / alpha)"), "color(srgb none none none / none)");
  });
  it.skip("[test_computed_value] alpha(from rgb(none none none) / alpha)", () => {
    assert.strictEqual(resolve("alpha(from rgb(none none none) / alpha)"), "color(srgb none none none)");
  });
  it.skip("[test_computed_value] alpha(from rgb(0 255 0 / none) / alpha)", () => {
    assert.strictEqual(resolve("alpha(from rgb(0 255 0 / none) / alpha)"), "color(srgb 0 1 0 / none)");
  });
  it.skip("[test_computed_value] alpha(from rgb(0 none 0) / alpha)", () => {
    assert.strictEqual(resolve("alpha(from rgb(0 none 0) / alpha)"), "color(srgb 0 none 0)");
  });
  it.skip("[test_computed_value] rgb(from alpha(from red / 0.5) r g b / alpha)", () => {
    assert.strictEqual(resolve("rgb(from alpha(from red / 0.5) r g b / alpha)"), "color(srgb 1 0 0 / 0.5)");
  });
  it.skip("[test_computed_value] hsl(from alpha(from red / 0.5) h s l / alpha)", () => {
    assert.strictEqual(resolve("hsl(from alpha(from red / 0.5) h s l / alpha)"), "color(srgb 1 0 0 / 0.5)");
  });
  it.skip("[test_computed_value] lab(from alpha(from lab(50% 20 -30) / 0.5) l a b / alpha)", () => {
    assert.strictEqual(resolve("lab(from alpha(from lab(50% 20 -30) / 0.5) l a b / alpha)"), "lab(50 20 -30 / 0.5)");
  });
  it.skip("[test_computed_value] oklch(from alpha(from oklch(50% 0.2 120) / 0.5) l c h / alpha)", () => {
    assert.strictEqual(resolve("oklch(from alpha(from oklch(50% 0.2 120) / 0.5) l c h / alpha)"), "oklch(0.5 0.2 120 / 0.5)");
  });
  it.skip("[test_computed_value] color(from alpha(from red / 1.5) srgb r g b / calc(alpha - 0.2))", () => {
    assert.strictEqual(resolve("color(from alpha(from red / 1.5) srgb r g b / calc(alpha - 0.2))"), "color(srgb 1 0 0 / 0.8)");
  });
});
