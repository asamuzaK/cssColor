/**
 * Auto-generated from WPT css/css-color/parsing/
 */
import { assert, describe, it } from 'vitest';
import { resolve } from '../../../../src/index.js';

describe('WPT (css-color): color-invalid-relative-color.html', () => {
  it("[test_invalid_value] rgb(from rebeccapurple r 10deg 10)", () => {
    assert.strictEqual(resolve("rgb(from rebeccapurple r 10deg 10)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgb(from rebeccapurple r 10 10deg)", () => {
    assert.strictEqual(resolve("rgb(from rebeccapurple r 10 10deg)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgb(from rebeccapurple 10deg g b)", () => {
    assert.strictEqual(resolve("rgb(from rebeccapurple 10deg g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgb(from rgb(10%, 20%, 30%, 40%) r 10deg 10)", () => {
    assert.strictEqual(resolve("rgb(from rgb(10%, 20%, 30%, 40%) r 10deg 10)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgb(from rgb(10%, 20%, 30%, 40%) r 10 10deg)", () => {
    assert.strictEqual(resolve("rgb(from rgb(10%, 20%, 30%, 40%) r 10 10deg)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgb(from rgb(10%, 20%, 30%, 40%) 10deg g b)", () => {
    assert.strictEqual(resolve("rgb(from rgb(10%, 20%, 30%, 40%) 10deg g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgb(from rebeccapurple red g b)", () => {
    assert.strictEqual(resolve("rgb(from rebeccapurple red g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgb(from rebeccapurple l g b)", () => {
    assert.strictEqual(resolve("rgb(from rebeccapurple l g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgb(from rebeccapurple h g b)", () => {
    assert.strictEqual(resolve("rgb(from rebeccapurple h g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgb(from rebeccapurple, r, g, b)", () => {
    assert.strictEqual(resolve("rgb(from rebeccapurple, r, g, b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgba(from rgb(10%, 20%, 30%, 40%), r, g, b, alpha)", () => {
    assert.strictEqual(resolve("rgba(from rgb(10%, 20%, 30%, 40%), r, g, b, alpha)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgb(from rebeccapurple calc(r + 1%) g b)", () => {
    assert.strictEqual(resolve("rgb(from rebeccapurple calc(r + 1%) g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] rgb(0 0 0 / alpha)", () => {
    assert.strictEqual(resolve("rgb(0 0 0 / alpha)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hsl(from rebeccapurple 10% s l)", () => {
    assert.strictEqual(resolve("hsl(from rebeccapurple 10% s l)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hsl(from rgb(10%, 20%, 30%, 40%) 10% s l)", () => {
    assert.strictEqual(resolve("hsl(from rgb(10%, 20%, 30%, 40%) 10% s l)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hsl(from rebeccapurple hue s l)", () => {
    assert.strictEqual(resolve("hsl(from rebeccapurple hue s l)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hsl(from rebeccapurple x s l)", () => {
    assert.strictEqual(resolve("hsl(from rebeccapurple x s l)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hsl(from rebeccapurple h g b)", () => {
    assert.strictEqual(resolve("hsl(from rebeccapurple h g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hsl(from rebeccapurple, h, s, l)", () => {
    assert.strictEqual(resolve("hsl(from rebeccapurple, h, s, l)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hsla(from rgb(10%, 20%, 30%, 40%), h, s, l, alpha)", () => {
    assert.strictEqual(resolve("hsla(from rgb(10%, 20%, 30%, 40%), h, s, l, alpha)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hsl(from rebeccapurple calc(h + 1deg) s l)", () => {
    assert.strictEqual(resolve("hsl(from rebeccapurple calc(h + 1deg) s l)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hsl(from rebeccapurple calc(h + 1%) s l)", () => {
    assert.strictEqual(resolve("hsl(from rebeccapurple calc(h + 1%) s l)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hwb(from rebeccapurple 10% w b)", () => {
    assert.strictEqual(resolve("hwb(from rebeccapurple 10% w b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hwb(from rgb(10%, 20%, 30%, 40%) 10% w b)", () => {
    assert.strictEqual(resolve("hwb(from rgb(10%, 20%, 30%, 40%) 10% w b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hwb(from rebeccapurple hue w b)", () => {
    assert.strictEqual(resolve("hwb(from rebeccapurple hue w b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hwb(from rebeccapurple x w b)", () => {
    assert.strictEqual(resolve("hwb(from rebeccapurple x w b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hwb(from rebeccapurple h g b)", () => {
    assert.strictEqual(resolve("hwb(from rebeccapurple h g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hwb(from rebeccapurple calc(h + 1deg) w b)", () => {
    assert.strictEqual(resolve("hwb(from rebeccapurple calc(h + 1deg) w b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] hwb(from rebeccapurple calc(h + 1%) w b)", () => {
    assert.strictEqual(resolve("hwb(from rebeccapurple calc(h + 1%) w b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] lab(from lab(.25 20 50) l 10deg 10)", () => {
    assert.strictEqual(resolve("lab(from lab(.25 20 50) l 10deg 10)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] lab(from lab(.25 20 50) l 10 10deg)", () => {
    assert.strictEqual(resolve("lab(from lab(.25 20 50) l 10 10deg)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] lab(from lab(.25 20 50) 10deg a b)", () => {
    assert.strictEqual(resolve("lab(from lab(.25 20 50) 10deg a b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] lab(from lab(.25 20 50 / 40%) l 10deg 10)", () => {
    assert.strictEqual(resolve("lab(from lab(.25 20 50 / 40%) l 10deg 10)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] lab(from lab(.25 20 50 / 40%) l 10 10deg)", () => {
    assert.strictEqual(resolve("lab(from lab(.25 20 50 / 40%) l 10 10deg)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] lab(from lab(.25 20 50 / 40%) 10deg a b)", () => {
    assert.strictEqual(resolve("lab(from lab(.25 20 50 / 40%) 10deg a b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] lab(from lab(.25 20 50) lightness a b)", () => {
    assert.strictEqual(resolve("lab(from lab(.25 20 50) lightness a b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] lab(from lab(.25 20 50) x a b)", () => {
    assert.strictEqual(resolve("lab(from lab(.25 20 50) x a b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] lab(from lab(.25 20 50) h g b)", () => {
    assert.strictEqual(resolve("lab(from lab(.25 20 50) h g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] lab(from lab(.25 20 50) l calc(a + 1%) b)", () => {
    assert.strictEqual(resolve("lab(from lab(.25 20 50) l calc(a + 1%) b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] oklab(from oklab(.25 20 50) l 10deg 10)", () => {
    assert.strictEqual(resolve("oklab(from oklab(.25 20 50) l 10deg 10)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] oklab(from oklab(.25 20 50) l 10 10deg)", () => {
    assert.strictEqual(resolve("oklab(from oklab(.25 20 50) l 10 10deg)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] oklab(from oklab(.25 20 50) 10deg a b)", () => {
    assert.strictEqual(resolve("oklab(from oklab(.25 20 50) 10deg a b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] oklab(from oklab(.25 20 50 / 40%) l 10deg 10)", () => {
    assert.strictEqual(resolve("oklab(from oklab(.25 20 50 / 40%) l 10deg 10)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] oklab(from oklab(.25 20 50 / 40%) l 10 10deg)", () => {
    assert.strictEqual(resolve("oklab(from oklab(.25 20 50 / 40%) l 10 10deg)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] oklab(from oklab(.25 20 50 / 40%) 10deg a b)", () => {
    assert.strictEqual(resolve("oklab(from oklab(.25 20 50 / 40%) 10deg a b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] oklab(from oklab(.25 20 50) lightness a b)", () => {
    assert.strictEqual(resolve("oklab(from oklab(.25 20 50) lightness a b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] oklab(from oklab(.25 20 50) x a b)", () => {
    assert.strictEqual(resolve("oklab(from oklab(.25 20 50) x a b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] oklab(from oklab(.25 20 50) h g b)", () => {
    assert.strictEqual(resolve("oklab(from oklab(.25 20 50) h g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] oklab(from oklab(.25 20 50) l calc(a + 1%) b)", () => {
    assert.strictEqual(resolve("oklab(from oklab(.25 20 50) l calc(a + 1%) b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] lch(from lch(.70 45 30) l 10deg h)", () => {
    assert.strictEqual(resolve("lch(from lch(.70 45 30) l 10deg h)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] lch(from lch(.70 45 30) l c 10%)", () => {
    assert.strictEqual(resolve("lch(from lch(.70 45 30) l c 10%)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] lch(from lch(.70 45 30) 10deg c h)", () => {
    assert.strictEqual(resolve("lch(from lch(.70 45 30) 10deg c h)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] lch(from lch(.70 45 30 / 40%) l 10deg h)", () => {
    assert.strictEqual(resolve("lch(from lch(.70 45 30 / 40%) l 10deg h)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] lch(from lch(.70 45 30 / 40%) l c 10%)", () => {
    assert.strictEqual(resolve("lch(from lch(.70 45 30 / 40%) l c 10%)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] lch(from lch(.70 45 30 / 40%) 10deg c h)", () => {
    assert.strictEqual(resolve("lch(from lch(.70 45 30 / 40%) 10deg c h)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] lch(from lch(.70 45 30) lightness c h)", () => {
    assert.strictEqual(resolve("lch(from lch(.70 45 30) lightness c h)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] lch(from lch(.70 45 30) x c h)", () => {
    assert.strictEqual(resolve("lch(from lch(.70 45 30) x c h)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] lch(from lch(.70 45 30) l g b)", () => {
    assert.strictEqual(resolve("lch(from lch(.70 45 30) l g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] lch(from lch(.70 45 30) l c calc(h + 1%))", () => {
    assert.strictEqual(resolve("lch(from lch(.70 45 30) l c calc(h + 1%))", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] lch(from lch(.70 45 30) l c calc(h + 1deg))", () => {
    assert.strictEqual(resolve("lch(from lch(.70 45 30) l c calc(h + 1deg))", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] oklch(from oklch(.70 45 30) l 10deg h)", () => {
    assert.strictEqual(resolve("oklch(from oklch(.70 45 30) l 10deg h)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] oklch(from oklch(.70 45 30) l c 10%)", () => {
    assert.strictEqual(resolve("oklch(from oklch(.70 45 30) l c 10%)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] oklch(from oklch(.70 45 30) 10deg c h)", () => {
    assert.strictEqual(resolve("oklch(from oklch(.70 45 30) 10deg c h)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] oklch(from oklch(.70 45 30 / 40%) l 10deg h)", () => {
    assert.strictEqual(resolve("oklch(from oklch(.70 45 30 / 40%) l 10deg h)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] oklch(from oklch(.70 45 30 / 40%) l c 10%)", () => {
    assert.strictEqual(resolve("oklch(from oklch(.70 45 30 / 40%) l c 10%)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] oklch(from oklch(.70 45 30 / 40%) 10deg c h)", () => {
    assert.strictEqual(resolve("oklch(from oklch(.70 45 30 / 40%) 10deg c h)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] oklch(from oklch(.70 45 30) lightness c h)", () => {
    assert.strictEqual(resolve("oklch(from oklch(.70 45 30) lightness c h)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] oklch(from oklch(.70 45 30) x c h)", () => {
    assert.strictEqual(resolve("oklch(from oklch(.70 45 30) x c h)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] oklch(from oklch(.70 45 30) l g b)", () => {
    assert.strictEqual(resolve("oklch(from oklch(.70 45 30) l g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] oklch(from oklch(.70 45 30) l c calc(h + 1%))", () => {
    assert.strictEqual(resolve("oklch(from oklch(.70 45 30) l c calc(h + 1%))", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] oklch(from oklch(.70 45 30) l c calc(h + 1deg))", () => {
    assert.strictEqual(resolve("oklch(from oklch(.70 45 30) l c calc(h + 1deg))", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(srgb 0.7 0.5 0.3) srgb 10deg g b)", () => {
    assert.strictEqual(resolve("color(from color(srgb 0.7 0.5 0.3) srgb 10deg g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(srgb 0.7 0.5 0.3) srgb r 10deg b)", () => {
    assert.strictEqual(resolve("color(from color(srgb 0.7 0.5 0.3) srgb r 10deg b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(srgb 0.7 0.5 0.3) srgb r g 10deg)", () => {
    assert.strictEqual(resolve("color(from color(srgb 0.7 0.5 0.3) srgb r g 10deg)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(srgb 0.7 0.5 0.3) srgb r g b / 10deg)", () => {
    assert.strictEqual(resolve("color(from color(srgb 0.7 0.5 0.3) srgb r g b / 10deg)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(srgb 0.7 0.5 0.3) srgb red g b)", () => {
    assert.strictEqual(resolve("color(from color(srgb 0.7 0.5 0.3) srgb red g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(srgb 0.7 0.5 0.3) srgb x g b)", () => {
    assert.strictEqual(resolve("color(from color(srgb 0.7 0.5 0.3) srgb x g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(srgb 0.7 0.5 0.3) srgb l g b)", () => {
    assert.strictEqual(resolve("color(from color(srgb 0.7 0.5 0.3) srgb l g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(srgb 0.7 0.5 0.3) srgb x y z)", () => {
    assert.strictEqual(resolve("color(from color(srgb 0.7 0.5 0.3) srgb x y z)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(srgb 0.7 0.5 0.3) srgb calc(r + 1%) g b)", () => {
    assert.strictEqual(resolve("color(from color(srgb 0.7 0.5 0.3) srgb calc(r + 1%) g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 10deg g b)", () => {
    assert.strictEqual(resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 10deg g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r 10deg b)", () => {
    assert.strictEqual(resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r 10deg b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g 10deg)", () => {
    assert.strictEqual(resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g 10deg)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g b / 10deg)", () => {
    assert.strictEqual(resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g b / 10deg)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear red g b)", () => {
    assert.strictEqual(resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear red g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear x g b)", () => {
    assert.strictEqual(resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear x g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear l g b)", () => {
    assert.strictEqual(resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear l g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear x y z)", () => {
    assert.strictEqual(resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear x y z)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear calc(r + 1%) g b)", () => {
    assert.strictEqual(resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear calc(r + 1%) g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 10deg g b)", () => {
    assert.strictEqual(resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 10deg g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r 10deg b)", () => {
    assert.strictEqual(resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r 10deg b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g 10deg)", () => {
    assert.strictEqual(resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g 10deg)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g b / 10deg)", () => {
    assert.strictEqual(resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g b / 10deg)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb red g b)", () => {
    assert.strictEqual(resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb red g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb x g b)", () => {
    assert.strictEqual(resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb x g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb l g b)", () => {
    assert.strictEqual(resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb l g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb x y z)", () => {
    assert.strictEqual(resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb x y z)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb calc(r + 1%) g b)", () => {
    assert.strictEqual(resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb calc(r + 1%) g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(rec2020 0.7 0.5 0.3) rec2020 10deg g b)", () => {
    assert.strictEqual(resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 10deg g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(rec2020 0.7 0.5 0.3) rec2020 r 10deg b)", () => {
    assert.strictEqual(resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 r 10deg b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(rec2020 0.7 0.5 0.3) rec2020 r g 10deg)", () => {
    assert.strictEqual(resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 r g 10deg)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(rec2020 0.7 0.5 0.3) rec2020 r g b / 10deg)", () => {
    assert.strictEqual(resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 r g b / 10deg)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(rec2020 0.7 0.5 0.3) rec2020 red g b)", () => {
    assert.strictEqual(resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 red g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(rec2020 0.7 0.5 0.3) rec2020 x g b)", () => {
    assert.strictEqual(resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 x g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(rec2020 0.7 0.5 0.3) rec2020 l g b)", () => {
    assert.strictEqual(resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 l g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(rec2020 0.7 0.5 0.3) rec2020 x y z)", () => {
    assert.strictEqual(resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 x y z)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(rec2020 0.7 0.5 0.3) rec2020 calc(r + 1%) g b)", () => {
    assert.strictEqual(resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 calc(r + 1%) g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 10deg g b)", () => {
    assert.strictEqual(resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 10deg g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r 10deg b)", () => {
    assert.strictEqual(resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r 10deg b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g 10deg)", () => {
    assert.strictEqual(resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g 10deg)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g b / 10deg)", () => {
    assert.strictEqual(resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g b / 10deg)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb red g b)", () => {
    assert.strictEqual(resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb red g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb x g b)", () => {
    assert.strictEqual(resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb x g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb l g b)", () => {
    assert.strictEqual(resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb l g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb x y z)", () => {
    assert.strictEqual(resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb x y z)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb calc(r + 1%) g b)", () => {
    assert.strictEqual(resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb calc(r + 1%) g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(display-p3 0.7 0.5 0.3) display-p3 10deg g b)", () => {
    assert.strictEqual(resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 10deg g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(display-p3 0.7 0.5 0.3) display-p3 r 10deg b)", () => {
    assert.strictEqual(resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 r 10deg b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(display-p3 0.7 0.5 0.3) display-p3 r g 10deg)", () => {
    assert.strictEqual(resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 r g 10deg)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(display-p3 0.7 0.5 0.3) display-p3 r g b / 10deg)", () => {
    assert.strictEqual(resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 r g b / 10deg)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(display-p3 0.7 0.5 0.3) display-p3 red g b)", () => {
    assert.strictEqual(resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 red g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(display-p3 0.7 0.5 0.3) display-p3 x g b)", () => {
    assert.strictEqual(resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 x g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(display-p3 0.7 0.5 0.3) display-p3 l g b)", () => {
    assert.strictEqual(resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 l g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(display-p3 0.7 0.5 0.3) display-p3 x y z)", () => {
    assert.strictEqual(resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 x y z)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(display-p3 0.7 0.5 0.3) display-p3 calc(r + 1%) g b)", () => {
    assert.strictEqual(resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 calc(r + 1%) g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 10deg g b)", () => {
    assert.strictEqual(resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 10deg g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r 10deg b)", () => {
    assert.strictEqual(resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r 10deg b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g 10deg)", () => {
    assert.strictEqual(resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g 10deg)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g b / 10deg)", () => {
    assert.strictEqual(resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g b / 10deg)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear red g b)", () => {
    assert.strictEqual(resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear red g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear x g b)", () => {
    assert.strictEqual(resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear x g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear l g b)", () => {
    assert.strictEqual(resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear l g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear x y z)", () => {
    assert.strictEqual(resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear x y z)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear calc(r + 1%) g b)", () => {
    assert.strictEqual(resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear calc(r + 1%) g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(xyz 7 -20.5 100) xyz 10deg y z)", () => {
    assert.strictEqual(resolve("color(from color(xyz 7 -20.5 100) xyz 10deg y z)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(xyz 7 -20.5 100) xyz x 10deg z)", () => {
    assert.strictEqual(resolve("color(from color(xyz 7 -20.5 100) xyz x 10deg z)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(xyz 7 -20.5 100) xyz x y 10deg)", () => {
    assert.strictEqual(resolve("color(from color(xyz 7 -20.5 100) xyz x y 10deg)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(xyz 7 -20.5 100) xyz x y z / 10deg)", () => {
    assert.strictEqual(resolve("color(from color(xyz 7 -20.5 100) xyz x y z / 10deg)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(xyz 7 -20.5 100) xyz red y)", () => {
    assert.strictEqual(resolve("color(from color(xyz 7 -20.5 100) xyz red y)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(xyz 7 -20.5 100) xyz r y z)", () => {
    assert.strictEqual(resolve("color(from color(xyz 7 -20.5 100) xyz r y z)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(xyz 7 -20.5 100) xyz l y z)", () => {
    assert.strictEqual(resolve("color(from color(xyz 7 -20.5 100) xyz l y z)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(xyz 7 -20.5 100) xyz r g b)", () => {
    assert.strictEqual(resolve("color(from color(xyz 7 -20.5 100) xyz r g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(xyz 7 -20.5 100) xyz calc(x + 1%) y z)", () => {
    assert.strictEqual(resolve("color(from color(xyz 7 -20.5 100) xyz calc(x + 1%) y z)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(xyz-d50 7 -20.5 100) xyz-d50 10deg y z)", () => {
    assert.strictEqual(resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 10deg y z)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(xyz-d50 7 -20.5 100) xyz-d50 x 10deg z)", () => {
    assert.strictEqual(resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 x 10deg z)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y 10deg)", () => {
    assert.strictEqual(resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y 10deg)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y z / 10deg)", () => {
    assert.strictEqual(resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y z / 10deg)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(xyz-d50 7 -20.5 100) xyz-d50 red y)", () => {
    assert.strictEqual(resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 red y)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(xyz-d50 7 -20.5 100) xyz-d50 r y z)", () => {
    assert.strictEqual(resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 r y z)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(xyz-d50 7 -20.5 100) xyz-d50 l y z)", () => {
    assert.strictEqual(resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 l y z)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(xyz-d50 7 -20.5 100) xyz-d50 r g b)", () => {
    assert.strictEqual(resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 r g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(xyz-d50 7 -20.5 100) xyz-d50 calc(x + 1%) y z)", () => {
    assert.strictEqual(resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 calc(x + 1%) y z)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(xyz-d65 7 -20.5 100) xyz-d65 10deg y z)", () => {
    assert.strictEqual(resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 10deg y z)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(xyz-d65 7 -20.5 100) xyz-d65 x 10deg z)", () => {
    assert.strictEqual(resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 x 10deg z)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y 10deg)", () => {
    assert.strictEqual(resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y 10deg)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z / 10deg)", () => {
    assert.strictEqual(resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z / 10deg)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(xyz-d65 7 -20.5 100) xyz-d65 red y)", () => {
    assert.strictEqual(resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 red y)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(xyz-d65 7 -20.5 100) xyz-d65 r y z)", () => {
    assert.strictEqual(resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 r y z)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(xyz-d65 7 -20.5 100) xyz-d65 l y z)", () => {
    assert.strictEqual(resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 l y z)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(xyz-d65 7 -20.5 100) xyz-d65 r g b)", () => {
    assert.strictEqual(resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 r g b)", {"format":"specifiedValue"}), '');
  });
  it("[test_invalid_value] color(from color(xyz-d65 7 -20.5 100) xyz-d65 calc(x + 1%) y z)", () => {
    assert.strictEqual(resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 calc(x + 1%) y z)", {"format":"specifiedValue"}), '');
  });
});
