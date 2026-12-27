/**
 * Auto-generated from WPT css-color/parsing
 */
import { assert, describe, it } from 'vitest';
import { resolve } from '../../../src/index.js';
import { assertFuzzyColor, FUZZY_EPSILON } from '../../resource/helper.mjs';

describe('WPT: color-computed-relative-color.html', () => {
  it.skip("[fuzzy_test_computed_color] rgb(from rebeccapurple r g b)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r g b)"), "color(srgb 0.4 0.2 0.6)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rebeccapurple r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r g b / alpha)"), "color(srgb 0.4 0.2 0.6)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rgb(20%, 40%, 60%, 80%) r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) r g b / alpha)"), "color(srgb 0.2 0.4 0.6 / 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from hsl(120deg 20% 50% / .5) r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from hsl(120deg 20% 50% / .5) r g b / alpha)"), "color(srgb 0.4 0.6 0.4 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rgb(from rebeccapurple r g b) r g b)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(from rebeccapurple r g b) r g b)"), "color(srgb 0.4 0.2 0.6)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rebeccapurple 0 0 0)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple 0 0 0)"), "color(srgb 0 0 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rebeccapurple 0 0 0 / 0)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple 0 0 0 / 0)"), "color(srgb 0 0 0 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rebeccapurple 0 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple 0 g b / alpha)"), "color(srgb 0 0.2 0.6)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rebeccapurple r 0 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r 0 b / alpha)"), "color(srgb 0.4 0 0.6)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rebeccapurple r g 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r g 0 / alpha)"), "color(srgb 0.4 0.2 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rebeccapurple r g b / 0)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r g b / 0)"), "color(srgb 0.4 0.2 0.6 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rgb(20%, 40%, 60%, 80%) 0 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) 0 g b / alpha)"), "color(srgb 0 0.4 0.6 / 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rgb(20%, 40%, 60%, 80%) r 0 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) r 0 b / alpha)"), "color(srgb 0.2 0 0.6 / 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rgb(20%, 40%, 60%, 80%) r g 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) r g 0 / alpha)"), "color(srgb 0.2 0.4 0 / 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rgb(20%, 40%, 60%, 80%) r g b / 0)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) r g b / 0)"), "color(srgb 0.2 0.4 0.6 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rebeccapurple 25 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple 25 g b / alpha)"), "color(srgb 0.098 0.2 0.6)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rebeccapurple r 25 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r 25 b / alpha)"), "color(srgb 0.4 0.098 0.6)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rebeccapurple r g 25 / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r g 25 / alpha)"), "color(srgb 0.4 0.2 0.098)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rebeccapurple r g b / .25)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r g b / .25)"), "color(srgb 0.4 0.2 0.6 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rgb(20%, 40%, 60%, 80%) 25 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) 25 g b / alpha)"), "color(srgb 0.098 0.4 0.6 / 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rgb(20%, 40%, 60%, 80%) r 25 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) r 25 b / alpha)"), "color(srgb 0.2 0.098 0.6 / 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rgb(20%, 40%, 60%, 80%) r g 25 / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) r g 25 / alpha)"), "color(srgb 0.2 0.4 0.098 / 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rgb(20%, 40%, 60%, 80%) r g b / .20)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) r g b / .20)"), "color(srgb 0.2 0.4 0.6 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rebeccapurple 20% g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple 20% g b / alpha)"), "color(srgb 0.2 0.2 0.6)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rebeccapurple r 20% b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r 20% b / alpha)"), "color(srgb 0.4 0.2 0.6)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rebeccapurple r g 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r g 20% / alpha)"), "color(srgb 0.4 0.2 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rebeccapurple r g b / 20%)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r g b / 20%)"), "color(srgb 0.4 0.2 0.6 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rgb(20%, 40%, 60%, 80%) 20% g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) 20% g b / alpha)"), "color(srgb 0.2 0.4 0.6 / 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rgb(20%, 40%, 60%, 80%) r 20% b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) r 20% b / alpha)"), "color(srgb 0.2 0.2 0.6 / 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rgb(20%, 40%, 60%, 80%) r g 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) r g 20% / alpha)"), "color(srgb 0.2 0.4 0.2 / 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rgb(20%, 40%, 60%, 80%) r g b / 20%)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) r g b / 20%)"), "color(srgb 0.2 0.4 0.6 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rebeccapurple 25 g b / 25%)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple 25 g b / 25%)"), "color(srgb 0.098 0.2 0.6 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rebeccapurple r 25 b / 25%)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r 25 b / 25%)"), "color(srgb 0.4 0.098 0.6 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rebeccapurple r g 25 / 25%)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r g 25 / 25%)"), "color(srgb 0.4 0.2 0.098 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rgb(20%, 40%, 60%, 80%) 25 g b / 25%)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) 25 g b / 25%)"), "color(srgb 0.098 0.4 0.6 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rgb(20%, 40%, 60%, 80%) r 25 b / 25%)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) r 25 b / 25%)"), "color(srgb 0.2 0.098 0.6 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rgb(20%, 40%, 60%, 80%) r g 25 / 25%)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) r g 25 / 25%)"), "color(srgb 0.2 0.4 0.098 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rebeccapurple g b r)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple g b r)"), "color(srgb 0.2 0.6 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rebeccapurple b alpha r / g)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple b alpha r / g)"), "color(srgb 0.6 0.00392156862745098 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rebeccapurple r r r / r)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r r r / r)"), "color(srgb 0.4 0.4 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rebeccapurple alpha alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple alpha alpha alpha / alpha)"), "color(srgb 0.00392156862745098 0.00392156862745098 0.00392156862745098)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rgb(20%, 40%, 60%, 80%) g b r)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) g b r)"), "color(srgb 0.4 0.6 0.2 / 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rgb(20%, 40%, 60%, 80%) b alpha r / g)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) b alpha r / g)"), "color(srgb 0.6 0.0031372549019607846 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rgb(20%, 40%, 60%, 80%) r r r / r)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) r r r / r)"), "color(srgb 0.2 0.2 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rgb(20%, 40%, 60%, 80%) alpha alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) alpha alpha alpha / alpha)"), "color(srgb 0.0031372549019607846 0.0031372549019607846 0.0031372549019607846 / 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rebeccapurple r 20% 10)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r 20% 10)"), "color(srgb 0.4 0.2 0.0392)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rebeccapurple r 10 20%)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r 10 20%)"), "color(srgb 0.4 0.0392 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rebeccapurple 0% 10 10)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple 0% 10 10)"), "color(srgb 0 0.0392 0.0392)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rgb(20%, 40%, 60%, 80%) r 20% 10)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) r 20% 10)"), "color(srgb 0.2 0.2 0.0392 / 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rgb(20%, 40%, 60%, 80%) r 10 20%)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) r 10 20%)"), "color(srgb 0.2 0.0392 0.2 / 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rgb(20%, 40%, 60%, 80%) 0% 10 10)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) 0% 10 10)"), "color(srgb 0 0.0392 0.0392 / 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rebeccapurple calc(r) calc(g) calc(b))", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple calc(r) calc(g) calc(b))"), "color(srgb 0.4 0.2 0.6)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rebeccapurple r calc(g * 2) 10)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r calc(g * 2) 10)"), "color(srgb 0.4 0.4 0.0392)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rebeccapurple b calc(r * .5) 10)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple b calc(r * .5) 10)"), "color(srgb 0.6 0.2 0.0392)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rebeccapurple r calc(g * .5 + g * .5) 10)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r calc(g * .5 + g * .5) 10)"), "color(srgb 0.4 0.2 0.0392)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rebeccapurple r calc(b * .5 - g * .5) 10)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r calc(b * .5 - g * .5) 10)"), "color(srgb 0.4 0.2 0.0392)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rgb(20%, 40%, 60%, 80%) calc(r) calc(g) calc(b) / calc(alpha))", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) calc(r) calc(g) calc(b) / calc(alpha))"), "color(srgb 0.2 0.4 0.6 / 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rgb(100 110 120 / 0.8) calc(r + 1) calc(g + 1) calc(b + 1) / calc(alpha + 0.01))", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(100 110 120 / 0.8) calc(r + 1) calc(g + 1) calc(b + 1) / calc(alpha + 0.01))"), "color(srgb 0.396 0.435 0.475 / 0.81)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rebeccapurple calc((r / 255) * 100%) calc((g / 255) * 100%) calc((b / 255) * 100%) / calc(alpha * 100%))", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple calc((r / 255) * 100%) calc((g / 255) * 100%) calc((b / 255) * 100%) / calc(alpha * 100%))"), "color(srgb 0.4 0.2 0.6)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rgb(from rebeccapurple r g b / calc(alpha + 0.5)) r g b / calc(alpha - 0.5))", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(from rebeccapurple r g b / calc(alpha + 0.5)) r g b / calc(alpha - 0.5))"), "color(srgb 0.4 0.2 0.6 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rgb(from rebeccapurple r g b / calc(alpha - 1.5)) r g b / calc(alpha + 0.5))", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(from rebeccapurple r g b / calc(alpha - 1.5)) r g b / calc(alpha + 0.5))"), "color(srgb 0.4 0.2 0.6 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rebeccapurple none none none)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple none none none)"), "color(srgb none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rebeccapurple none none none / none)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple none none none / none)"), "color(srgb none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rebeccapurple r g none)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r g none)"), "color(srgb 0.4 0.2 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rebeccapurple r g none / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r g none / alpha)"), "color(srgb 0.4 0.2 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rebeccapurple r g b / none)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r g b / none)"), "color(srgb 0.4 0.2 0.6 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rgb(20% 40% 60% / 80%) r g none / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20% 40% 60% / 80%) r g none / alpha)"), "color(srgb 0.2 0.4 none / 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rgb(20% 40% 60% / 80%) r g b / none)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20% 40% 60% / 80%) r g b / none)"), "color(srgb 0.2 0.4 0.6 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rgb(none none none) r g b)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(none none none) r g b)"), "color(srgb none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rgb(none none none / none) r g b)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(none none none / none) r g b)"), "color(srgb none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rgb(none none none / none) r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(none none none / none) r g b / alpha)"), "color(srgb none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rgb(20% none 60%) r g b)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20% none 60%) r g b)"), "color(srgb 0.2 none 0.6)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from rgb(20% 40% 60% / none) r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20% 40% 60% / none) r g b / alpha)"), "color(srgb 0.2 0.4 0.6 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb, rgb(from rebeccapurple none g b), rebeccapurple)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, rgb(from rebeccapurple none g b), rebeccapurple)"), "color(srgb 0.4 0.2 0.6)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from color-mix(in srgb, red, red) r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from color-mix(in srgb, red, red) r g b / alpha)"), "color(srgb 1 0 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] light-dark(rgb(from rebeccapurple r g b), rgb(from rebeccapurple r g b))", () => {
    assertFuzzyColor(assert, resolve("light-dark(rgb(from rebeccapurple r g b), rgb(from rebeccapurple r g b))"), "color(srgb 0.4 0.2 0.6)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] light-dark(color-mix(in srgb, rgb(from rebeccapurple none g b), rebeccapurple), color-mix(in srgb, rgb(from rebeccapurple none g b), rebeccapurple))", () => {
    assertFuzzyColor(assert, resolve("light-dark(color-mix(in srgb, rgb(from rebeccapurple none g b), rebeccapurple), color-mix(in srgb, rgb(from rebeccapurple none g b), rebeccapurple))"), "color(srgb 0.4 0.2 0.6)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rebeccapurple h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple h s l)"), "color(srgb 0.4 0.2 0.6)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rebeccapurple h s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple h s l / alpha)"), "color(srgb 0.4 0.2 0.6)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rgb(20%, 40%, 60%, 80%) h s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rgb(20%, 40%, 60%, 80%) h s l / alpha)"), "color(srgb 0.2 0.4 0.6 / 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hsl(120deg 20% 50% / .5) h s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(120deg 20% 50% / .5) h s l / alpha)"), "color(srgb 0.4 0.6 0.4 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hsl(from rebeccapurple h s l) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(from rebeccapurple h s l) h s l)"), "color(srgb 0.4 0.2 0.6)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rebeccapurple 0 0% 0%)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple 0 0% 0%)"), "color(srgb 0 0 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rebeccapurple 0deg 0% 0%)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple 0deg 0% 0%)"), "color(srgb 0 0 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rebeccapurple 0 0% 0% / 0)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple 0 0% 0% / 0)"), "color(srgb 0 0 0 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rebeccapurple 0deg 0% 0% / 0)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple 0deg 0% 0% / 0)"), "color(srgb 0 0 0 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rebeccapurple 0 s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple 0 s l / alpha)"), "color(srgb 0.6 0.2 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rebeccapurple 0deg s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple 0deg s l / alpha)"), "color(srgb 0.6 0.2 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rebeccapurple h 0% l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple h 0% l / alpha)"), "color(srgb 0.4 0.4 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rebeccapurple h s 0% / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple h s 0% / alpha)"), "color(srgb 0 0 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rebeccapurple h s l / 0)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple h s l / 0)"), "color(srgb 0.4 0.2 0.6 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rgb(20%, 40%, 60%, 80%) 0 s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rgb(20%, 40%, 60%, 80%) 0 s l / alpha)"), "color(srgb 0.6 0.2 0.2 / 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rgb(20%, 40%, 60%, 80%) 0deg s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rgb(20%, 40%, 60%, 80%) 0deg s l / alpha)"), "color(srgb 0.6 0.2 0.2 / 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rgb(20%, 40%, 60%, 80%) h 0% l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rgb(20%, 40%, 60%, 80%) h 0% l / alpha)"), "color(srgb 0.4 0.4 0.4 / 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rgb(20%, 40%, 60%, 80%) h s 0% / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rgb(20%, 40%, 60%, 80%) h s 0% / alpha)"), "color(srgb 0 0 0 / 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rgb(20%, 40%, 60%, 80%) h s l / 0)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rgb(20%, 40%, 60%, 80%) h s l / 0)"), "color(srgb 0.2 0.4 0.6 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rebeccapurple 25 s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple 25 s l / alpha)"), "color(srgb 0.6 0.3667 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rebeccapurple 25deg s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple 25deg s l / alpha)"), "color(srgb 0.6 0.3667 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rebeccapurple h 20% l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple h 20% l / alpha)"), "color(srgb 0.4 0.32 0.48)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rebeccapurple h s 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple h s 20% / alpha)"), "color(srgb 0.2 0.1 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rebeccapurple h s l / .25)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple h s l / .25)"), "color(srgb 0.4 0.2 0.6 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rgb(20%, 40%, 60%, 80%) 25 s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rgb(20%, 40%, 60%, 80%) 25 s l / alpha)"), "color(srgb 0.6 0.3667 0.2 / 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rgb(20%, 40%, 60%, 80%) 25deg s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rgb(20%, 40%, 60%, 80%) 25deg s l / alpha)"), "color(srgb 0.6 0.3667 0.2 / 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rgb(20%, 40%, 60%, 80%) h 20% l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rgb(20%, 40%, 60%, 80%) h 20% l / alpha)"), "color(srgb 0.32 0.4 0.48 / 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rgb(20%, 40%, 60%, 80%) h s 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rgb(20%, 40%, 60%, 80%) h s 20% / alpha)"), "color(srgb 0.1 0.2 0.3 / 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rgb(20%, 40%, 60%, 80%) h s l / .2)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rgb(20%, 40%, 60%, 80%) h s l / .2)"), "color(srgb 0.2 0.4 0.6 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rebeccapurple h l s)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple h l s)"), "color(srgb 0.5 0.3 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rebeccapurple h alpha l / s)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple h alpha l / s)"), "color(srgb 0.4 0.396 0.404)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rebeccapurple h l l / l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple h l l / l)"), "color(srgb 0.4 0.24 0.56)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rebeccapurple h alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple h alpha alpha / alpha)"), "color(srgb 0.01 0.01 0.01)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rgb(20%, 40%, 60%, 80%) h l s)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rgb(20%, 40%, 60%, 80%) h l s)"), "color(srgb 0.3 0.5 0.7 / 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rgb(20%, 40%, 60%, 80%) h alpha l / s)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rgb(20%, 40%, 60%, 80%) h alpha l / s)"), "color(srgb 0.397 0.4 0.403)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rgb(20%, 40%, 60%, 80%) h l l / l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rgb(20%, 40%, 60%, 80%) h l l / l)"), "color(srgb 0.24 0.4 0.56)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rgb(20%, 40%, 60%, 80%) h alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rgb(20%, 40%, 60%, 80%) h alpha alpha / alpha)"), "color(srgb 0.01 0.01 0.01 / 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rebeccapurple calc(h) calc(s) calc(l))", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple calc(h) calc(s) calc(l))"), "color(srgb 0.4 0.2 0.6)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rgb(20%, 40%, 60%, 80%) calc(h) calc(s) calc(l) / calc(alpha))", () => {
    assertFuzzyColor(assert, resolve("hsl(from rgb(20%, 40%, 60%, 80%) calc(h) calc(s) calc(l) / calc(alpha))"), "color(srgb 0.2 0.4 0.6 / 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hsl(20 30 40 / 0.8) calc(h + 1) calc(s + 1) calc(l + 1) / calc(alpha + 0.01))", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(20 30 40 / 0.8) calc(h + 1) calc(s + 1) calc(l + 1) / calc(alpha + 0.01))"), "color(srgb 0.537 0.372 0.283 / 0.81)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rebeccapurple calc((h / 360) * 360deg) calc((s / 100) * 100%) calc((l / 100) * 100%) / calc(alpha * 100%))", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple calc((h / 360) * 360deg) calc((s / 100) * 100%) calc((l / 100) * 100%) / calc(alpha * 100%))"), "color(srgb 0.4 0.2 0.6)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rebeccapurple h s calc(50% * l / 100))", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple h s calc(50% * l / 100))"), "color(srgb 0.2 0.1 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hsl(50 50 50) h s calc((sin(l) + 1) * 50))", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(50 50 50) h s calc((sin(l) + 1) * 50))"), "color(srgb 0.553 0.492 0.184)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hsl(50 50 50) h s calc((sin(sin(l)) + 1) * 50))", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(50 50 50) h s calc((sin(sin(l)) + 1) * 50))"), "color(srgb 0.555 0.494 0.185)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hsl(50 50 50) h s calc((sin(asin(sin(l))) + 1) * 50))", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(50 50 50) h s calc((sin(asin(sin(l))) + 1) * 50))"), "color(srgb 0.553 0.492 0.184)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hsl(50 50 50) h s calc((sin(clamp(0, l, 50)) + 1) * 50))", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(50 50 50) h s calc((sin(clamp(0, l, 50)) + 1) * 50))"), "color(srgb 0.553 0.492 0.184)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hsl(50 50 50) h s calc((sin(l * 1) + 1) * 50))", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(50 50 50) h s calc((sin(l * 1) + 1) * 50))"), "color(srgb 0.553 0.492 0.184)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hsl(50 50 50) h s calc((sin(l * (50rad / 50)) + 1) * 50))", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(50 50 50) h s calc((sin(l * (50rad / 50)) + 1) * 50))"), "color(srgb 0.553 0.492 0.184)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hsl(50 50 50) h s calc((sin(l * (50rad / (50deg * (180 / pi)))) + 1) * 50))", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(50 50 50) h s calc((sin(l * (50rad / (50deg * (180 / pi)))) + 1) * 50))"), "color(srgb 0.553 0.492 0.184)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hsl(from rebeccapurple h s l / calc(alpha + 0.5)) h s l / calc(alpha - 0.5))", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(from rebeccapurple h s l / calc(alpha + 0.5)) h s l / calc(alpha - 0.5))"), "color(srgb 0.4 0.2 0.6 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hsl(from rebeccapurple h s l / calc(alpha - 1.5)) h s l / calc(alpha + 0.5))", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(from rebeccapurple h s l / calc(alpha - 1.5)) h s l / calc(alpha + 0.5))"), "color(srgb 0.4 0.2 0.6 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rebeccapurple none none none)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple none none none)"), "hsl(none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rebeccapurple none none none / none)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple none none none / none)"), "hsl(none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rebeccapurple h s none)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple h s none)"), "hsl(270 50% none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rebeccapurple h s none / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple h s none / alpha)"), "hsl(270 50% none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rebeccapurple h s l / none)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple h s l / none)"), "hsl(270 50% 40% / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rebeccapurple none s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple none s l / alpha)"), "hsl(none 50% 40%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hsl(120deg 20% 50% / .5) h s none / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(120deg 20% 50% / .5) h s none / alpha)"), "hsl(120 20% none / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hsl(120deg 20% 50% / .5) h s l / none)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(120deg 20% 50% / .5) h s l / none)"), "hsl(120 20% 50% / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hsl(120deg 20% 50% / .5) none s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(120deg 20% 50% / .5) none s l / alpha)"), "hsl(none 20% 50% / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hsl(none none none) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(none none none) h s l)"), "hsl(none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hsl(none none none / none) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(none none none / none) h s l)"), "hsl(none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hsl(none none none / none) h s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(none none none / none) h s l / alpha)"), "hsl(none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hsl(120deg none 50% / .5) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(120deg none 50% / .5) h s l)"), "hsl(120 none 50% / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hsl(120deg 20% 50% / none) h s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(120deg 20% 50% / none) h s l / alpha)"), "hsl(120 20% 50% / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hsl(none 20% 50% / .5) h s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(none 20% 50% / .5) h s l / alpha)"), "hsl(none 20% 50% / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hsl, hsl(from rebeccapurple none s l), rebeccapurple)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(from rebeccapurple none s l), rebeccapurple)"), "color(srgb 0.4 0.2 0.6)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from color-mix(in srgb, red, red) h s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from color-mix(in srgb, red, red) h s l / alpha)"), "color(srgb 1 0 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from lch(0.1 0 0) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from lch(0.1 0 0) h s l)"), "hsl(none 0% 0.14303169%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rebeccapurple h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple h w b)"), "color(srgb 0.4 0.2 0.6)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rebeccapurple h w b / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple h w b / alpha)"), "color(srgb 0.4 0.2 0.6)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rgb(20%, 40%, 60%, 80%) h w b / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rgb(20%, 40%, 60%, 80%) h w b / alpha)"), "color(srgb 0.2 0.4 0.6 / 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from hsl(120deg 20% 50% / .5) h w b / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hsl(120deg 20% 50% / .5) h w b / alpha)"), "color(srgb 0.4 0.6 0.4 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from hwb(from rebeccapurple h w b) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hwb(from rebeccapurple h w b) h w b)"), "color(srgb 0.4 0.2 0.6)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rebeccapurple 0 0% 0%)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple 0 0% 0%)"), "color(srgb 1 0 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rebeccapurple 0deg 0% 0%)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple 0deg 0% 0%)"), "color(srgb 1 0 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rebeccapurple 0 0% 0% / 0)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple 0 0% 0% / 0)"), "color(srgb 1 0 0 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rebeccapurple 0deg 0% 0% / 0)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple 0deg 0% 0% / 0)"), "color(srgb 1 0 0 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rebeccapurple 0 w b / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple 0 w b / alpha)"), "color(srgb 0.6 0.2 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rebeccapurple 0deg w b / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple 0deg w b / alpha)"), "color(srgb 0.6 0.2 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rebeccapurple h 0% b / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple h 0% b / alpha)"), "color(srgb 0.3 0 0.6)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rebeccapurple h w 0% / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple h w 0% / alpha)"), "color(srgb 0.6 0.2 1)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rebeccapurple h w b / 0)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple h w b / 0)"), "color(srgb 0.4 0.2 0.6 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rgb(20%, 40%, 60%, 80%) 0 w b / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rgb(20%, 40%, 60%, 80%) 0 w b / alpha)"), "color(srgb 0.6 0.2 0.2 / 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rgb(20%, 40%, 60%, 80%) 0deg w b / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rgb(20%, 40%, 60%, 80%) 0deg w b / alpha)"), "color(srgb 0.6 0.2 0.2 / 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rgb(20%, 40%, 60%, 80%) h 0% b / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rgb(20%, 40%, 60%, 80%) h 0% b / alpha)"), "color(srgb 0 0.3 0.6 / 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rgb(20%, 40%, 60%, 80%) h w 0% / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rgb(20%, 40%, 60%, 80%) h w 0% / alpha)"), "color(srgb 0.2 0.6 1 / 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rgb(20%, 40%, 60%, 80%) h w b / 0)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rgb(20%, 40%, 60%, 80%) h w b / 0)"), "color(srgb 0.2 0.4 0.6 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rebeccapurple 25 w b / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple 25 w b / alpha)"), "color(srgb 0.6 0.3667 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rebeccapurple 25deg w b / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple 25deg w b / alpha)"), "color(srgb 0.6 0.3667 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rebeccapurple h 20% b / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple h 20% b / alpha)"), "color(srgb 0.4 0.2 0.6)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rebeccapurple h w 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple h w 20% / alpha)"), "color(srgb 0.5 0.2 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rebeccapurple h w b / .2)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple h w b / .2)"), "color(srgb 0.4 0.2 0.6 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rgb(20%, 40%, 60%, 80%) 25 w b / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rgb(20%, 40%, 60%, 80%) 25 w b / alpha)"), "color(srgb 0.6 0.3667 0.2 / 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rgb(20%, 40%, 60%, 80%) 25deg w b / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rgb(20%, 40%, 60%, 80%) 25deg w b / alpha)"), "color(srgb 0.6 0.3667 0.2 / 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rgb(20%, 40%, 60%, 80%) h 20% b / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rgb(20%, 40%, 60%, 80%) h 20% b / alpha)"), "color(srgb 0.2 0.4 0.6 / 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rgb(20%, 40%, 60%, 80%) h w 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rgb(20%, 40%, 60%, 80%) h w 20% / alpha)"), "color(srgb 0.2 0.5 0.8 / 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rgb(20%, 40%, 60%, 80%) h w b / .2)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rgb(20%, 40%, 60%, 80%) h w b / .2)"), "color(srgb 0.2 0.4 0.6 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rebeccapurple h b w)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple h b w)"), "color(srgb 0.6 0.4 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rebeccapurple h alpha w / b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple h alpha w / b)"), "color(srgb 0.405 0.01 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rebeccapurple h w w / w)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple h w w / w)"), "color(srgb 0.5 0.2 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rebeccapurple h alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple h alpha alpha / alpha)"), "color(srgb 0.5 0.01 0.99)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rgb(20%, 40%, 60%, 80%) h b w)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rgb(20%, 40%, 60%, 80%) h b w)"), "color(srgb 0.4 0.6 0.8 / 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rgb(20%, 40%, 60%, 80%) h alpha w / b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rgb(20%, 40%, 60%, 80%) h alpha w / b)"), "color(srgb 0.01 0.404 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rgb(20%, 40%, 60%, 80%) h w w / w)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rgb(20%, 40%, 60%, 80%) h w w / w)"), "color(srgb 0.2 0.5 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rgb(20%, 40%, 60%, 80%) h alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rgb(20%, 40%, 60%, 80%) h alpha alpha / alpha)"), "color(srgb 0.01 0.5 0.992 / 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rebeccapurple calc(h) calc(w) calc(b))", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple calc(h) calc(w) calc(b))"), "color(srgb 0.4 0.2 0.6)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rgb(20%, 40%, 60%, 80%) calc(h) calc(w) calc(b) / calc(alpha))", () => {
    assertFuzzyColor(assert, resolve("hwb(from rgb(20%, 40%, 60%, 80%) calc(h) calc(w) calc(b) / calc(alpha))"), "color(srgb 0.2 0.4 0.6 / 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from hwb(20 30 40 / 0.8) calc(h + 1) calc(w + 1) calc(b + 1) / calc(alpha + 0.01))", () => {
    assertFuzzyColor(assert, resolve("hwb(from hwb(20 30 40 / 0.8) calc(h + 1) calc(w + 1) calc(b + 1) / calc(alpha + 0.01))"), "color(srgb 0.59 0.41 0.31 / 0.81)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rebeccapurple calc((h / 360) * 360deg) calc((w / 100) * 100%) calc((b / 100) * 100%) / calc(alpha * 100%))", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple calc((h / 360) * 360deg) calc((w / 100) * 100%) calc((b / 100) * 100%) / calc(alpha * 100%))"), "color(srgb 0.4 0.2 0.6)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from hwb(from rebeccapurple h w b / calc(alpha + 0.5)) h w b / calc(alpha - 0.5))", () => {
    assertFuzzyColor(assert, resolve("hwb(from hwb(from rebeccapurple h w b / calc(alpha + 0.5)) h w b / calc(alpha - 0.5))"), "color(srgb 0.4 0.2 0.6 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from hwb(from rebeccapurple h w b / calc(alpha - 1.5)) h w b / calc(alpha + 0.5))", () => {
    assertFuzzyColor(assert, resolve("hwb(from hwb(from rebeccapurple h w b / calc(alpha - 1.5)) h w b / calc(alpha + 0.5))"), "color(srgb 0.4 0.2 0.6 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rebeccapurple none none none)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple none none none)"), "hwb(none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rebeccapurple none none none / none)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple none none none / none)"), "hwb(none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rebeccapurple h w none)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple h w none)"), "hwb(270 20% none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rebeccapurple h w none / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple h w none / alpha)"), "hwb(270 20% none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rebeccapurple h w b / none)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple h w b / none)"), "hwb(270 20% 40% / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rebeccapurple none w b / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple none w b / alpha)"), "hwb(none 20% 40%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from hwb(120deg 20% 50% / .5) h w none / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hwb(120deg 20% 50% / .5) h w none / alpha)"), "hwb(120 20% none / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from hwb(120deg 20% 50% / .5) h w b / none)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hwb(120deg 20% 50% / .5) h w b / none)"), "hwb(120 20% 50% / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from hwb(120deg 20% 50% / .5) none w b / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hwb(120deg 20% 50% / .5) none w b / alpha)"), "hwb(none 20% 50% / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from hwb(none none none) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hwb(none none none) h w b)"), "hwb(none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from hwb(none none none / none) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hwb(none none none / none) h w b)"), "hwb(none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from hwb(none none none / none) h w b / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hwb(none none none / none) h w b / alpha)"), "hwb(none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from hwb(120deg none 50% / .5) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hwb(120deg none 50% / .5) h w b)"), "hwb(120 none 50% / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from hwb(120deg 20% 50% / none) h w b / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hwb(120deg 20% 50% / none) h w b / alpha)"), "hwb(120 20% 50% / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from hwb(none 20% 50% / .5) h w b / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hwb(none 20% 50% / .5) h w b / alpha)"), "hwb(none 20% 50% / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, hwb(from rebeccapurple none w b), rebeccapurple)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(from rebeccapurple none w b), rebeccapurple)"), "color(srgb 0.4 0.2 0.6)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from color-mix(in srgb, red, red) h w b / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from color-mix(in srgb, red, red) h w b / alpha)"), "color(srgb 1 0 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(25 20 50) l a b)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50) l a b)"), "lab(25 20 50)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(25 20 50) l a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50) l a b / alpha)"), "lab(25 20 50)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(25 20 50 / 40%) l a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50 / 40%) l a b / alpha)"), "lab(25 20 50 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(200 300 400 / 500%) l a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(200 300 400 / 500%) l a b / alpha)"), "lab(100 300 400)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(-200 -300 -400 / -500%) l a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(-200 -300 -400 / -500%) l a b / alpha)"), "lab(0 -300 -400 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(from lab(25 20 50) l a b) l a b)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(from lab(25 20 50) l a b) l a b)"), "lab(25 20 50)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from color(display-p3 0 0 0) l a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from color(display-p3 0 0 0) l a b / alpha)"), "lab(0 0 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(25 20 50) 0 0 0)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50) 0 0 0)"), "lab(0 0 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(25 20 50) 0 0 0 / 0)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50) 0 0 0 / 0)"), "lab(0 0 0 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(25 20 50) 0 a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50) 0 a b / alpha)"), "lab(0 20 50)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(25 20 50) l 0 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50) l 0 b / alpha)"), "lab(25 0 50)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(25 20 50) l a 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50) l a 0 / alpha)"), "lab(25 20 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(25 20 50) l a b / 0)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50) l a b / 0)"), "lab(25 20 50 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(25 20 50 / 40%) 0 a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50 / 40%) 0 a b / alpha)"), "lab(0 20 50 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(25 20 50 / 40%) l 0 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50 / 40%) l 0 b / alpha)"), "lab(25 0 50 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(25 20 50 / 40%) l a 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50 / 40%) l a 0 / alpha)"), "lab(25 20 0 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(25 20 50 / 40%) l a b / 0)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50 / 40%) l a b / 0)"), "lab(25 20 50 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(25 20 50) 35 a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50) 35 a b / alpha)"), "lab(35 20 50)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(25 20 50) l 35 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50) l 35 b / alpha)"), "lab(25 35 50)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(25 20 50) l a 35 / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50) l a 35 / alpha)"), "lab(25 20 35)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(25 20 50) l a b / .35)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50) l a b / .35)"), "lab(25 20 50 / 0.35)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(25 20 50 / 40%) 35 a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50 / 40%) 35 a b / alpha)"), "lab(35 20 50 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(25 20 50 / 40%) l 35 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50 / 40%) l 35 b / alpha)"), "lab(25 35 50 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(25 20 50 / 40%) l a 35 / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50 / 40%) l a 35 / alpha)"), "lab(25 20 35 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(25 20 50 / 40%) l a b / .35)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50 / 40%) l a b / .35)"), "lab(25 20 50 / 0.35)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(0.7 45 30 / 40%) 200 300 400 / 500)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(0.7 45 30 / 40%) 200 300 400 / 500)"), "lab(100 300 400)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(0.7 45 30 / 40%) -200 -300 -400 / -500)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(0.7 45 30 / 40%) -200 -300 -400 / -500)"), "lab(0 -300 -400 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(25 20 50) l b a)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50) l b a)"), "lab(25 50 20)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(25 20 50) l a a / a)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50) l a a / a)"), "lab(25 20 20)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(25 20 50 / 40%) l b a)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50 / 40%) l b a)"), "lab(25 50 20 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(25 20 50 / 40%) l a a / a)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50 / 40%) l a a / a)"), "lab(25 20 20)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(25 20 50) calc(l) calc(a) calc(b))", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50) calc(l) calc(a) calc(b))"), "lab(25 20 50)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(25 20 50 / 40%) calc(l) calc(a) calc(b) / calc(alpha))", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50 / 40%) calc(l) calc(a) calc(b) / calc(alpha))"), "lab(25 20 50 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(50 5 10 / 0.8) calc(l + 1) calc(a + 1) calc(b + 1) / calc(alpha + 0.01))", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(50 5 10 / 0.8) calc(l + 1) calc(a + 1) calc(b + 1) / calc(alpha + 0.01))"), "lab(51 6 11 / 0.81)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(25 20 50) calc((l / 100) * 100%) calc((a / 125) * 100%) calc((b / 125) * 100%) / calc(alpha * 100%))", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50) calc((l / 100) * 100%) calc((a / 125) * 100%) calc((b / 125) * 100%) / calc(alpha * 100%))"), "lab(25 20 50)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(from lab(25 20 50) l a b / calc(alpha + 0.5)) l a b / calc(alpha - 0.5))", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(from lab(25 20 50) l a b / calc(alpha + 0.5)) l a b / calc(alpha - 0.5))"), "lab(25 20 50 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(from lab(25 20 50) l a b / calc(alpha - 1.5)) l a b / calc(alpha + 0.5))", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(from lab(25 20 50) l a b / calc(alpha - 1.5)) l a b / calc(alpha + 0.5))"), "lab(25 20 50 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(25 20 50) none none none)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50) none none none)"), "lab(none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(25 20 50) none none none / none)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50) none none none / none)"), "lab(none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(25 20 50) l a none)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50) l a none)"), "lab(25 20 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(25 20 50) l a none / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50) l a none / alpha)"), "lab(25 20 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(25 20 50) l a b / none)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50) l a b / none)"), "lab(25 20 50 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(25 20 50 / 40%) l a none / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50 / 40%) l a none / alpha)"), "lab(25 20 none / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(25 20 50 / 40%) l a b / none)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50 / 40%) l a b / none)"), "lab(25 20 50 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(none none none) l a b)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(none none none) l a b)"), "lab(none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(none none none / none) l a b)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(none none none / none) l a b)"), "lab(none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(none none none / none) l a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(none none none / none) l a b / alpha)"), "lab(none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(25 none 50) l a b)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 none 50) l a b)"), "lab(25 none 50)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from lab(25 20 50 / none) l a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50 / none) l a b / alpha)"), "lab(25 20 50 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lab, lab(from lab(25 20 50) none a b), lab(25 20 50))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(from lab(25 20 50) none a b), lab(25 20 50))"), "lab(25 20 50)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lab(from color-mix(in lab, lab(25 20 50), lab(25 20 50)) l a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from color-mix(in lab, lab(25 20 50), lab(25 20 50)) l a b / alpha)"), "lab(25 20 50)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(0.25 0.2 0.5) l a b)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5) l a b)"), "oklab(0.25 0.2 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(0.25 0.2 0.5) l a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5) l a b / alpha)"), "oklab(0.25 0.2 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(0.25 0.2 0.5 / 40%) l a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5 / 40%) l a b / alpha)"), "oklab(0.25 0.2 0.5 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(2 3 4 / 500%) l a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(2 3 4 / 500%) l a b / alpha)"), "oklab(1 3 4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(-2 -3 -4 / -500%) l a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(-2 -3 -4 / -500%) l a b / alpha)"), "oklab(0 -3 -4 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(from oklab(0.25 0.2 0.5) l a b) l a b)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(from oklab(0.25 0.2 0.5) l a b) l a b)"), "oklab(0.25 0.2 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from color(display-p3 0 0 0) l a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from color(display-p3 0 0 0) l a b / alpha)"), "oklab(0 0 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(0.25 0.2 0.5) 0 0 0)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5) 0 0 0)"), "oklab(0 0 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(0.25 0.2 0.5) 0 0 0 / 0)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5) 0 0 0 / 0)"), "oklab(0 0 0 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(0.25 0.2 0.5) 0 a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5) 0 a b / alpha)"), "oklab(0 0.2 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(0.25 0.2 0.5) l 0 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5) l 0 b / alpha)"), "oklab(0.25 0 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(0.25 0.2 0.5) l a 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5) l a 0 / alpha)"), "oklab(0.25 0.2 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(0.25 0.2 0.5) l a b / 0)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5) l a b / 0)"), "oklab(0.25 0.2 0.5 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(0.25 0.2 0.5 / 40%) 0 a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5 / 40%) 0 a b / alpha)"), "oklab(0 0.2 0.5 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(0.25 0.2 0.5 / 40%) l 0 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5 / 40%) l 0 b / alpha)"), "oklab(0.25 0 0.5 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(0.25 0.2 0.5 / 40%) l a 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5 / 40%) l a 0 / alpha)"), "oklab(0.25 0.2 0 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(0.25 0.2 0.5 / 40%) l a b / 0)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5 / 40%) l a b / 0)"), "oklab(0.25 0.2 0.5 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(0.25 0.2 0.5) 0.35 a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5) 0.35 a b / alpha)"), "oklab(0.35 0.2 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(0.25 0.2 0.5) l 0.35 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5) l 0.35 b / alpha)"), "oklab(0.25 0.35 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(0.25 0.2 0.5) l a 0.35 / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5) l a 0.35 / alpha)"), "oklab(0.25 0.2 0.35)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(0.25 0.2 0.5) l a b / .35)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5) l a b / .35)"), "oklab(0.25 0.2 0.5 / 0.35)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(0.25 0.2 0.5 / 40%) 0.35 a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5 / 40%) 0.35 a b / alpha)"), "oklab(0.35 0.2 0.5 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(0.25 0.2 0.5 / 40%) l 0.35 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5 / 40%) l 0.35 b / alpha)"), "oklab(0.25 0.35 0.5 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(0.25 0.2 0.5 / 40%) l a 0.35 / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5 / 40%) l a 0.35 / alpha)"), "oklab(0.25 0.2 0.35 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(0.25 0.2 0.5 / 40%) l a b / .35)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5 / 40%) l a b / .35)"), "oklab(0.25 0.2 0.5 / 0.35)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(0.7 0.45 0.3 / 40%) 2 3 4 / 500)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.7 0.45 0.3 / 40%) 2 3 4 / 500)"), "oklab(1 3 4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(0.7 0.45 0.3 / 40%) -2 -3 -4 / -500)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.7 0.45 0.3 / 40%) -2 -3 -4 / -500)"), "oklab(0 -3 -4 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(0.25 0.2 0.5) l b a)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5) l b a)"), "oklab(0.25 0.5 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(0.25 0.2 0.5) l a a / a)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5) l a a / a)"), "oklab(0.25 0.2 0.2 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(0.25 0.2 0.5 / 40%) l b a)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5 / 40%) l b a)"), "oklab(0.25 0.5 0.2 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(0.25 0.2 0.5 / 40%) l a a / a)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5 / 40%) l a a / a)"), "oklab(0.25 0.2 0.2 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(0.25 0.2 0.5) calc(l) calc(a) calc(b))", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5) calc(l) calc(a) calc(b))"), "oklab(0.25 0.2 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(0.25 0.2 0.5 / 40%) calc(l) calc(a) calc(b) / calc(alpha))", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5 / 40%) calc(l) calc(a) calc(b) / calc(alpha))"), "oklab(0.25 0.2 0.5 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(0.5 .05 0.1 / 0.8) calc(l + 0.01) calc(a + 0.01) calc(b + 0.01) / calc(alpha + 0.01))", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.5 .05 0.1 / 0.8) calc(l + 0.01) calc(a + 0.01) calc(b + 0.01) / calc(alpha + 0.01))"), "oklab(0.51 0.06 0.11 / 0.81)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(0.25 0.2 0.5) calc(l * 100%) calc((a / 0.4) * 100%) calc((b / 0.4) * 100%) / calc(alpha * 100%))", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5) calc(l * 100%) calc((a / 0.4) * 100%) calc((b / 0.4) * 100%) / calc(alpha * 100%))"), "oklab(0.25 0.2 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(from oklab(0.25 0.2 0.5) l a b / calc(alpha + 0.5)) l a b / calc(alpha - 0.5))", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(from oklab(0.25 0.2 0.5) l a b / calc(alpha + 0.5)) l a b / calc(alpha - 0.5))"), "oklab(0.25 0.2 0.5 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(from oklab(0.25 0.2 0.5) l a b / calc(alpha - 1.5)) l a b / calc(alpha + 0.5))", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(from oklab(0.25 0.2 0.5) l a b / calc(alpha - 1.5)) l a b / calc(alpha + 0.5))"), "oklab(0.25 0.2 0.5 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(0.25 0.2 0.5) none none none)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5) none none none)"), "oklab(none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(0.25 0.2 0.5) none none none / none)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5) none none none / none)"), "oklab(none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(0.25 0.2 0.5) l a none)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5) l a none)"), "oklab(0.25 0.2 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(0.25 0.2 0.5) l a none / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5) l a none / alpha)"), "oklab(0.25 0.2 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(0.25 0.2 0.5) l a b / none)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5) l a b / none)"), "oklab(0.25 0.2 0.5 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(0.25 0.2 0.5 / 40%) l a none / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5 / 40%) l a none / alpha)"), "oklab(0.25 0.2 none / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(0.25 0.2 0.5 / 40%) l a b / none)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5 / 40%) l a b / none)"), "oklab(0.25 0.2 0.5 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(none none none) l a b)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(none none none) l a b)"), "oklab(none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(none none none / none) l a b)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(none none none / none) l a b)"), "oklab(none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(none none none / none) l a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(none none none / none) l a b / alpha)"), "oklab(none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(0.25 none 0.5) l a b)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 none 0.5) l a b)"), "oklab(0.25 none 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from oklab(0.25 0.2 0.5 / none) l a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5 / none) l a b / alpha)"), "oklab(0.25 0.2 0.5 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklab, oklab(from oklab(0.25 0.2 0.5) none a b), oklab(0.25 0.2 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(from oklab(0.25 0.2 0.5) none a b), oklab(0.25 0.2 0.5))"), "oklab(0.25 0.2 0.5)", 0.0004);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from color-mix(in oklab, oklab(0.25 0.2 0.5), oklab(0.25 0.2 0.5)) l a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from color-mix(in oklab, oklab(0.25 0.2 0.5), oklab(0.25 0.2 0.5)) l a b / alpha)"), "oklab(0.25 0.2 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 45 30) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) l c h)"), "lch(0.7 45 30)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 45 30) l c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) l c h / alpha)"), "lch(0.7 45 30)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 45 30 / 40%) l c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30 / 40%) l c h / alpha)"), "lch(0.7 45 30 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(200 300 400 / 500%) l c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(200 300 400 / 500%) l c h / alpha)"), "lch(100 300 40)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(-200 -300 -400 / -500%) l c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(-200 -300 -400 / -500%) l c h / alpha)"), "lch(0 0 320 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(from lch(0.7 45 30) l c h) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(from lch(0.7 45 30) l c h) l c h)"), "lch(0.7 45 30)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from color(display-p3 0 0 0) l c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from color(display-p3 0 0 0) l c h / alpha)"), "lch(0 0 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lab(0.7 45 30) l c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lab(0.7 45 30) l c h / alpha)"), "lch(0.7 54.08327 33.690068)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 45 30) 0 0 0)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) 0 0 0)"), "lch(0 0 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 45 30) 0 0 0deg)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) 0 0 0deg)"), "lch(0 0 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 45 30) 0 0 0 / 0)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) 0 0 0 / 0)"), "lch(0 0 0 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 45 30) 0 0 0deg / 0)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) 0 0 0deg / 0)"), "lch(0 0 0 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 45 30) 0 c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) 0 c h / alpha)"), "lch(0 45 30)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 45 30) l 0 h / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) l 0 h / alpha)"), "lch(0.7 0 30)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 45 30) l c 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) l c 0 / alpha)"), "lch(0.7 45 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 45 30) l c 0deg / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) l c 0deg / alpha)"), "lch(0.7 45 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 45 30) l c h / 0)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) l c h / 0)"), "lch(0.7 45 30 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 45 30 / 40%) 0 c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30 / 40%) 0 c h / alpha)"), "lch(0 45 30 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 45 30 / 40%) l 0 h / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30 / 40%) l 0 h / alpha)"), "lch(0.7 0 30 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 45 30 / 40%) l c 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30 / 40%) l c 0 / alpha)"), "lch(0.7 45 0 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 45 30 / 40%) l c 0deg / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30 / 40%) l c 0deg / alpha)"), "lch(0.7 45 0 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 45 30 / 40%) l c h / 0)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30 / 40%) l c h / 0)"), "lch(0.7 45 30 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 45 30) 25 c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) 25 c h / alpha)"), "lch(25 45 30)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 45 30) l 25 h / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) l 25 h / alpha)"), "lch(0.7 25 30)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 45 30) l c 25 / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) l c 25 / alpha)"), "lch(0.7 45 25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 45 30) l c 25deg / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) l c 25deg / alpha)"), "lch(0.7 45 25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 45 30) l c h / .25)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) l c h / .25)"), "lch(0.7 45 30 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 45 30 / 40%) 25 c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30 / 40%) 25 c h / alpha)"), "lch(25 45 30 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 45 30 / 40%) l 25 h / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30 / 40%) l 25 h / alpha)"), "lch(0.7 25 30 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 45 30 / 40%) l c 25 / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30 / 40%) l c 25 / alpha)"), "lch(0.7 45 25 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 45 30 / 40%) l c 25deg / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30 / 40%) l c 25deg / alpha)"), "lch(0.7 45 25 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 45 30 / 40%) l c h / .25)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30 / 40%) l c h / .25)"), "lch(0.7 45 30 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 45 30 / 40%) 200 300 400 / 500)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30 / 40%) 200 300 400 / 500)"), "lch(100 300 40)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 45 30 / 40%) -200 -300 -400 / -500)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30 / 40%) -200 -300 -400 / -500)"), "lch(0 0 320 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 45 30 / 40%) 50 120 400deg / 500)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30 / 40%) 50 120 400deg / 500)"), "lch(50 120 40)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 45 30 / 40%) 50 120 -400deg / -500)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30 / 40%) 50 120 -400deg / -500)"), "lch(50 120 320 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(.7 45 30) l c c / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(.7 45 30) l c c / alpha)"), "lch(0.7 45 45)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(.7 45 30 / 40%) l c c / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(.7 45 30 / 40%) l c c / alpha)"), "lch(0.7 45 45 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 45 30) calc(l) calc(c) calc(h))", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) calc(l) calc(c) calc(h))"), "lch(0.7 45 30)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 45 30 / 40%) calc(l) calc(c) calc(h) / calc(alpha))", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30 / 40%) calc(l) calc(c) calc(h) / calc(alpha))"), "lch(0.7 45 30 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(50 5 10 / 0.8) calc(l + 1) calc(c + 1) calc(h + 1) / calc(alpha + 0.01))", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(50 5 10 / 0.8) calc(l + 1) calc(c + 1) calc(h + 1) / calc(alpha + 0.01))"), "lch(51 6 11 / 0.81)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 45 30) calc((l / 100) * 100%) calc((c / 150) * 100%) calc((h / 360) * 360deg) / calc(alpha * 100%))", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) calc((l / 100) * 100%) calc((c / 150) * 100%) calc((h / 360) * 360deg) / calc(alpha * 100%))"), "lch(0.7 45 30)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from red calc((49.44 - l) * infinity) 0 0)", () => {
    assertFuzzyColor(assert, resolve("lch(from red calc((49.44 - l) * infinity) 0 0)"), "lch(0 0 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from blue calc((49.44 - l) * infinity) 0 0)", () => {
    assertFuzzyColor(assert, resolve("lch(from blue calc((49.44 - l) * infinity) 0 0)"), "lch(100 0 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(from lch(0.7 45 30) l c h / calc(alpha + 0.5)) l c h / calc(alpha - 0.5))", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(from lch(0.7 45 30) l c h / calc(alpha + 0.5)) l c h / calc(alpha - 0.5))"), "lch(0.7 45 30 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(from lch(0.7 45 30) l c h / calc(alpha - 1.5)) l c h / calc(alpha + 0.5))", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(from lch(0.7 45 30) l c h / calc(alpha - 1.5)) l c h / calc(alpha + 0.5))"), "lch(0.7 45 30 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 45 30) none none none)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) none none none)"), "lch(none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 45 30) none none none / none)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) none none none / none)"), "lch(none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 45 30) l c none)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) l c none)"), "lch(0.7 45 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 45 30) l c none / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) l c none / alpha)"), "lch(0.7 45 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 45 30) l c h / none)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) l c h / none)"), "lch(0.7 45 30 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 45 30 / 40%) l c none / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30 / 40%) l c none / alpha)"), "lch(0.7 45 none / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 45 30 / 40%) l c h / none)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30 / 40%) l c h / none)"), "lch(0.7 45 30 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(none none none) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(none none none) l c h)"), "lch(none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(none none none / none) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(none none none / none) l c h)"), "lch(none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(none none none / none) l c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(none none none / none) l c h / alpha)"), "lch(none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 none 30) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 none 30) l c h)"), "lch(0.7 none 30)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0.7 45 30 / none) l c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30 / none) l c h / alpha)"), "lch(0.7 45 30 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, lch(from lch(0.7 45 30) l c none), lch(0.7 45 30))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(from lch(0.7 45 30) l c none), lch(0.7 45 30))"), "lch(0.7 45 30)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] lch(from color-mix(in lch, lch(70 45 30), lch(70 45 30)) l c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from color-mix(in lch, lch(70 45 30), lch(70 45 30)) l c h / alpha)"), "lch(70 45 30)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 0.45 30) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) l c h)"), "oklch(0.7 0.45 30)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 0.45 30) l c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) l c h / alpha)"), "oklch(0.7 0.45 30)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 0.45 30 / 40%) l c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30 / 40%) l c h / alpha)"), "oklch(0.7 0.45 30 / 0.4)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(2 3 400 / 500%) l c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(2 3 400 / 500%) l c h / alpha)"), "oklch(1 3 40)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(-2 -3 -400 / -500%) l c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(-2 -3 -400 / -500%) l c h / alpha)"), "oklch(0 0 320 / 0)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(from oklch(0.7 0.45 30) l c h) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(from oklch(0.7 0.45 30) l c h) l c h)"), "oklch(0.7 0.45 30)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from color(display-p3 0 0 0) l c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from color(display-p3 0 0 0) l c h / alpha)"), "oklch(0 0 none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklab(0.7 45 30) l c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklab(0.7 45 30) l c h / alpha)"), "oklch(0.7 54.08327 33.690068)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 0.45 30) 0 0 0)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) 0 0 0)"), "oklch(0 0 0)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 0.45 30) 0 0 0deg)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) 0 0 0deg)"), "oklch(0 0 0)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 0.45 30) 0 0 0 / 0)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) 0 0 0 / 0)"), "oklch(0 0 0 / 0)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 0.45 30) 0 0 0deg / 0)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) 0 0 0deg / 0)"), "oklch(0 0 0 / 0)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 0.45 30) 0 c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) 0 c h / alpha)"), "oklch(0 0.45 30)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 0.45 30) l 0 h / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) l 0 h / alpha)"), "oklch(0.7 0 30)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 0.45 30) l c 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) l c 0 / alpha)"), "oklch(0.7 0.45 0)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 0.45 30) l c 0deg / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) l c 0deg / alpha)"), "oklch(0.7 0.45 0)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 0.45 30) l c h / 0)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) l c h / 0)"), "oklch(0.7 0.45 30 / 0)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 0.45 30 / 40%) 0 c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30 / 40%) 0 c h / alpha)"), "oklch(0 0.45 30 / 0.4)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 0.45 30 / 40%) l 0 h / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30 / 40%) l 0 h / alpha)"), "oklch(0.7 0 30 / 0.4)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 0.45 30 / 40%) l c 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30 / 40%) l c 0 / alpha)"), "oklch(0.7 0.45 0 / 0.4)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 0.45 30 / 40%) l c 0deg / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30 / 40%) l c 0deg / alpha)"), "oklch(0.7 0.45 0 / 0.4)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 0.45 30 / 40%) l c h / 0)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30 / 40%) l c h / 0)"), "oklch(0.7 0.45 30 / 0)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 0.45 30) 0.25 c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) 0.25 c h / alpha)"), "oklch(0.25 0.45 30)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 0.45 30) l 0.25 h / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) l 0.25 h / alpha)"), "oklch(0.7 0.25 30)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 0.45 30) l c 25 / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) l c 25 / alpha)"), "oklch(0.7 0.45 25)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 0.45 30) l c 25deg / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) l c 25deg / alpha)"), "oklch(0.7 0.45 25)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 0.45 30) l c h / .25)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) l c h / .25)"), "oklch(0.7 0.45 30 / 0.25)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 0.45 30 / 40%) 0.25 c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30 / 40%) 0.25 c h / alpha)"), "oklch(0.25 0.45 30 / 0.4)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 0.45 30 / 40%) l 0.25 h / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30 / 40%) l 0.25 h / alpha)"), "oklch(0.7 0.25 30 / 0.4)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 0.45 30 / 40%) l c 25 / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30 / 40%) l c 25 / alpha)"), "oklch(0.7 0.45 25 / 0.4)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 0.45 30 / 40%) l c 25deg / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30 / 40%) l c 25deg / alpha)"), "oklch(0.7 0.45 25 / 0.4)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 0.45 30 / 40%) l c h / .25)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30 / 40%) l c h / .25)"), "oklch(0.7 0.45 30 / 0.25)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 0.45 30 / 40%) 2 3 400 / 500)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30 / 40%) 2 3 400 / 500)"), "oklch(1 3 40)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 0.45 30 / 40%) -2 -3 -400 / -500)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30 / 40%) -2 -3 -400 / -500)"), "oklch(0 0 320 / 0)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 0.45 30 / 40%) 0.5 1.2 400deg / 500)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30 / 40%) 0.5 1.2 400deg / 500)"), "oklch(0.5 1.2 40)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 0.45 30 / 40%) 0.5 1.2 -400deg / -500)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30 / 40%) 0.5 1.2 -400deg / -500)"), "oklch(0.5 1.2 320 / 0)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(.7 0.45 30) l c c / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(.7 0.45 30) l c c / alpha)"), "oklch(0.7 0.45 0.45)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(.7 0.45 30 / 40%) l c c / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(.7 0.45 30 / 40%) l c c / alpha)"), "oklch(0.7 0.45 0.45 / 0.4)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 0.45 30) calc(l) calc(c) calc(h))", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) calc(l) calc(c) calc(h))"), "oklch(0.7 0.45 30)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 0.45 30 / 40%) calc(l) calc(c) calc(h) / calc(alpha))", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30 / 40%) calc(l) calc(c) calc(h) / calc(alpha))"), "oklch(0.7 0.45 30 / 0.4)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.5 .05 0.1 / 0.8) calc(l + 0.01) calc(c + 0.01) calc(h + 0.01) / calc(alpha + 0.01))", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.5 .05 0.1 / 0.8) calc(l + 0.01) calc(c + 0.01) calc(h + 0.01) / calc(alpha + 0.01))"), "oklch(0.51 0.06 0.11 / 0.81)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 0.45 30) calc(l * 100%) calc((c / 0.4) * 100%) calc((h / 360) * 360deg) / calc(alpha * 100%))", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) calc(l * 100%) calc((c / 0.4) * 100%) calc((h / 360) * 360deg) / calc(alpha * 100%))"), "oklch(0.7 0.45 30)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(from oklch(0.7 0.45 30) l c h / calc(alpha + 0.5)) l c h / calc(alpha - 0.5))", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(from oklch(0.7 0.45 30) l c h / calc(alpha + 0.5)) l c h / calc(alpha - 0.5))"), "oklch(0.7 0.45 30 / 0.5)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(from oklch(0.7 0.45 30) l c h / calc(alpha - 1.5)) l c h / calc(alpha + 0.5))", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(from oklch(0.7 0.45 30) l c h / calc(alpha - 1.5)) l c h / calc(alpha + 0.5))"), "oklch(0.7 0.45 30 / 0.5)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from blue .5 .3 180deg)", () => {
    assertFuzzyColor(assert, resolve("oklch(from blue .5 .3 180deg)"), "oklch(0.5 0.3 180)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from blue .5 .3 .5turn)", () => {
    assertFuzzyColor(assert, resolve("oklch(from blue .5 .3 .5turn)"), "oklch(0.5 0.3 180)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from blue .5 .3 calc(pi * 1rad))", () => {
    assertFuzzyColor(assert, resolve("oklch(from blue .5 .3 calc(pi * 1rad))"), "oklch(0.5 0.3 180)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from blue .5 .3 200grad)", () => {
    assertFuzzyColor(assert, resolve("oklch(from blue .5 .3 200grad)"), "oklch(0.5 0.3 180)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from blue .5 .3 calc(120deg + 60deg))", () => {
    assertFuzzyColor(assert, resolve("oklch(from blue .5 .3 calc(120deg + 60deg))"), "oklch(0.5 0.3 180)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from blue .5 .3 calc(90deg + (pi * 0.5rad)))", () => {
    assertFuzzyColor(assert, resolve("oklch(from blue .5 .3 calc(90deg + (pi * 0.5rad)))"), "oklch(0.5 0.3 180)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from blue .5 .3 calc(0.25turn + 100grad))", () => {
    assertFuzzyColor(assert, resolve("oklch(from blue .5 .3 calc(0.25turn + 100grad))"), "oklch(0.5 0.3 180)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from blue .5 .3 calc(180deg))", () => {
    assertFuzzyColor(assert, resolve("oklch(from blue .5 .3 calc(180deg))"), "oklch(0.5 0.3 180)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from blue .5 .3 calc(0.2turn + 0.3turn))", () => {
    assertFuzzyColor(assert, resolve("oklch(from blue .5 .3 calc(0.2turn + 0.3turn))"), "oklch(0.5 0.3 180)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 0.45 30) none none none)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) none none none)"), "oklch(none none none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 0.45 30) none none none / none)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) none none none / none)"), "oklch(none none none / none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 0.45 30) l c none)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) l c none)"), "oklch(0.7 0.45 none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 0.45 30) l c none / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) l c none / alpha)"), "oklch(0.7 0.45 none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 0.45 30) l c h / none)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) l c h / none)"), "oklch(0.7 0.45 30 / none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 0.45 30 / 40%) l c none / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30 / 40%) l c none / alpha)"), "oklch(0.7 0.45 none / 0.4)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 0.45 30 / 40%) l c h / none)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30 / 40%) l c h / none)"), "oklch(0.7 0.45 30 / none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(none none none) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(none none none) l c h)"), "oklch(none none none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(none none none / none) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(none none none / none) l c h)"), "oklch(none none none / none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(none none none / none) l c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(none none none / none) l c h / alpha)"), "oklch(none none none / none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 none 30) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 none 30) l c h)"), "oklch(0.7 none 30)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.7 0.45 30 / none) l c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30 / none) l c h / alpha)"), "oklch(0.7 0.45 30 / none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, oklch(from oklch(0.7 0.45 30) l c none), oklch(0.7 0.45 30))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(from oklch(0.7 0.45 30) l c none), oklch(0.7 0.45 30))"), "oklch(0.7 0.45 30)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from color-mix(in oklch, oklch(0.7 0.45 30), oklch(0.7 0.45 30)) l c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from color-mix(in oklch, oklch(0.7 0.45 30), oklch(0.7 0.45 30)) l c h / alpha)"), "oklch(0.7 0.45 30)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3) srgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb r g b)"), "color(srgb 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3) srgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb r g b / alpha)"), "color(srgb 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r g b)"), "color(srgb 0.7 0.5 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r g b / alpha)"), "color(srgb 0.7 0.5 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(srgb 0.7 0.5 0.3) srgb r g b) srgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(srgb 0.7 0.5 0.3) srgb r g b) srgb r g b)"), "color(srgb 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3) srgb 0 0 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb 0 0 0)"), "color(srgb 0 0 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3) srgb 0 0 0 / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb 0 0 0 / 0)"), "color(srgb 0 0 0 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3) srgb 0 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb 0 g b / alpha)"), "color(srgb 0 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3) srgb r 0 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb r 0 b / alpha)"), "color(srgb 0.7 0 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3) srgb r g 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb r g 0 / alpha)"), "color(srgb 0.7 0.5 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3) srgb r g b / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb r g b / 0)"), "color(srgb 0.7 0.5 0.3 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3 / 40%) srgb 0 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 40%) srgb 0 g b / alpha)"), "color(srgb 0 0.5 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r 0 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r 0 b / alpha)"), "color(srgb 0.7 0 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r g 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r g 0 / alpha)"), "color(srgb 0.7 0.5 0 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r g b / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r g b / 0)"), "color(srgb 0.7 0.5 0.3 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3) srgb 0.2 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb 0.2 g b / alpha)"), "color(srgb 0.2 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3) srgb 20% g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb 20% g b / alpha)"), "color(srgb 0.2 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3) srgb r 0.2 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb r 0.2 b / alpha)"), "color(srgb 0.7 0.2 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3) srgb r 20% b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb r 20% b / alpha)"), "color(srgb 0.7 0.2 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3) srgb r g 0.2 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb r g 0.2 / alpha)"), "color(srgb 0.7 0.5 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3) srgb r g 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb r g 20% / alpha)"), "color(srgb 0.7 0.5 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3) srgb r g b / 0.2)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb r g b / 0.2)"), "color(srgb 0.7 0.5 0.3 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3) srgb r g b / 20%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb r g b / 20%)"), "color(srgb 0.7 0.5 0.3 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3 / 40%) srgb 0.2 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 40%) srgb 0.2 g b / alpha)"), "color(srgb 0.2 0.5 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3 / 40%) srgb 20% g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 40%) srgb 20% g b / alpha)"), "color(srgb 0.2 0.5 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r 0.2 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r 0.2 b / alpha)"), "color(srgb 0.7 0.2 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r 20% b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r 20% b / alpha)"), "color(srgb 0.7 0.2 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r g 0.2 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r g 0.2 / alpha)"), "color(srgb 0.7 0.5 0.2 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r g 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r g 20% / alpha)"), "color(srgb 0.7 0.5 0.2 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r g b / 0.2)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r g b / 0.2)"), "color(srgb 0.7 0.5 0.3 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r g b / 20%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r g b / 20%)"), "color(srgb 0.7 0.5 0.3 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3) srgb 2 3 4)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb 2 3 4)"), "color(srgb 2 3 4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3) srgb 2 3 4 / 5)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb 2 3 4 / 5)"), "color(srgb 2 3 4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3) srgb -2 -3 -4)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb -2 -3 -4)"), "color(srgb -2 -3 -4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3) srgb -2 -3 -4 / -5)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb -2 -3 -4 / -5)"), "color(srgb -2 -3 -4 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3) srgb 200% 300% 400%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb 200% 300% 400%)"), "color(srgb 2 3 4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3) srgb 200% 300% 400% / 500%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb 200% 300% 400% / 500%)"), "color(srgb 2 3 4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3) srgb -200% -300% -400%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb -200% -300% -400%)"), "color(srgb -2 -3 -4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3) srgb -200% -300% -400% / -500%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb -200% -300% -400% / -500%)"), "color(srgb -2 -3 -4 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3) srgb g b r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb g b r)"), "color(srgb 0.5 0.3 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3) srgb b alpha r / g)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb b alpha r / g)"), "color(srgb 0.3 1 0.7 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3) srgb r r r / r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb r r r / r)"), "color(srgb 0.7 0.7 0.7 / 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3) srgb alpha alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb alpha alpha alpha / alpha)"), "color(srgb 1 1 1)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3 / 40%) srgb g b r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 40%) srgb g b r)"), "color(srgb 0.5 0.3 0.7 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3 / 40%) srgb b alpha r / g)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 40%) srgb b alpha r / g)"), "color(srgb 0.3 0.4 0.7 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r r r / r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r r r / r)"), "color(srgb 0.7 0.7 0.7 / 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3 / 40%) srgb alpha alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 40%) srgb alpha alpha alpha / alpha)"), "color(srgb 0.4 0.4 0.4 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 1.7 1.5 1.3) srgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 1.7 1.5 1.3) srgb r g b)"), "color(srgb 1.7 1.5 1.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 1.7 1.5 1.3) srgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 1.7 1.5 1.3) srgb r g b / alpha)"), "color(srgb 1.7 1.5 1.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 1.7 1.5 1.3 / 140%) srgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 1.7 1.5 1.3 / 140%) srgb r g b)"), "color(srgb 1.7 1.5 1.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 1.7 1.5 1.3 / 140%) srgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 1.7 1.5 1.3 / 140%) srgb r g b / alpha)"), "color(srgb 1.7 1.5 1.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb -0.7 -0.5 -0.3) srgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb -0.7 -0.5 -0.3) srgb r g b)"), "color(srgb -0.7 -0.5 -0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb -0.7 -0.5 -0.3) srgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb -0.7 -0.5 -0.3) srgb r g b / alpha)"), "color(srgb -0.7 -0.5 -0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb -0.7 -0.5 -0.3 / -40%) srgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb -0.7 -0.5 -0.3 / -40%) srgb r g b)"), "color(srgb -0.7 -0.5 -0.3 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb -0.7 -0.5 -0.3 / -40%) srgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb -0.7 -0.5 -0.3 / -40%) srgb r g b / alpha)"), "color(srgb -0.7 -0.5 -0.3 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3) srgb calc(r) calc(g) calc(b))", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb calc(r) calc(g) calc(b))"), "color(srgb 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3 / 40%) srgb calc(r) calc(g) calc(b) / calc(alpha))", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 40%) srgb calc(r) calc(g) calc(b) / calc(alpha))"), "color(srgb 0.7 0.5 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3 / 0.8) srgb calc(r + 0.01) calc(g + 0.01) calc(b + 0.01) / calc(alpha + 0.01))", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 0.8) srgb calc(r + 0.01) calc(g + 0.01) calc(b + 0.01) / calc(alpha + 0.01))"), "color(srgb 0.71 0.51 0.31 / 0.81)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3) srgb calc(r * 100%) calc(g * 100%) calc(b * 100%) / calc(alpha * 100%))", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb calc(r * 100%) calc(g * 100%) calc(b * 100%) / calc(alpha * 100%))"), "color(srgb 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(srgb 0.7 0.5 0.3) srgb r g b / calc(alpha + 0.5)) srgb r g b / calc(alpha - 0.5))", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(srgb 0.7 0.5 0.3) srgb r g b / calc(alpha + 0.5)) srgb r g b / calc(alpha - 0.5))"), "color(srgb 0.7 0.5 0.3 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(srgb 0.7 0.5 0.3) srgb r g b / calc(alpha - 1.5)) srgb r g b / calc(alpha + 0.5))", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(srgb 0.7 0.5 0.3) srgb r g b / calc(alpha - 1.5)) srgb r g b / calc(alpha + 0.5))"), "color(srgb 0.7 0.5 0.3 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3) srgb none none none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb none none none)"), "color(srgb none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3) srgb none none none / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb none none none / none)"), "color(srgb none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3) srgb r g none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb r g none)"), "color(srgb 0.7 0.5 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3) srgb r g none / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb r g none / alpha)"), "color(srgb 0.7 0.5 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3) srgb r g b / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb r g b / none)"), "color(srgb 0.7 0.5 0.3 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r g none / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r g none / alpha)"), "color(srgb 0.7 0.5 none / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r g b / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r g b / none)"), "color(srgb 0.7 0.5 0.3 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb none none none) srgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb none none none) srgb r g b)"), "color(srgb none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb none none none / none) srgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb none none none / none) srgb r g b)"), "color(srgb none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb none none none / none) srgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb none none none / none) srgb r g b / alpha)"), "color(srgb none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 none 0.3) srgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 none 0.3) srgb r g b)"), "color(srgb 0.7 none 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.7 0.5 0.3 / none) srgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / none) srgb r g b / alpha)"), "color(srgb 0.7 0.5 0.3 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color-mix(in xyz, color(srgb 0.7 0.5 0.3), color(srgb 0.7 0.5 0.3)) srgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color-mix(in xyz, color(srgb 0.7 0.5 0.3), color(srgb 0.7 0.5 0.3)) srgb r g b / alpha)"), "color(srgb 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g b)"), "color(srgb-linear 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g b / alpha)"), "color(srgb-linear 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r g b)"), "color(srgb-linear 0.7 0.5 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r g b / alpha)"), "color(srgb-linear 0.7 0.5 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g b) srgb-linear r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g b) srgb-linear r g b)"), "color(srgb-linear 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 0 0 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 0 0 0)"), "color(srgb-linear 0 0 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 0 0 0 / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 0 0 0 / 0)"), "color(srgb-linear 0 0 0 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 0 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 0 g b / alpha)"), "color(srgb-linear 0 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r 0 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r 0 b / alpha)"), "color(srgb-linear 0.7 0 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g 0 / alpha)"), "color(srgb-linear 0.7 0.5 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g b / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g b / 0)"), "color(srgb-linear 0.7 0.5 0.3 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear 0 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear 0 g b / alpha)"), "color(srgb-linear 0 0.5 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r 0 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r 0 b / alpha)"), "color(srgb-linear 0.7 0 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r g 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r g 0 / alpha)"), "color(srgb-linear 0.7 0.5 0 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r g b / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r g b / 0)"), "color(srgb-linear 0.7 0.5 0.3 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 0.2 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 0.2 g b / alpha)"), "color(srgb-linear 0.2 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 20% g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 20% g b / alpha)"), "color(srgb-linear 0.2 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r 0.2 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r 0.2 b / alpha)"), "color(srgb-linear 0.7 0.2 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r 20% b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r 20% b / alpha)"), "color(srgb-linear 0.7 0.2 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g 0.2 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g 0.2 / alpha)"), "color(srgb-linear 0.7 0.5 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g 20% / alpha)"), "color(srgb-linear 0.7 0.5 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g b / 0.2)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g b / 0.2)"), "color(srgb-linear 0.7 0.5 0.3 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g b / 20%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g b / 20%)"), "color(srgb-linear 0.7 0.5 0.3 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear 0.2 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear 0.2 g b / alpha)"), "color(srgb-linear 0.2 0.5 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear 20% g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear 20% g b / alpha)"), "color(srgb-linear 0.2 0.5 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r 0.2 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r 0.2 b / alpha)"), "color(srgb-linear 0.7 0.2 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r 20% b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r 20% b / alpha)"), "color(srgb-linear 0.7 0.2 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r g 0.2 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r g 0.2 / alpha)"), "color(srgb-linear 0.7 0.5 0.2 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r g 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r g 20% / alpha)"), "color(srgb-linear 0.7 0.5 0.2 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r g b / 0.2)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r g b / 0.2)"), "color(srgb-linear 0.7 0.5 0.3 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r g b / 20%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r g b / 20%)"), "color(srgb-linear 0.7 0.5 0.3 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 2 3 4)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 2 3 4)"), "color(srgb-linear 2 3 4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 2 3 4 / 5)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 2 3 4 / 5)"), "color(srgb-linear 2 3 4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear -2 -3 -4)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear -2 -3 -4)"), "color(srgb-linear -2 -3 -4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear -2 -3 -4 / -5)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear -2 -3 -4 / -5)"), "color(srgb-linear -2 -3 -4 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 200% 300% 400%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 200% 300% 400%)"), "color(srgb-linear 2 3 4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 200% 300% 400% / 500%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 200% 300% 400% / 500%)"), "color(srgb-linear 2 3 4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear -200% -300% -400%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear -200% -300% -400%)"), "color(srgb-linear -2 -3 -4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear -200% -300% -400% / -500%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear -200% -300% -400% / -500%)"), "color(srgb-linear -2 -3 -4 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear g b r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear g b r)"), "color(srgb-linear 0.5 0.3 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear b alpha r / g)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear b alpha r / g)"), "color(srgb-linear 0.3 1 0.7 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r r r / r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r r r / r)"), "color(srgb-linear 0.7 0.7 0.7 / 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear alpha alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear alpha alpha alpha / alpha)"), "color(srgb-linear 1 1 1)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear g b r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear g b r)"), "color(srgb-linear 0.5 0.3 0.7 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear b alpha r / g)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear b alpha r / g)"), "color(srgb-linear 0.3 0.4 0.7 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r r r / r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r r r / r)"), "color(srgb-linear 0.7 0.7 0.7 / 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear alpha alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear alpha alpha alpha / alpha)"), "color(srgb-linear 0.4 0.4 0.4 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 1.7 1.5 1.3) srgb-linear r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 1.7 1.5 1.3) srgb-linear r g b)"), "color(srgb-linear 1.7 1.5 1.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 1.7 1.5 1.3) srgb-linear r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 1.7 1.5 1.3) srgb-linear r g b / alpha)"), "color(srgb-linear 1.7 1.5 1.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 1.7 1.5 1.3 / 140%) srgb-linear r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 1.7 1.5 1.3 / 140%) srgb-linear r g b)"), "color(srgb-linear 1.7 1.5 1.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 1.7 1.5 1.3 / 140%) srgb-linear r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 1.7 1.5 1.3 / 140%) srgb-linear r g b / alpha)"), "color(srgb-linear 1.7 1.5 1.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear -0.7 -0.5 -0.3) srgb-linear r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear -0.7 -0.5 -0.3) srgb-linear r g b)"), "color(srgb-linear -0.7 -0.5 -0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear -0.7 -0.5 -0.3) srgb-linear r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear -0.7 -0.5 -0.3) srgb-linear r g b / alpha)"), "color(srgb-linear -0.7 -0.5 -0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear -0.7 -0.5 -0.3 / -40%) srgb-linear r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear -0.7 -0.5 -0.3 / -40%) srgb-linear r g b)"), "color(srgb-linear -0.7 -0.5 -0.3 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear -0.7 -0.5 -0.3 / -40%) srgb-linear r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear -0.7 -0.5 -0.3 / -40%) srgb-linear r g b / alpha)"), "color(srgb-linear -0.7 -0.5 -0.3 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear calc(r) calc(g) calc(b))", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear calc(r) calc(g) calc(b))"), "color(srgb-linear 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear calc(r) calc(g) calc(b) / calc(alpha))", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear calc(r) calc(g) calc(b) / calc(alpha))"), "color(srgb-linear 0.7 0.5 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3 / 0.8) srgb-linear calc(r + 0.01) calc(g + 0.01) calc(b + 0.01) / calc(alpha + 0.01))", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 0.8) srgb-linear calc(r + 0.01) calc(g + 0.01) calc(b + 0.01) / calc(alpha + 0.01))"), "color(srgb-linear 0.71 0.51 0.31 / 0.81)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear calc(r * 100%) calc(g * 100%) calc(b * 100%) / calc(alpha * 100%))", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear calc(r * 100%) calc(g * 100%) calc(b * 100%) / calc(alpha * 100%))"), "color(srgb-linear 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g b / calc(alpha + 0.5)) srgb-linear r g b / calc(alpha - 0.5))", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g b / calc(alpha + 0.5)) srgb-linear r g b / calc(alpha - 0.5))"), "color(srgb-linear 0.7 0.5 0.3 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g b / calc(alpha - 1.5)) srgb-linear r g b / calc(alpha + 0.5))", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g b / calc(alpha - 1.5)) srgb-linear r g b / calc(alpha + 0.5))"), "color(srgb-linear 0.7 0.5 0.3 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear none none none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear none none none)"), "color(srgb-linear none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear none none none / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear none none none / none)"), "color(srgb-linear none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g none)"), "color(srgb-linear 0.7 0.5 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g none / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g none / alpha)"), "color(srgb-linear 0.7 0.5 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g b / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g b / none)"), "color(srgb-linear 0.7 0.5 0.3 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r g none / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r g none / alpha)"), "color(srgb-linear 0.7 0.5 none / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r g b / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r g b / none)"), "color(srgb-linear 0.7 0.5 0.3 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear none none none) srgb-linear r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear none none none) srgb-linear r g b)"), "color(srgb-linear none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear none none none / none) srgb-linear r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear none none none / none) srgb-linear r g b)"), "color(srgb-linear none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear none none none / none) srgb-linear r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear none none none / none) srgb-linear r g b / alpha)"), "color(srgb-linear none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 none 0.3) srgb-linear r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 none 0.3) srgb-linear r g b)"), "color(srgb-linear 0.7 none 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.7 0.5 0.3 / none) srgb-linear r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / none) srgb-linear r g b / alpha)"), "color(srgb-linear 0.7 0.5 0.3 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color-mix(in xyz, color(srgb-linear 0.7 0.5 0.3), color(srgb-linear 0.7 0.5 0.3)) srgb-linear r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color-mix(in xyz, color(srgb-linear 0.7 0.5 0.3), color(srgb-linear 0.7 0.5 0.3)) srgb-linear r g b / alpha)"), "color(srgb-linear 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g b)"), "color(a98-rgb 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g b / alpha)"), "color(a98-rgb 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r g b)"), "color(a98-rgb 0.7 0.5 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r g b / alpha)"), "color(a98-rgb 0.7 0.5 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g b) a98-rgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g b) a98-rgb r g b)"), "color(a98-rgb 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 0 0 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 0 0 0)"), "color(a98-rgb 0 0 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 0 0 0 / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 0 0 0 / 0)"), "color(a98-rgb 0 0 0 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 0 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 0 g b / alpha)"), "color(a98-rgb 0 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r 0 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r 0 b / alpha)"), "color(a98-rgb 0.7 0 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g 0 / alpha)"), "color(a98-rgb 0.7 0.5 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g b / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g b / 0)"), "color(a98-rgb 0.7 0.5 0.3 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb 0 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb 0 g b / alpha)"), "color(a98-rgb 0 0.5 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r 0 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r 0 b / alpha)"), "color(a98-rgb 0.7 0 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r g 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r g 0 / alpha)"), "color(a98-rgb 0.7 0.5 0 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r g b / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r g b / 0)"), "color(a98-rgb 0.7 0.5 0.3 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 0.2 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 0.2 g b / alpha)"), "color(a98-rgb 0.2 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 20% g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 20% g b / alpha)"), "color(a98-rgb 0.2 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r 0.2 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r 0.2 b / alpha)"), "color(a98-rgb 0.7 0.2 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r 20% b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r 20% b / alpha)"), "color(a98-rgb 0.7 0.2 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g 0.2 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g 0.2 / alpha)"), "color(a98-rgb 0.7 0.5 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g 20% / alpha)"), "color(a98-rgb 0.7 0.5 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g b / 0.2)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g b / 0.2)"), "color(a98-rgb 0.7 0.5 0.3 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g b / 20%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g b / 20%)"), "color(a98-rgb 0.7 0.5 0.3 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb 0.2 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb 0.2 g b / alpha)"), "color(a98-rgb 0.2 0.5 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb 20% g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb 20% g b / alpha)"), "color(a98-rgb 0.2 0.5 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r 0.2 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r 0.2 b / alpha)"), "color(a98-rgb 0.7 0.2 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r 20% b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r 20% b / alpha)"), "color(a98-rgb 0.7 0.2 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r g 0.2 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r g 0.2 / alpha)"), "color(a98-rgb 0.7 0.5 0.2 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r g 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r g 20% / alpha)"), "color(a98-rgb 0.7 0.5 0.2 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r g b / 0.2)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r g b / 0.2)"), "color(a98-rgb 0.7 0.5 0.3 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r g b / 20%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r g b / 20%)"), "color(a98-rgb 0.7 0.5 0.3 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 2 3 4)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 2 3 4)"), "color(a98-rgb 2 3 4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 2 3 4 / 5)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 2 3 4 / 5)"), "color(a98-rgb 2 3 4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb -2 -3 -4)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb -2 -3 -4)"), "color(a98-rgb -2 -3 -4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb -2 -3 -4 / -5)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb -2 -3 -4 / -5)"), "color(a98-rgb -2 -3 -4 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 200% 300% 400%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 200% 300% 400%)"), "color(a98-rgb 2 3 4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 200% 300% 400% / 500%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 200% 300% 400% / 500%)"), "color(a98-rgb 2 3 4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb -200% -300% -400%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb -200% -300% -400%)"), "color(a98-rgb -2 -3 -4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb -200% -300% -400% / -500%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb -200% -300% -400% / -500%)"), "color(a98-rgb -2 -3 -4 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb g b r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb g b r)"), "color(a98-rgb 0.5 0.3 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb b alpha r / g)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb b alpha r / g)"), "color(a98-rgb 0.3 1 0.7 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r r r / r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r r r / r)"), "color(a98-rgb 0.7 0.7 0.7 / 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb alpha alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb alpha alpha alpha / alpha)"), "color(a98-rgb 1 1 1)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb g b r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb g b r)"), "color(a98-rgb 0.5 0.3 0.7 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb b alpha r / g)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb b alpha r / g)"), "color(a98-rgb 0.3 0.4 0.7 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r r r / r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r r r / r)"), "color(a98-rgb 0.7 0.7 0.7 / 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb alpha alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb alpha alpha alpha / alpha)"), "color(a98-rgb 0.4 0.4 0.4 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 1.7 1.5 1.3) a98-rgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 1.7 1.5 1.3) a98-rgb r g b)"), "color(a98-rgb 1.7 1.5 1.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 1.7 1.5 1.3) a98-rgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 1.7 1.5 1.3) a98-rgb r g b / alpha)"), "color(a98-rgb 1.7 1.5 1.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 1.7 1.5 1.3 / 140%) a98-rgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 1.7 1.5 1.3 / 140%) a98-rgb r g b)"), "color(a98-rgb 1.7 1.5 1.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 1.7 1.5 1.3 / 140%) a98-rgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 1.7 1.5 1.3 / 140%) a98-rgb r g b / alpha)"), "color(a98-rgb 1.7 1.5 1.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb -0.7 -0.5 -0.3) a98-rgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb -0.7 -0.5 -0.3) a98-rgb r g b)"), "color(a98-rgb -0.7 -0.5 -0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb -0.7 -0.5 -0.3) a98-rgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb -0.7 -0.5 -0.3) a98-rgb r g b / alpha)"), "color(a98-rgb -0.7 -0.5 -0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb -0.7 -0.5 -0.3 / -40%) a98-rgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb -0.7 -0.5 -0.3 / -40%) a98-rgb r g b)"), "color(a98-rgb -0.7 -0.5 -0.3 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb -0.7 -0.5 -0.3 / -40%) a98-rgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb -0.7 -0.5 -0.3 / -40%) a98-rgb r g b / alpha)"), "color(a98-rgb -0.7 -0.5 -0.3 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb calc(r) calc(g) calc(b))", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb calc(r) calc(g) calc(b))"), "color(a98-rgb 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb calc(r) calc(g) calc(b) / calc(alpha))", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb calc(r) calc(g) calc(b) / calc(alpha))"), "color(a98-rgb 0.7 0.5 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3 / 0.8) a98-rgb calc(r + 0.01) calc(g + 0.01) calc(b + 0.01) / calc(alpha + 0.01))", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 0.8) a98-rgb calc(r + 0.01) calc(g + 0.01) calc(b + 0.01) / calc(alpha + 0.01))"), "color(a98-rgb 0.71 0.51 0.31 / 0.81)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb calc(r * 100%) calc(g * 100%) calc(b * 100%) / calc(alpha * 100%))", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb calc(r * 100%) calc(g * 100%) calc(b * 100%) / calc(alpha * 100%))"), "color(a98-rgb 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g b / calc(alpha + 0.5)) a98-rgb r g b / calc(alpha - 0.5))", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g b / calc(alpha + 0.5)) a98-rgb r g b / calc(alpha - 0.5))"), "color(a98-rgb 0.7 0.5 0.3 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g b / calc(alpha - 1.5)) a98-rgb r g b / calc(alpha + 0.5))", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g b / calc(alpha - 1.5)) a98-rgb r g b / calc(alpha + 0.5))"), "color(a98-rgb 0.7 0.5 0.3 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb none none none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb none none none)"), "color(a98-rgb none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb none none none / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb none none none / none)"), "color(a98-rgb none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g none)"), "color(a98-rgb 0.7 0.5 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g none / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g none / alpha)"), "color(a98-rgb 0.7 0.5 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g b / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g b / none)"), "color(a98-rgb 0.7 0.5 0.3 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r g none / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r g none / alpha)"), "color(a98-rgb 0.7 0.5 none / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r g b / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r g b / none)"), "color(a98-rgb 0.7 0.5 0.3 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb none none none) a98-rgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb none none none) a98-rgb r g b)"), "color(a98-rgb none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb none none none / none) a98-rgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb none none none / none) a98-rgb r g b)"), "color(a98-rgb none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb none none none / none) a98-rgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb none none none / none) a98-rgb r g b / alpha)"), "color(a98-rgb none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 none 0.3) a98-rgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 none 0.3) a98-rgb r g b)"), "color(a98-rgb 0.7 none 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.7 0.5 0.3 / none) a98-rgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / none) a98-rgb r g b / alpha)"), "color(a98-rgb 0.7 0.5 0.3 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color-mix(in xyz, color(a98-rgb 0.7 0.5 0.3), color(a98-rgb 0.7 0.5 0.3)) a98-rgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color-mix(in xyz, color(a98-rgb 0.7 0.5 0.3), color(a98-rgb 0.7 0.5 0.3)) a98-rgb r g b / alpha)"), "color(a98-rgb 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 r g b)"), "color(rec2020 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 r g b / alpha)"), "color(rec2020 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r g b)"), "color(rec2020 0.7 0.5 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r g b / alpha)"), "color(rec2020 0.7 0.5 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(rec2020 0.7 0.5 0.3) rec2020 r g b) rec2020 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(rec2020 0.7 0.5 0.3) rec2020 r g b) rec2020 r g b)"), "color(rec2020 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 0 0 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 0 0 0)"), "color(rec2020 0 0 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 0 0 0 / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 0 0 0 / 0)"), "color(rec2020 0 0 0 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 0 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 0 g b / alpha)"), "color(rec2020 0 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 r 0 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 r 0 b / alpha)"), "color(rec2020 0.7 0 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 r g 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 r g 0 / alpha)"), "color(rec2020 0.7 0.5 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 r g b / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 r g b / 0)"), "color(rec2020 0.7 0.5 0.3 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 0 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 0 g b / alpha)"), "color(rec2020 0 0.5 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r 0 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r 0 b / alpha)"), "color(rec2020 0.7 0 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r g 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r g 0 / alpha)"), "color(rec2020 0.7 0.5 0 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r g b / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r g b / 0)"), "color(rec2020 0.7 0.5 0.3 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 0.2 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 0.2 g b / alpha)"), "color(rec2020 0.2 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 20% g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 20% g b / alpha)"), "color(rec2020 0.2 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 r 0.2 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 r 0.2 b / alpha)"), "color(rec2020 0.7 0.2 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 r 20% b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 r 20% b / alpha)"), "color(rec2020 0.7 0.2 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 r g 0.2 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 r g 0.2 / alpha)"), "color(rec2020 0.7 0.5 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 r g 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 r g 20% / alpha)"), "color(rec2020 0.7 0.5 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 r g b / 0.2)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 r g b / 0.2)"), "color(rec2020 0.7 0.5 0.3 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 r g b / 20%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 r g b / 20%)"), "color(rec2020 0.7 0.5 0.3 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 0.2 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 0.2 g b / alpha)"), "color(rec2020 0.2 0.5 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 20% g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 20% g b / alpha)"), "color(rec2020 0.2 0.5 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r 0.2 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r 0.2 b / alpha)"), "color(rec2020 0.7 0.2 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r 20% b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r 20% b / alpha)"), "color(rec2020 0.7 0.2 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r g 0.2 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r g 0.2 / alpha)"), "color(rec2020 0.7 0.5 0.2 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r g 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r g 20% / alpha)"), "color(rec2020 0.7 0.5 0.2 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r g b / 0.2)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r g b / 0.2)"), "color(rec2020 0.7 0.5 0.3 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r g b / 20%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r g b / 20%)"), "color(rec2020 0.7 0.5 0.3 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 2 3 4)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 2 3 4)"), "color(rec2020 2 3 4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 2 3 4 / 5)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 2 3 4 / 5)"), "color(rec2020 2 3 4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 -2 -3 -4)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 -2 -3 -4)"), "color(rec2020 -2 -3 -4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 -2 -3 -4 / -5)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 -2 -3 -4 / -5)"), "color(rec2020 -2 -3 -4 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 200% 300% 400%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 200% 300% 400%)"), "color(rec2020 2 3 4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 200% 300% 400% / 500%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 200% 300% 400% / 500%)"), "color(rec2020 2 3 4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 -200% -300% -400%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 -200% -300% -400%)"), "color(rec2020 -2 -3 -4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 -200% -300% -400% / -500%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 -200% -300% -400% / -500%)"), "color(rec2020 -2 -3 -4 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 g b r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 g b r)"), "color(rec2020 0.5 0.3 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 b alpha r / g)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 b alpha r / g)"), "color(rec2020 0.3 1 0.7 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 r r r / r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 r r r / r)"), "color(rec2020 0.7 0.7 0.7 / 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 alpha alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 alpha alpha alpha / alpha)"), "color(rec2020 1 1 1)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 g b r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 g b r)"), "color(rec2020 0.5 0.3 0.7 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 b alpha r / g)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 b alpha r / g)"), "color(rec2020 0.3 0.4 0.7 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r r r / r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r r r / r)"), "color(rec2020 0.7 0.7 0.7 / 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 alpha alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 alpha alpha alpha / alpha)"), "color(rec2020 0.4 0.4 0.4 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 1.7 1.5 1.3) rec2020 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 1.7 1.5 1.3) rec2020 r g b)"), "color(rec2020 1.7 1.5 1.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 1.7 1.5 1.3) rec2020 r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 1.7 1.5 1.3) rec2020 r g b / alpha)"), "color(rec2020 1.7 1.5 1.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 1.7 1.5 1.3 / 140%) rec2020 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 1.7 1.5 1.3 / 140%) rec2020 r g b)"), "color(rec2020 1.7 1.5 1.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 1.7 1.5 1.3 / 140%) rec2020 r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 1.7 1.5 1.3 / 140%) rec2020 r g b / alpha)"), "color(rec2020 1.7 1.5 1.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 -0.7 -0.5 -0.3) rec2020 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 -0.7 -0.5 -0.3) rec2020 r g b)"), "color(rec2020 -0.7 -0.5 -0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 -0.7 -0.5 -0.3) rec2020 r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 -0.7 -0.5 -0.3) rec2020 r g b / alpha)"), "color(rec2020 -0.7 -0.5 -0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 -0.7 -0.5 -0.3 / -40%) rec2020 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 -0.7 -0.5 -0.3 / -40%) rec2020 r g b)"), "color(rec2020 -0.7 -0.5 -0.3 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 -0.7 -0.5 -0.3 / -40%) rec2020 r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 -0.7 -0.5 -0.3 / -40%) rec2020 r g b / alpha)"), "color(rec2020 -0.7 -0.5 -0.3 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 calc(r) calc(g) calc(b))", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 calc(r) calc(g) calc(b))"), "color(rec2020 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 calc(r) calc(g) calc(b) / calc(alpha))", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 calc(r) calc(g) calc(b) / calc(alpha))"), "color(rec2020 0.7 0.5 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3 / 0.8) rec2020 calc(r + 0.01) calc(g + 0.01) calc(b + 0.01) / calc(alpha + 0.01))", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 0.8) rec2020 calc(r + 0.01) calc(g + 0.01) calc(b + 0.01) / calc(alpha + 0.01))"), "color(rec2020 0.71 0.51 0.31 / 0.81)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 calc(r * 100%) calc(g * 100%) calc(b * 100%) / calc(alpha * 100%))", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 calc(r * 100%) calc(g * 100%) calc(b * 100%) / calc(alpha * 100%))"), "color(rec2020 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(rec2020 0.7 0.5 0.3) rec2020 r g b / calc(alpha + 0.5)) rec2020 r g b / calc(alpha - 0.5))", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(rec2020 0.7 0.5 0.3) rec2020 r g b / calc(alpha + 0.5)) rec2020 r g b / calc(alpha - 0.5))"), "color(rec2020 0.7 0.5 0.3 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(rec2020 0.7 0.5 0.3) rec2020 r g b / calc(alpha - 1.5)) rec2020 r g b / calc(alpha + 0.5))", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(rec2020 0.7 0.5 0.3) rec2020 r g b / calc(alpha - 1.5)) rec2020 r g b / calc(alpha + 0.5))"), "color(rec2020 0.7 0.5 0.3 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 none none none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 none none none)"), "color(rec2020 none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 none none none / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 none none none / none)"), "color(rec2020 none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 r g none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 r g none)"), "color(rec2020 0.7 0.5 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 r g none / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 r g none / alpha)"), "color(rec2020 0.7 0.5 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 r g b / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 r g b / none)"), "color(rec2020 0.7 0.5 0.3 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r g none / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r g none / alpha)"), "color(rec2020 0.7 0.5 none / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r g b / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r g b / none)"), "color(rec2020 0.7 0.5 0.3 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 none none none) rec2020 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 none none none) rec2020 r g b)"), "color(rec2020 none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 none none none / none) rec2020 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 none none none / none) rec2020 r g b)"), "color(rec2020 none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 none none none / none) rec2020 r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 none none none / none) rec2020 r g b / alpha)"), "color(rec2020 none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 none 0.3) rec2020 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 none 0.3) rec2020 r g b)"), "color(rec2020 0.7 none 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.7 0.5 0.3 / none) rec2020 r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / none) rec2020 r g b / alpha)"), "color(rec2020 0.7 0.5 0.3 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color-mix(in xyz, color(rec2020 0.7 0.5 0.3), color(rec2020 0.7 0.5 0.3)) rec2020 r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color-mix(in xyz, color(rec2020 0.7 0.5 0.3), color(rec2020 0.7 0.5 0.3)) rec2020 r g b / alpha)"), "color(rec2020 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g b)"), "color(prophoto-rgb 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g b / alpha)"), "color(prophoto-rgb 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r g b)"), "color(prophoto-rgb 0.7 0.5 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r g b / alpha)"), "color(prophoto-rgb 0.7 0.5 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g b) prophoto-rgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g b) prophoto-rgb r g b)"), "color(prophoto-rgb 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 0 0 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 0 0 0)"), "color(prophoto-rgb 0 0 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 0 0 0 / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 0 0 0 / 0)"), "color(prophoto-rgb 0 0 0 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 0 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 0 g b / alpha)"), "color(prophoto-rgb 0 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r 0 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r 0 b / alpha)"), "color(prophoto-rgb 0.7 0 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g 0 / alpha)"), "color(prophoto-rgb 0.7 0.5 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g b / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g b / 0)"), "color(prophoto-rgb 0.7 0.5 0.3 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb 0 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb 0 g b / alpha)"), "color(prophoto-rgb 0 0.5 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r 0 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r 0 b / alpha)"), "color(prophoto-rgb 0.7 0 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r g 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r g 0 / alpha)"), "color(prophoto-rgb 0.7 0.5 0 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r g b / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r g b / 0)"), "color(prophoto-rgb 0.7 0.5 0.3 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 0.2 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 0.2 g b / alpha)"), "color(prophoto-rgb 0.2 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 20% g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 20% g b / alpha)"), "color(prophoto-rgb 0.2 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r 0.2 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r 0.2 b / alpha)"), "color(prophoto-rgb 0.7 0.2 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r 20% b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r 20% b / alpha)"), "color(prophoto-rgb 0.7 0.2 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g 0.2 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g 0.2 / alpha)"), "color(prophoto-rgb 0.7 0.5 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g 20% / alpha)"), "color(prophoto-rgb 0.7 0.5 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g b / 0.2)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g b / 0.2)"), "color(prophoto-rgb 0.7 0.5 0.3 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g b / 20%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g b / 20%)"), "color(prophoto-rgb 0.7 0.5 0.3 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb 0.2 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb 0.2 g b / alpha)"), "color(prophoto-rgb 0.2 0.5 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb 20% g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb 20% g b / alpha)"), "color(prophoto-rgb 0.2 0.5 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r 0.2 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r 0.2 b / alpha)"), "color(prophoto-rgb 0.7 0.2 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r 20% b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r 20% b / alpha)"), "color(prophoto-rgb 0.7 0.2 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r g 0.2 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r g 0.2 / alpha)"), "color(prophoto-rgb 0.7 0.5 0.2 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r g 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r g 20% / alpha)"), "color(prophoto-rgb 0.7 0.5 0.2 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r g b / 0.2)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r g b / 0.2)"), "color(prophoto-rgb 0.7 0.5 0.3 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r g b / 20%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r g b / 20%)"), "color(prophoto-rgb 0.7 0.5 0.3 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 2 3 4)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 2 3 4)"), "color(prophoto-rgb 2 3 4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 2 3 4 / 5)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 2 3 4 / 5)"), "color(prophoto-rgb 2 3 4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb -2 -3 -4)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb -2 -3 -4)"), "color(prophoto-rgb -2 -3 -4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb -2 -3 -4 / -5)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb -2 -3 -4 / -5)"), "color(prophoto-rgb -2 -3 -4 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 200% 300% 400%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 200% 300% 400%)"), "color(prophoto-rgb 2 3 4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 200% 300% 400% / 500%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 200% 300% 400% / 500%)"), "color(prophoto-rgb 2 3 4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb -200% -300% -400%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb -200% -300% -400%)"), "color(prophoto-rgb -2 -3 -4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb -200% -300% -400% / -500%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb -200% -300% -400% / -500%)"), "color(prophoto-rgb -2 -3 -4 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb g b r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb g b r)"), "color(prophoto-rgb 0.5 0.3 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb b alpha r / g)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb b alpha r / g)"), "color(prophoto-rgb 0.3 1 0.7 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r r r / r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r r r / r)"), "color(prophoto-rgb 0.7 0.7 0.7 / 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb alpha alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb alpha alpha alpha / alpha)"), "color(prophoto-rgb 1 1 1)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb g b r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb g b r)"), "color(prophoto-rgb 0.5 0.3 0.7 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb b alpha r / g)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb b alpha r / g)"), "color(prophoto-rgb 0.3 0.4 0.7 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r r r / r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r r r / r)"), "color(prophoto-rgb 0.7 0.7 0.7 / 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb alpha alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb alpha alpha alpha / alpha)"), "color(prophoto-rgb 0.4 0.4 0.4 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 1.7 1.5 1.3) prophoto-rgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 1.7 1.5 1.3) prophoto-rgb r g b)"), "color(prophoto-rgb 1.7 1.5 1.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 1.7 1.5 1.3) prophoto-rgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 1.7 1.5 1.3) prophoto-rgb r g b / alpha)"), "color(prophoto-rgb 1.7 1.5 1.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 1.7 1.5 1.3 / 140%) prophoto-rgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 1.7 1.5 1.3 / 140%) prophoto-rgb r g b)"), "color(prophoto-rgb 1.7 1.5 1.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 1.7 1.5 1.3 / 140%) prophoto-rgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 1.7 1.5 1.3 / 140%) prophoto-rgb r g b / alpha)"), "color(prophoto-rgb 1.7 1.5 1.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb -0.7 -0.5 -0.3) prophoto-rgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb -0.7 -0.5 -0.3) prophoto-rgb r g b)"), "color(prophoto-rgb -0.7 -0.5 -0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb -0.7 -0.5 -0.3) prophoto-rgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb -0.7 -0.5 -0.3) prophoto-rgb r g b / alpha)"), "color(prophoto-rgb -0.7 -0.5 -0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb -0.7 -0.5 -0.3 / -40%) prophoto-rgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb -0.7 -0.5 -0.3 / -40%) prophoto-rgb r g b)"), "color(prophoto-rgb -0.7 -0.5 -0.3 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb -0.7 -0.5 -0.3 / -40%) prophoto-rgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb -0.7 -0.5 -0.3 / -40%) prophoto-rgb r g b / alpha)"), "color(prophoto-rgb -0.7 -0.5 -0.3 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb calc(r) calc(g) calc(b))", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb calc(r) calc(g) calc(b))"), "color(prophoto-rgb 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb calc(r) calc(g) calc(b) / calc(alpha))", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb calc(r) calc(g) calc(b) / calc(alpha))"), "color(prophoto-rgb 0.7 0.5 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 0.8) prophoto-rgb calc(r + 0.01) calc(g + 0.01) calc(b + 0.01) / calc(alpha + 0.01))", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 0.8) prophoto-rgb calc(r + 0.01) calc(g + 0.01) calc(b + 0.01) / calc(alpha + 0.01))"), "color(prophoto-rgb 0.71 0.51 0.31 / 0.81)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb calc(r * 100%) calc(g * 100%) calc(b * 100%) / calc(alpha * 100%))", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb calc(r * 100%) calc(g * 100%) calc(b * 100%) / calc(alpha * 100%))"), "color(prophoto-rgb 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g b / calc(alpha + 0.5)) prophoto-rgb r g b / calc(alpha - 0.5))", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g b / calc(alpha + 0.5)) prophoto-rgb r g b / calc(alpha - 0.5))"), "color(prophoto-rgb 0.7 0.5 0.3 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g b / calc(alpha - 1.5)) prophoto-rgb r g b / calc(alpha + 0.5))", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g b / calc(alpha - 1.5)) prophoto-rgb r g b / calc(alpha + 0.5))"), "color(prophoto-rgb 0.7 0.5 0.3 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb none none none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb none none none)"), "color(prophoto-rgb none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb none none none / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb none none none / none)"), "color(prophoto-rgb none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g none)"), "color(prophoto-rgb 0.7 0.5 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g none / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g none / alpha)"), "color(prophoto-rgb 0.7 0.5 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g b / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g b / none)"), "color(prophoto-rgb 0.7 0.5 0.3 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r g none / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r g none / alpha)"), "color(prophoto-rgb 0.7 0.5 none / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r g b / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r g b / none)"), "color(prophoto-rgb 0.7 0.5 0.3 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb none none none) prophoto-rgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb none none none) prophoto-rgb r g b)"), "color(prophoto-rgb none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb none none none / none) prophoto-rgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb none none none / none) prophoto-rgb r g b)"), "color(prophoto-rgb none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb none none none / none) prophoto-rgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb none none none / none) prophoto-rgb r g b / alpha)"), "color(prophoto-rgb none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 none 0.3) prophoto-rgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 none 0.3) prophoto-rgb r g b)"), "color(prophoto-rgb 0.7 none 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / none) prophoto-rgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / none) prophoto-rgb r g b / alpha)"), "color(prophoto-rgb 0.7 0.5 0.3 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color-mix(in xyz, color(prophoto-rgb 0.7 0.5 0.3), color(prophoto-rgb 0.7 0.5 0.3)) prophoto-rgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color-mix(in xyz, color(prophoto-rgb 0.7 0.5 0.3), color(prophoto-rgb 0.7 0.5 0.3)) prophoto-rgb r g b / alpha)"), "color(prophoto-rgb 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 r g b)"), "color(display-p3 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 r g b / alpha)"), "color(display-p3 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r g b)"), "color(display-p3 0.7 0.5 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r g b / alpha)"), "color(display-p3 0.7 0.5 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(display-p3 0.7 0.5 0.3) display-p3 r g b) display-p3 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(display-p3 0.7 0.5 0.3) display-p3 r g b) display-p3 r g b)"), "color(display-p3 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 0 0 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 0 0 0)"), "color(display-p3 0 0 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 0 0 0 / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 0 0 0 / 0)"), "color(display-p3 0 0 0 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 0 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 0 g b / alpha)"), "color(display-p3 0 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 r 0 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 r 0 b / alpha)"), "color(display-p3 0.7 0 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 r g 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 r g 0 / alpha)"), "color(display-p3 0.7 0.5 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 r g b / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 r g b / 0)"), "color(display-p3 0.7 0.5 0.3 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 0 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 0 g b / alpha)"), "color(display-p3 0 0.5 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r 0 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r 0 b / alpha)"), "color(display-p3 0.7 0 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r g 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r g 0 / alpha)"), "color(display-p3 0.7 0.5 0 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r g b / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r g b / 0)"), "color(display-p3 0.7 0.5 0.3 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 0.2 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 0.2 g b / alpha)"), "color(display-p3 0.2 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 20% g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 20% g b / alpha)"), "color(display-p3 0.2 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 r 0.2 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 r 0.2 b / alpha)"), "color(display-p3 0.7 0.2 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 r 20% b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 r 20% b / alpha)"), "color(display-p3 0.7 0.2 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 r g 0.2 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 r g 0.2 / alpha)"), "color(display-p3 0.7 0.5 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 r g 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 r g 20% / alpha)"), "color(display-p3 0.7 0.5 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 r g b / 0.2)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 r g b / 0.2)"), "color(display-p3 0.7 0.5 0.3 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 r g b / 20%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 r g b / 20%)"), "color(display-p3 0.7 0.5 0.3 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 0.2 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 0.2 g b / alpha)"), "color(display-p3 0.2 0.5 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 20% g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 20% g b / alpha)"), "color(display-p3 0.2 0.5 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r 0.2 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r 0.2 b / alpha)"), "color(display-p3 0.7 0.2 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r 20% b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r 20% b / alpha)"), "color(display-p3 0.7 0.2 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r g 0.2 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r g 0.2 / alpha)"), "color(display-p3 0.7 0.5 0.2 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r g 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r g 20% / alpha)"), "color(display-p3 0.7 0.5 0.2 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r g b / 0.2)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r g b / 0.2)"), "color(display-p3 0.7 0.5 0.3 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r g b / 20%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r g b / 20%)"), "color(display-p3 0.7 0.5 0.3 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 2 3 4)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 2 3 4)"), "color(display-p3 2 3 4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 2 3 4 / 5)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 2 3 4 / 5)"), "color(display-p3 2 3 4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 -2 -3 -4)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 -2 -3 -4)"), "color(display-p3 -2 -3 -4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 -2 -3 -4 / -5)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 -2 -3 -4 / -5)"), "color(display-p3 -2 -3 -4 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 200% 300% 400%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 200% 300% 400%)"), "color(display-p3 2 3 4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 200% 300% 400% / 500%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 200% 300% 400% / 500%)"), "color(display-p3 2 3 4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 -200% -300% -400%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 -200% -300% -400%)"), "color(display-p3 -2 -3 -4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 -200% -300% -400% / -500%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 -200% -300% -400% / -500%)"), "color(display-p3 -2 -3 -4 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 g b r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 g b r)"), "color(display-p3 0.5 0.3 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 b alpha r / g)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 b alpha r / g)"), "color(display-p3 0.3 1 0.7 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 r r r / r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 r r r / r)"), "color(display-p3 0.7 0.7 0.7 / 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 alpha alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 alpha alpha alpha / alpha)"), "color(display-p3 1 1 1)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 g b r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 g b r)"), "color(display-p3 0.5 0.3 0.7 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 b alpha r / g)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 b alpha r / g)"), "color(display-p3 0.3 0.4 0.7 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r r r / r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r r r / r)"), "color(display-p3 0.7 0.7 0.7 / 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 alpha alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 alpha alpha alpha / alpha)"), "color(display-p3 0.4 0.4 0.4 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 1.7 1.5 1.3) display-p3 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 1.7 1.5 1.3) display-p3 r g b)"), "color(display-p3 1.7 1.5 1.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 1.7 1.5 1.3) display-p3 r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 1.7 1.5 1.3) display-p3 r g b / alpha)"), "color(display-p3 1.7 1.5 1.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 1.7 1.5 1.3 / 140%) display-p3 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 1.7 1.5 1.3 / 140%) display-p3 r g b)"), "color(display-p3 1.7 1.5 1.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 1.7 1.5 1.3 / 140%) display-p3 r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 1.7 1.5 1.3 / 140%) display-p3 r g b / alpha)"), "color(display-p3 1.7 1.5 1.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 -0.7 -0.5 -0.3) display-p3 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 -0.7 -0.5 -0.3) display-p3 r g b)"), "color(display-p3 -0.7 -0.5 -0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 -0.7 -0.5 -0.3) display-p3 r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 -0.7 -0.5 -0.3) display-p3 r g b / alpha)"), "color(display-p3 -0.7 -0.5 -0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 -0.7 -0.5 -0.3 / -40%) display-p3 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 -0.7 -0.5 -0.3 / -40%) display-p3 r g b)"), "color(display-p3 -0.7 -0.5 -0.3 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 -0.7 -0.5 -0.3 / -40%) display-p3 r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 -0.7 -0.5 -0.3 / -40%) display-p3 r g b / alpha)"), "color(display-p3 -0.7 -0.5 -0.3 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 calc(r) calc(g) calc(b))", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 calc(r) calc(g) calc(b))"), "color(display-p3 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 calc(r) calc(g) calc(b) / calc(alpha))", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 calc(r) calc(g) calc(b) / calc(alpha))"), "color(display-p3 0.7 0.5 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3 / 0.8) display-p3 calc(r + 0.01) calc(g + 0.01) calc(b + 0.01) / calc(alpha + 0.01))", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 0.8) display-p3 calc(r + 0.01) calc(g + 0.01) calc(b + 0.01) / calc(alpha + 0.01))"), "color(display-p3 0.71 0.51 0.31 / 0.81)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 calc(r * 100%) calc(g * 100%) calc(b * 100%) / calc(alpha * 100%))", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 calc(r * 100%) calc(g * 100%) calc(b * 100%) / calc(alpha * 100%))"), "color(display-p3 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(display-p3 0.7 0.5 0.3) display-p3 r g b / calc(alpha + 0.5)) display-p3 r g b / calc(alpha - 0.5))", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(display-p3 0.7 0.5 0.3) display-p3 r g b / calc(alpha + 0.5)) display-p3 r g b / calc(alpha - 0.5))"), "color(display-p3 0.7 0.5 0.3 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(display-p3 0.7 0.5 0.3) display-p3 r g b / calc(alpha - 1.5)) display-p3 r g b / calc(alpha + 0.5))", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(display-p3 0.7 0.5 0.3) display-p3 r g b / calc(alpha - 1.5)) display-p3 r g b / calc(alpha + 0.5))"), "color(display-p3 0.7 0.5 0.3 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 none none none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 none none none)"), "color(display-p3 none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 none none none / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 none none none / none)"), "color(display-p3 none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 r g none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 r g none)"), "color(display-p3 0.7 0.5 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 r g none / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 r g none / alpha)"), "color(display-p3 0.7 0.5 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 r g b / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 r g b / none)"), "color(display-p3 0.7 0.5 0.3 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r g none / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r g none / alpha)"), "color(display-p3 0.7 0.5 none / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r g b / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r g b / none)"), "color(display-p3 0.7 0.5 0.3 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 none none none) display-p3 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 none none none) display-p3 r g b)"), "color(display-p3 none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 none none none / none) display-p3 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 none none none / none) display-p3 r g b)"), "color(display-p3 none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 none none none / none) display-p3 r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 none none none / none) display-p3 r g b / alpha)"), "color(display-p3 none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 none 0.3) display-p3 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 none 0.3) display-p3 r g b)"), "color(display-p3 0.7 none 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.7 0.5 0.3 / none) display-p3 r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / none) display-p3 r g b / alpha)"), "color(display-p3 0.7 0.5 0.3 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color-mix(in xyz, color(display-p3 0.7 0.5 0.3), color(display-p3 0.7 0.5 0.3)) display-p3 r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color-mix(in xyz, color(display-p3 0.7 0.5 0.3), color(display-p3 0.7 0.5 0.3)) display-p3 r g b / alpha)"), "color(display-p3 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g b)"), "color(display-p3-linear 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g b / alpha)"), "color(display-p3-linear 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r g b)"), "color(display-p3-linear 0.7 0.5 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r g b / alpha)"), "color(display-p3-linear 0.7 0.5 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g b) display-p3-linear r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g b) display-p3-linear r g b)"), "color(display-p3-linear 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 0 0 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 0 0 0)"), "color(display-p3-linear 0 0 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 0 0 0 / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 0 0 0 / 0)"), "color(display-p3-linear 0 0 0 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 0 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 0 g b / alpha)"), "color(display-p3-linear 0 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r 0 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r 0 b / alpha)"), "color(display-p3-linear 0.7 0 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g 0 / alpha)"), "color(display-p3-linear 0.7 0.5 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g b / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g b / 0)"), "color(display-p3-linear 0.7 0.5 0.3 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear 0 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear 0 g b / alpha)"), "color(display-p3-linear 0 0.5 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r 0 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r 0 b / alpha)"), "color(display-p3-linear 0.7 0 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r g 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r g 0 / alpha)"), "color(display-p3-linear 0.7 0.5 0 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r g b / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r g b / 0)"), "color(display-p3-linear 0.7 0.5 0.3 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 0.2 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 0.2 g b / alpha)"), "color(display-p3-linear 0.2 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 20% g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 20% g b / alpha)"), "color(display-p3-linear 0.2 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r 0.2 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r 0.2 b / alpha)"), "color(display-p3-linear 0.7 0.2 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r 20% b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r 20% b / alpha)"), "color(display-p3-linear 0.7 0.2 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g 0.2 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g 0.2 / alpha)"), "color(display-p3-linear 0.7 0.5 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g 20% / alpha)"), "color(display-p3-linear 0.7 0.5 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g b / 0.2)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g b / 0.2)"), "color(display-p3-linear 0.7 0.5 0.3 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g b / 20%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g b / 20%)"), "color(display-p3-linear 0.7 0.5 0.3 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear 0.2 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear 0.2 g b / alpha)"), "color(display-p3-linear 0.2 0.5 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear 20% g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear 20% g b / alpha)"), "color(display-p3-linear 0.2 0.5 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r 0.2 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r 0.2 b / alpha)"), "color(display-p3-linear 0.7 0.2 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r 20% b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r 20% b / alpha)"), "color(display-p3-linear 0.7 0.2 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r g 0.2 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r g 0.2 / alpha)"), "color(display-p3-linear 0.7 0.5 0.2 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r g 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r g 20% / alpha)"), "color(display-p3-linear 0.7 0.5 0.2 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r g b / 0.2)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r g b / 0.2)"), "color(display-p3-linear 0.7 0.5 0.3 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r g b / 20%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r g b / 20%)"), "color(display-p3-linear 0.7 0.5 0.3 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 2 3 4)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 2 3 4)"), "color(display-p3-linear 2 3 4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 2 3 4 / 5)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 2 3 4 / 5)"), "color(display-p3-linear 2 3 4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear -2 -3 -4)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear -2 -3 -4)"), "color(display-p3-linear -2 -3 -4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear -2 -3 -4 / -5)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear -2 -3 -4 / -5)"), "color(display-p3-linear -2 -3 -4 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 200% 300% 400%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 200% 300% 400%)"), "color(display-p3-linear 2 3 4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 200% 300% 400% / 500%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 200% 300% 400% / 500%)"), "color(display-p3-linear 2 3 4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear -200% -300% -400%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear -200% -300% -400%)"), "color(display-p3-linear -2 -3 -4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear -200% -300% -400% / -500%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear -200% -300% -400% / -500%)"), "color(display-p3-linear -2 -3 -4 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear g b r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear g b r)"), "color(display-p3-linear 0.5 0.3 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear b alpha r / g)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear b alpha r / g)"), "color(display-p3-linear 0.3 1 0.7 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r r r / r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r r r / r)"), "color(display-p3-linear 0.7 0.7 0.7 / 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear alpha alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear alpha alpha alpha / alpha)"), "color(display-p3-linear 1 1 1)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear g b r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear g b r)"), "color(display-p3-linear 0.5 0.3 0.7 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear b alpha r / g)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear b alpha r / g)"), "color(display-p3-linear 0.3 0.4 0.7 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r r r / r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r r r / r)"), "color(display-p3-linear 0.7 0.7 0.7 / 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear alpha alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear alpha alpha alpha / alpha)"), "color(display-p3-linear 0.4 0.4 0.4 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 1.7 1.5 1.3) display-p3-linear r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 1.7 1.5 1.3) display-p3-linear r g b)"), "color(display-p3-linear 1.7 1.5 1.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 1.7 1.5 1.3) display-p3-linear r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 1.7 1.5 1.3) display-p3-linear r g b / alpha)"), "color(display-p3-linear 1.7 1.5 1.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 1.7 1.5 1.3 / 140%) display-p3-linear r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 1.7 1.5 1.3 / 140%) display-p3-linear r g b)"), "color(display-p3-linear 1.7 1.5 1.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 1.7 1.5 1.3 / 140%) display-p3-linear r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 1.7 1.5 1.3 / 140%) display-p3-linear r g b / alpha)"), "color(display-p3-linear 1.7 1.5 1.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear -0.7 -0.5 -0.3) display-p3-linear r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear -0.7 -0.5 -0.3) display-p3-linear r g b)"), "color(display-p3-linear -0.7 -0.5 -0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear -0.7 -0.5 -0.3) display-p3-linear r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear -0.7 -0.5 -0.3) display-p3-linear r g b / alpha)"), "color(display-p3-linear -0.7 -0.5 -0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear -0.7 -0.5 -0.3 / -40%) display-p3-linear r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear -0.7 -0.5 -0.3 / -40%) display-p3-linear r g b)"), "color(display-p3-linear -0.7 -0.5 -0.3 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear -0.7 -0.5 -0.3 / -40%) display-p3-linear r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear -0.7 -0.5 -0.3 / -40%) display-p3-linear r g b / alpha)"), "color(display-p3-linear -0.7 -0.5 -0.3 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear calc(r) calc(g) calc(b))", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear calc(r) calc(g) calc(b))"), "color(display-p3-linear 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear calc(r) calc(g) calc(b) / calc(alpha))", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear calc(r) calc(g) calc(b) / calc(alpha))"), "color(display-p3-linear 0.7 0.5 0.3 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 0.8) display-p3-linear calc(r + 0.01) calc(g + 0.01) calc(b + 0.01) / calc(alpha + 0.01))", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 0.8) display-p3-linear calc(r + 0.01) calc(g + 0.01) calc(b + 0.01) / calc(alpha + 0.01))"), "color(display-p3-linear 0.71 0.51 0.31 / 0.81)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear calc(r * 100%) calc(g * 100%) calc(b * 100%) / calc(alpha * 100%))", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear calc(r * 100%) calc(g * 100%) calc(b * 100%) / calc(alpha * 100%))"), "color(display-p3-linear 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g b / calc(alpha + 0.5)) display-p3-linear r g b / calc(alpha - 0.5))", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g b / calc(alpha + 0.5)) display-p3-linear r g b / calc(alpha - 0.5))"), "color(display-p3-linear 0.7 0.5 0.3 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g b / calc(alpha - 1.5)) display-p3-linear r g b / calc(alpha + 0.5))", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g b / calc(alpha - 1.5)) display-p3-linear r g b / calc(alpha + 0.5))"), "color(display-p3-linear 0.7 0.5 0.3 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear none none none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear none none none)"), "color(display-p3-linear none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear none none none / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear none none none / none)"), "color(display-p3-linear none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g none)"), "color(display-p3-linear 0.7 0.5 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g none / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g none / alpha)"), "color(display-p3-linear 0.7 0.5 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g b / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g b / none)"), "color(display-p3-linear 0.7 0.5 0.3 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r g none / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r g none / alpha)"), "color(display-p3-linear 0.7 0.5 none / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r g b / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r g b / none)"), "color(display-p3-linear 0.7 0.5 0.3 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear none none none) display-p3-linear r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear none none none) display-p3-linear r g b)"), "color(display-p3-linear none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear none none none / none) display-p3-linear r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear none none none / none) display-p3-linear r g b)"), "color(display-p3-linear none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear none none none / none) display-p3-linear r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear none none none / none) display-p3-linear r g b / alpha)"), "color(display-p3-linear none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 none 0.3) display-p3-linear r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 none 0.3) display-p3-linear r g b)"), "color(display-p3-linear 0.7 none 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3-linear 0.7 0.5 0.3 / none) display-p3-linear r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / none) display-p3-linear r g b / alpha)"), "color(display-p3-linear 0.7 0.5 0.3 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color-mix(in xyz, color(display-p3-linear 0.7 0.5 0.3), color(display-p3-linear 0.7 0.5 0.3)) display-p3-linear r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color-mix(in xyz, color(display-p3-linear 0.7 0.5 0.3), color(display-p3-linear 0.7 0.5 0.3)) display-p3-linear r g b / alpha)"), "color(display-p3-linear 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz 7 -20.5 100) xyz x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz x y z)"), "color(xyz-d65 7 -20.5 100)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz 7 -20.5 100) xyz x y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz x y z / alpha)"), "color(xyz-d65 7 -20.5 100)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz 7 -20.5 100 / 40%) xyz x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100 / 40%) xyz x y z)"), "color(xyz-d65 7 -20.5 100 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz 7 -20.5 100 / 40%) xyz x y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100 / 40%) xyz x y z / alpha)"), "color(xyz-d65 7 -20.5 100 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(xyz 7 -20.5 100) xyz x y z) xyz x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(xyz 7 -20.5 100) xyz x y z) xyz x y z)"), "color(xyz-d65 7 -20.5 100)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz 7 -20.5 100) xyz 0 0 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz 0 0 0)"), "color(xyz-d65 0 0 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz 7 -20.5 100) xyz 0 0 0 / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz 0 0 0 / 0)"), "color(xyz-d65 0 0 0 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz 7 -20.5 100) xyz 0 y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz 0 y z / alpha)"), "color(xyz-d65 0 -20.5 100)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz 7 -20.5 100) xyz x 0 z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz x 0 z / alpha)"), "color(xyz-d65 7 0 100)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz 7 -20.5 100) xyz x y 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz x y 0 / alpha)"), "color(xyz-d65 7 -20.5 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz 7 -20.5 100) xyz x y z / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz x y z / 0)"), "color(xyz-d65 7 -20.5 100 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz 7 -20.5 100 / 40%) xyz 0 y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100 / 40%) xyz 0 y z / alpha)"), "color(xyz-d65 0 -20.5 100 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz 7 -20.5 100 / 40%) xyz x 0 z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100 / 40%) xyz x 0 z / alpha)"), "color(xyz-d65 7 0 100 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz 7 -20.5 100 / 40%) xyz x y 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100 / 40%) xyz x y 0 / alpha)"), "color(xyz-d65 7 -20.5 0 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz 7 -20.5 100 / 40%) xyz x y z / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100 / 40%) xyz x y z / 0)"), "color(xyz-d65 7 -20.5 100 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz 7 -20.5 100) xyz 0.2 y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz 0.2 y z / alpha)"), "color(xyz-d65 0.2 -20.5 100)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz 7 -20.5 100) xyz x 0.2 z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz x 0.2 z / alpha)"), "color(xyz-d65 7 0.2 100)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz 7 -20.5 100) xyz x y 0.2 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz x y 0.2 / alpha)"), "color(xyz-d65 7 -20.5 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz 7 -20.5 100) xyz x y z / 0.2)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz x y z / 0.2)"), "color(xyz-d65 7 -20.5 100 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz 7 -20.5 100) xyz x y z / 20%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz x y z / 20%)"), "color(xyz-d65 7 -20.5 100 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz 7 -20.5 100 / 40%) xyz 0.2 y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100 / 40%) xyz 0.2 y z / alpha)"), "color(xyz-d65 0.2 -20.5 100 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz 7 -20.5 100 / 40%) xyz x 0.2 z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100 / 40%) xyz x 0.2 z / alpha)"), "color(xyz-d65 7 0.2 100 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz 7 -20.5 100 / 40%) xyz x y 0.2 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100 / 40%) xyz x y 0.2 / alpha)"), "color(xyz-d65 7 -20.5 0.2 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz 7 -20.5 100 / 40%) xyz x y z / 0.2)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100 / 40%) xyz x y z / 0.2)"), "color(xyz-d65 7 -20.5 100 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz 7 -20.5 100) xyz y z x)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz y z x)"), "color(xyz-d65 -20.5 100 7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz 7 -20.5 100) xyz x x x / x)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz x x x / x)"), "color(xyz-d65 7 7 7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz 7 -20.5 100 / 40%) xyz y z x)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100 / 40%) xyz y z x)"), "color(xyz-d65 -20.5 100 7 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz 7 -20.5 100 / 40%) xyz x x x / x)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100 / 40%) xyz x x x / x)"), "color(xyz-d65 7 7 7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz 7 -20.5 100) xyz calc(x) calc(y) calc(z))", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz calc(x) calc(y) calc(z))"), "color(xyz-d65 7 -20.5 100)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz 7 -20.5 100 / 40%) xyz calc(x) calc(y) calc(z) / calc(alpha))", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100 / 40%) xyz calc(x) calc(y) calc(z) / calc(alpha))"), "color(xyz-d65 7 -20.5 100 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz 7 -20.5 100 / 0.8) xyz calc(x + 1) calc(y + 1) calc(z + 1) / calc(alpha + 0.01))", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100 / 0.8) xyz calc(x + 1) calc(y + 1) calc(z + 1) / calc(alpha + 0.01))"), "color(xyz-d65 8 -19.5 101 / 0.81)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz 7 -20.5 100) xyz calc(x * 100%) calc(y * 100%) calc(z * 100%) / calc(alpha * 100%))", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz calc(x * 100%) calc(y * 100%) calc(z * 100%) / calc(alpha * 100%))"), "color(xyz-d65 7 -20.5 100)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(xyz 7 -20.5 100) xyz x y z / calc(alpha + 0.5)) xyz x y z / calc(alpha - 0.5))", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(xyz 7 -20.5 100) xyz x y z / calc(alpha + 0.5)) xyz x y z / calc(alpha - 0.5))"), "color(xyz-d65 7 -20.5 100 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(xyz 7 -20.5 100) xyz x y z / calc(alpha - 1.5)) xyz x y z / calc(alpha + 0.5))", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(xyz 7 -20.5 100) xyz x y z / calc(alpha - 1.5)) xyz x y z / calc(alpha + 0.5))"), "color(xyz-d65 7 -20.5 100 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz 7 -20.5 100) xyz none none none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz none none none)"), "color(xyz-d65 none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz 7 -20.5 100) xyz none none none / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz none none none / none)"), "color(xyz-d65 none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz 7 -20.5 100) xyz x y none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz x y none)"), "color(xyz-d65 7 -20.5 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz 7 -20.5 100) xyz x y none / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz x y none / alpha)"), "color(xyz-d65 7 -20.5 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz 7 -20.5 100) xyz x y z / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz x y z / none)"), "color(xyz-d65 7 -20.5 100 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz 7 -20.5 100 / 40%) xyz x y none / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100 / 40%) xyz x y none / alpha)"), "color(xyz-d65 7 -20.5 none / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz 7 -20.5 100 / 40%) xyz x y z / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100 / 40%) xyz x y z / none)"), "color(xyz-d65 7 -20.5 100 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz none none none) xyz x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz none none none) xyz x y z)"), "color(xyz-d65 none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz none none none / none) xyz x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz none none none / none) xyz x y z)"), "color(xyz-d65 none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz none none none / none) xyz x y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz none none none / none) xyz x y z / alpha)"), "color(xyz-d65 none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz 7 none 100) xyz x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 none 100) xyz x y z)"), "color(xyz-d65 7 none 100)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz 7 -20.5 100 / none) xyz x y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100 / none) xyz x y z / alpha)"), "color(xyz-d65 7 -20.5 100 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color-mix(in xyz, color(xyz 0.7 0.5 0.3), color(xyz 0.7 0.5 0.3)) xyz x y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color-mix(in xyz, color(xyz 0.7 0.5 0.3), color(xyz 0.7 0.5 0.3)) xyz x y z / alpha)"), "color(xyz-d65 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y z)"), "color(xyz-d50 7 -20.5 100)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y z / alpha)"), "color(xyz-d50 7 -20.5 100)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x y z)"), "color(xyz-d50 7 -20.5 100 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x y z / alpha)"), "color(xyz-d50 7 -20.5 100 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y z) xyz-d50 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y z) xyz-d50 x y z)"), "color(xyz-d50 7 -20.5 100)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 0 0 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 0 0 0)"), "color(xyz-d50 0 0 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 0 0 0 / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 0 0 0 / 0)"), "color(xyz-d50 0 0 0 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 0 y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 0 y z / alpha)"), "color(xyz-d50 0 -20.5 100)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 x 0 z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 x 0 z / alpha)"), "color(xyz-d50 7 0 100)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y 0 / alpha)"), "color(xyz-d50 7 -20.5 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y z / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y z / 0)"), "color(xyz-d50 7 -20.5 100 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 0 y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 0 y z / alpha)"), "color(xyz-d50 0 -20.5 100 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x 0 z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x 0 z / alpha)"), "color(xyz-d50 7 0 100 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x y 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x y 0 / alpha)"), "color(xyz-d50 7 -20.5 0 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x y z / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x y z / 0)"), "color(xyz-d50 7 -20.5 100 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 0.2 y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 0.2 y z / alpha)"), "color(xyz-d50 0.2 -20.5 100)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 x 0.2 z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 x 0.2 z / alpha)"), "color(xyz-d50 7 0.2 100)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y 0.2 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y 0.2 / alpha)"), "color(xyz-d50 7 -20.5 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y z / 0.2)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y z / 0.2)"), "color(xyz-d50 7 -20.5 100 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y z / 20%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y z / 20%)"), "color(xyz-d50 7 -20.5 100 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 0.2 y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 0.2 y z / alpha)"), "color(xyz-d50 0.2 -20.5 100 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x 0.2 z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x 0.2 z / alpha)"), "color(xyz-d50 7 0.2 100 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x y 0.2 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x y 0.2 / alpha)"), "color(xyz-d50 7 -20.5 0.2 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x y z / 0.2)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x y z / 0.2)"), "color(xyz-d50 7 -20.5 100 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 y z x)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 y z x)"), "color(xyz-d50 -20.5 100 7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 x x x / x)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 x x x / x)"), "color(xyz-d50 7 7 7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 y z x)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 y z x)"), "color(xyz-d50 -20.5 100 7 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x x x / x)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x x x / x)"), "color(xyz-d50 7 7 7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 calc(x) calc(y) calc(z))", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 calc(x) calc(y) calc(z))"), "color(xyz-d50 7 -20.5 100)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 calc(x) calc(y) calc(z) / calc(alpha))", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 calc(x) calc(y) calc(z) / calc(alpha))"), "color(xyz-d50 7 -20.5 100 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 7 -20.5 100 / 0.8) xyz-d50 calc(x + 1) calc(y + 1) calc(z + 1) / calc(alpha + 0.01))", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100 / 0.8) xyz-d50 calc(x + 1) calc(y + 1) calc(z + 1) / calc(alpha + 0.01))"), "color(xyz-d50 8 -19.5 101 / 0.81)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 calc(x * 100%) calc(y * 100%) calc(z * 100%) / calc(alpha * 100%))", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 calc(x * 100%) calc(y * 100%) calc(z * 100%) / calc(alpha * 100%))"), "color(xyz-d50 7 -20.5 100)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y z / calc(alpha + 0.5)) xyz-d50 x y z / calc(alpha - 0.5))", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y z / calc(alpha + 0.5)) xyz-d50 x y z / calc(alpha - 0.5))"), "color(xyz-d50 7 -20.5 100 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y z / calc(alpha - 1.5)) xyz-d50 x y z / calc(alpha + 0.5))", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y z / calc(alpha - 1.5)) xyz-d50 x y z / calc(alpha + 0.5))"), "color(xyz-d50 7 -20.5 100 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 none none none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 none none none)"), "color(xyz-d50 none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 none none none / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 none none none / none)"), "color(xyz-d50 none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y none)"), "color(xyz-d50 7 -20.5 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y none / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y none / alpha)"), "color(xyz-d50 7 -20.5 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y z / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y z / none)"), "color(xyz-d50 7 -20.5 100 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x y none / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x y none / alpha)"), "color(xyz-d50 7 -20.5 none / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x y z / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x y z / none)"), "color(xyz-d50 7 -20.5 100 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 none none none) xyz-d50 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 none none none) xyz-d50 x y z)"), "color(xyz-d50 none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 none none none / none) xyz-d50 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 none none none / none) xyz-d50 x y z)"), "color(xyz-d50 none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 none none none / none) xyz-d50 x y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 none none none / none) xyz-d50 x y z / alpha)"), "color(xyz-d50 none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 7 none 100) xyz-d50 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 none 100) xyz-d50 x y z)"), "color(xyz-d50 7 none 100)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 7 -20.5 100 / none) xyz-d50 x y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100 / none) xyz-d50 x y z / alpha)"), "color(xyz-d50 7 -20.5 100 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color-mix(in xyz, color(xyz-d50 0.7 0.5 0.3), color(xyz-d50 0.7 0.5 0.3)) xyz-d50 x y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color-mix(in xyz, color(xyz-d50 0.7 0.5 0.3), color(xyz-d50 0.7 0.5 0.3)) xyz-d50 x y z / alpha)"), "color(xyz-d50 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z)"), "color(xyz-d65 7 -20.5 100)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z / alpha)"), "color(xyz-d65 7 -20.5 100)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x y z)"), "color(xyz-d65 7 -20.5 100 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x y z / alpha)"), "color(xyz-d65 7 -20.5 100 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z) xyz-d65 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z) xyz-d65 x y z)"), "color(xyz-d65 7 -20.5 100)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 0 0 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 0 0 0)"), "color(xyz-d65 0 0 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 0 0 0 / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 0 0 0 / 0)"), "color(xyz-d65 0 0 0 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 0 y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 0 y z / alpha)"), "color(xyz-d65 0 -20.5 100)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 x 0 z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 x 0 z / alpha)"), "color(xyz-d65 7 0 100)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y 0 / alpha)"), "color(xyz-d65 7 -20.5 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z / 0)"), "color(xyz-d65 7 -20.5 100 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 0 y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 0 y z / alpha)"), "color(xyz-d65 0 -20.5 100 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x 0 z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x 0 z / alpha)"), "color(xyz-d65 7 0 100 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x y 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x y 0 / alpha)"), "color(xyz-d65 7 -20.5 0 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x y z / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x y z / 0)"), "color(xyz-d65 7 -20.5 100 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 0.2 y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 0.2 y z / alpha)"), "color(xyz-d65 0.2 -20.5 100)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 x 0.2 z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 x 0.2 z / alpha)"), "color(xyz-d65 7 0.2 100)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y 0.2 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y 0.2 / alpha)"), "color(xyz-d65 7 -20.5 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z / 0.2)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z / 0.2)"), "color(xyz-d65 7 -20.5 100 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z / 20%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z / 20%)"), "color(xyz-d65 7 -20.5 100 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 0.2 y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 0.2 y z / alpha)"), "color(xyz-d65 0.2 -20.5 100 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x 0.2 z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x 0.2 z / alpha)"), "color(xyz-d65 7 0.2 100 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x y 0.2 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x y 0.2 / alpha)"), "color(xyz-d65 7 -20.5 0.2 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x y z / 0.2)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x y z / 0.2)"), "color(xyz-d65 7 -20.5 100 / 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 y z x)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 y z x)"), "color(xyz-d65 -20.5 100 7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 x x x / x)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 x x x / x)"), "color(xyz-d65 7 7 7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 y z x)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 y z x)"), "color(xyz-d65 -20.5 100 7 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x x x / x)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x x x / x)"), "color(xyz-d65 7 7 7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 calc(x) calc(y) calc(z))", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 calc(x) calc(y) calc(z))"), "color(xyz-d65 7 -20.5 100)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 calc(x) calc(y) calc(z) / calc(alpha))", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 calc(x) calc(y) calc(z) / calc(alpha))"), "color(xyz-d65 7 -20.5 100 / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 7 -20.5 100 / 0.8) xyz-d65 calc(x + 1) calc(y + 1) calc(z + 1) / calc(alpha + 0.01))", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100 / 0.8) xyz-d65 calc(x + 1) calc(y + 1) calc(z + 1) / calc(alpha + 0.01))"), "color(xyz-d65 8 -19.5 101 / 0.81)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 calc(x * 100%) calc(y * 100%) calc(z * 100%) / calc(alpha * 100%))", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 calc(x * 100%) calc(y * 100%) calc(z * 100%) / calc(alpha * 100%))"), "color(xyz-d65 7 -20.5 100)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z / calc(alpha + 0.5)) xyz-d65 x y z / calc(alpha - 0.5))", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z / calc(alpha + 0.5)) xyz-d65 x y z / calc(alpha - 0.5))"), "color(xyz-d65 7 -20.5 100 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z / calc(alpha - 1.5)) xyz-d65 x y z / calc(alpha + 0.5))", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z / calc(alpha - 1.5)) xyz-d65 x y z / calc(alpha + 0.5))"), "color(xyz-d65 7 -20.5 100 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 none none none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 none none none)"), "color(xyz-d65 none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 none none none / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 none none none / none)"), "color(xyz-d65 none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y none)"), "color(xyz-d65 7 -20.5 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y none / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y none / alpha)"), "color(xyz-d65 7 -20.5 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z / none)"), "color(xyz-d65 7 -20.5 100 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x y none / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x y none / alpha)"), "color(xyz-d65 7 -20.5 none / 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x y z / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x y z / none)"), "color(xyz-d65 7 -20.5 100 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 none none none) xyz-d65 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 none none none) xyz-d65 x y z)"), "color(xyz-d65 none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 none none none / none) xyz-d65 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 none none none / none) xyz-d65 x y z)"), "color(xyz-d65 none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 none none none / none) xyz-d65 x y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 none none none / none) xyz-d65 x y z / alpha)"), "color(xyz-d65 none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 7 none 100) xyz-d65 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 none 100) xyz-d65 x y z)"), "color(xyz-d65 7 none 100)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 7 -20.5 100 / none) xyz-d65 x y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100 / none) xyz-d65 x y z / alpha)"), "color(xyz-d65 7 -20.5 100 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color-mix(in xyz, color(xyz-d65 0.7 0.5 0.3), color(xyz-d65 0.7 0.5 0.3)) xyz-d65 x y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color-mix(in xyz, color(xyz-d65 0.7 0.5 0.3), color(xyz-d65 0.7 0.5 0.3)) xyz-d65 x y z / alpha)"), "color(xyz-d65 0.7 0.5 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb-linear 0.25 0.5 0.75) srgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.25 0.5 0.75) srgb r g b)"), "color(srgb 0.537099 0.735357 0.880825)", 0.001);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.25 0.5 0.75) srgb-linear r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.25 0.5 0.75) srgb-linear r g b)"), "color(srgb-linear 0.0508761 0.214041 0.522522)", 0.001);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(display-p3 0.25 0.5 0.75) srgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.25 0.5 0.75) srgb r g b)"), "color(srgb 0.124076 0.507346 0.771127)", 0.001);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.25 0.5 0.75) display-p3 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.25 0.5 0.75) display-p3 r g b)"), "color(display-p3 0.313005 0.494105 0.730151)", 0.001);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(a98-rgb 0.25 0.5 0.75) srgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.25 0.5 0.75) srgb r g b)"), "color(srgb -0.153577 0.503993 0.764016)", 0.001);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.25 0.5 0.75) a98-rgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.25 0.5 0.75) a98-rgb r g b)"), "color(a98-rgb 0.346741 0.496104 0.736143)", 0.001);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(prophoto-rgb 0.25 0.5 0.75) srgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.25 0.5 0.75) srgb r g b)"), "color(srgb -0.510562 0.61232 0.825249)", 0.001);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.25 0.5 0.75) prophoto-rgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.25 0.5 0.75) prophoto-rgb r g b)"), "color(prophoto-rgb 0.374929 0.416494 0.663803)", 0.001);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(rec2020 0.25 0.5 0.75) srgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.25 0.5 0.75) srgb r g b)"), "color(srgb -0.328686 0.491201 0.76185)", 0.001);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.25 0.5 0.75) rec2020 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.25 0.5 0.75) rec2020 r g b)"), "color(rec2020 0.420493 0.518024 0.741381)", 0.001);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d50 0.25 0.5 0.75) srgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 0.25 0.5 0.75) srgb r g b)"), "color(srgb -0.660025 0.874825 0.981099)", 0.001);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.25 0.5 0.75) xyz-d50 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.25 0.5 0.75) xyz-d50 x y z)"), "color(xyz-d50 0.179385 0.196438 0.39462)", 0.001);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(xyz-d65 0.25 0.5 0.75) srgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 0.25 0.5 0.75) srgb r g b)"), "color(srgb -0.611728 0.868673 0.856817)", 0.001);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(srgb 0.25 0.5 0.75) xyz-d65 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.25 0.5 0.75) xyz-d65 x y z)"), "color(xyz-d65 0.191824 0.201616 0.52317)", 0.001);
  });
  it.skip("[fuzzy_test_computed_color] lab(from color(srgb 0.25 0.5 0.75) l a b)", () => {
    assertFuzzyColor(assert, resolve("lab(from color(srgb 0.25 0.5 0.75) l a b)"), "lab(51.4321 -5.22826 -40.1438)", 0.02);
  });
  it.skip("[fuzzy_test_computed_color] color(from lab(67.5345 -8.6911 -41.6019) srgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from lab(67.5345 -8.6911 -41.6019) srgb r g b)"), "color(srgb 0.382862 0.672716 0.938469)", 0.001);
  });
  it.skip("[fuzzy_test_computed_color] oklab(from color(srgb 0.25 0.5 0.75) l a b)", () => {
    assertFuzzyColor(assert, resolve("oklab(from color(srgb 0.25 0.5 0.75) l a b)"), "oklab(0.58555 -0.039415 -0.111505)", 0.001);
  });
  it.skip("[fuzzy_test_computed_color] color(from oklab(72.322% -0.0465 -0.1150) srgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from oklab(72.322% -0.0465 -0.1150) srgb r g b)"), "color(srgb 0.382612 0.672697 0.938782)", 0.001);
  });
  it.skip("[fuzzy_test_computed_color] lch(from color(srgb 0.25 0.5 0.75) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from color(srgb 0.25 0.5 0.75) l c h)"), "lch(51.4321 40.4828 262.58)", 0.02);
  });
  it.skip("[fuzzy_test_computed_color] color(from lch(67.5345% 42.5 258.2) srgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from lch(67.5345% 42.5 258.2) srgb r g b)"), "color(srgb 0.382863 0.672716 0.938469)", 0.001);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from color(srgb 0.25 0.5 0.75) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from color(srgb 0.25 0.5 0.75) l c h)"), "oklch(0.58555 0.118266 250.532)", 0.02);
  });
  it.skip("[fuzzy_test_computed_color] color(from oklch(72.322% 0.12403 247.996) srgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from oklch(72.322% 0.12403 247.996) srgb r g b)"), "color(srgb 0.382741 0.672675 0.938768)", 0.001);
  });
  it.skip("[fuzzy_test_computed_color] color(from rgb(from color(xyz-d50 0.99 0.88 0.77) r g b) xyz-d50 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from rgb(from color(xyz-d50 0.99 0.88 0.77) r g b) xyz-d50 x y z)"), "color(xyz-d50 0.99 0.88 0.77)", 0.0001);
  });
  it.skip("[fuzzy_test_computed_color] color(from hsl(from color(xyz-d50 0.99 0.88 0.77) h s l) xyz-d50 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from hsl(from color(xyz-d50 0.99 0.88 0.77) h s l) xyz-d50 x y z)"), "color(xyz-d50 0.99 0.88 0.77)", 0.0001);
  });
  it.skip("[fuzzy_test_computed_color] color(from lab(from color(xyz-d50 0.99 0.88 0.77) l a b) xyz-d50 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from lab(from color(xyz-d50 0.99 0.88 0.77) l a b) xyz-d50 x y z)"), "color(xyz-d50 0.99 0.88 0.77)", 0.0001);
  });
  it.skip("[fuzzy_test_computed_color] color(from lch(from color(xyz-d50 0.99 0.88 0.77) l c h) xyz-d50 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from lch(from color(xyz-d50 0.99 0.88 0.77) l c h) xyz-d50 x y z)"), "color(xyz-d50 0.99 0.88 0.77)", 0.0001);
  });
  it.skip("[fuzzy_test_computed_color] color(from oklab(from color(xyz-d50 0.99 0.88 0.77) l a b) xyz-d50 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from oklab(from color(xyz-d50 0.99 0.88 0.77) l a b) xyz-d50 x y z)"), "color(xyz-d50 0.99 0.88 0.77)", 0.0001);
  });
  it.skip("[fuzzy_test_computed_color] color(from oklch(from color(xyz-d50 0.99 0.88 0.77) l c h) xyz-d50 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from oklch(from color(xyz-d50 0.99 0.88 0.77) l c h) xyz-d50 x y z)"), "color(xyz-d50 0.99 0.88 0.77)", 0.0001);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(xyz-d50 0.99 0.88 0.77) srgb r g b) xyz-d50 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(xyz-d50 0.99 0.88 0.77) srgb r g b) xyz-d50 x y z)"), "color(xyz-d50 0.99 0.88 0.77)", 0.0001);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(xyz-d50 0.99 0.88 0.77) srgb-linear r g b) xyz-d50 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(xyz-d50 0.99 0.88 0.77) srgb-linear r g b) xyz-d50 x y z)"), "color(xyz-d50 0.99 0.88 0.77)", 0.0001);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(xyz-d50 0.99 0.88 0.77) display-p3 r g b) xyz-d50 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(xyz-d50 0.99 0.88 0.77) display-p3 r g b) xyz-d50 x y z)"), "color(xyz-d50 0.99 0.88 0.77)", 0.0001);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(xyz-d50 0.99 0.88 0.77) a98-rgb r g b) xyz-d50 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(xyz-d50 0.99 0.88 0.77) a98-rgb r g b) xyz-d50 x y z)"), "color(xyz-d50 0.99 0.88 0.77)", 0.0001);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(xyz-d50 0.99 0.88 0.77) prophoto-rgb r g b) xyz-d50 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(xyz-d50 0.99 0.88 0.77) prophoto-rgb r g b) xyz-d50 x y z)"), "color(xyz-d50 0.99 0.88 0.77)", 0.0001);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(xyz-d50 0.99 0.88 0.77) rec2020 r g b) xyz-d50 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(xyz-d50 0.99 0.88 0.77) rec2020 r g b) xyz-d50 x y z)"), "color(xyz-d50 0.99 0.88 0.77)", 0.0001);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(xyz-d50 0.99 0.88 0.77) xyz x y z) xyz-d50 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(xyz-d50 0.99 0.88 0.77) xyz x y z) xyz-d50 x y z)"), "color(xyz-d50 0.99 0.88 0.77)", 0.0001);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(xyz-d50 0.99 0.88 0.77) xyz-d50 x y z) xyz-d50 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(xyz-d50 0.99 0.88 0.77) xyz-d50 x y z) xyz-d50 x y z)"), "color(xyz-d50 0.99 0.88 0.77)", 0.0001);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(xyz-d50 0.99 0.88 0.77) xyz-d65 x y z) xyz-d50 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(xyz-d50 0.99 0.88 0.77) xyz-d65 x y z) xyz-d50 x y z)"), "color(xyz-d50 0.99 0.88 0.77)", 0.0001);
  });
  it.skip("[fuzzy_test_computed_color] color(from rgb(from color(xyz-d65 0.99 0.88 0.77) r g b) xyz-d65 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from rgb(from color(xyz-d65 0.99 0.88 0.77) r g b) xyz-d65 x y z)"), "color(xyz-d65 0.99 0.88 0.77)", 0.0001);
  });
  it.skip("[fuzzy_test_computed_color] color(from hsl(from color(xyz-d65 0.99 0.88 0.77) h s l) xyz-d65 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from hsl(from color(xyz-d65 0.99 0.88 0.77) h s l) xyz-d65 x y z)"), "color(xyz-d65 0.99 0.88 0.77)", 0.0001);
  });
  it.skip("[fuzzy_test_computed_color] color(from lab(from color(xyz-d65 0.99 0.88 0.77) l a b) xyz-d65 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from lab(from color(xyz-d65 0.99 0.88 0.77) l a b) xyz-d65 x y z)"), "color(xyz-d65 0.99 0.88 0.77)", 0.0001);
  });
  it.skip("[fuzzy_test_computed_color] color(from lch(from color(xyz-d65 0.99 0.88 0.77) l c h) xyz-d65 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from lch(from color(xyz-d65 0.99 0.88 0.77) l c h) xyz-d65 x y z)"), "color(xyz-d65 0.99 0.88 0.77)", 0.0001);
  });
  it.skip("[fuzzy_test_computed_color] color(from oklab(from color(xyz-d65 0.99 0.88 0.77) l a b) xyz-d65 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from oklab(from color(xyz-d65 0.99 0.88 0.77) l a b) xyz-d65 x y z)"), "color(xyz-d65 0.99 0.88 0.77)", 0.0001);
  });
  it.skip("[fuzzy_test_computed_color] color(from oklch(from color(xyz-d65 0.99 0.88 0.77) l c h) xyz-d65 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from oklch(from color(xyz-d65 0.99 0.88 0.77) l c h) xyz-d65 x y z)"), "color(xyz-d65 0.99 0.88 0.77)", 0.0001);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(xyz-d65 0.99 0.88 0.77) srgb r g b) xyz-d65 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(xyz-d65 0.99 0.88 0.77) srgb r g b) xyz-d65 x y z)"), "color(xyz-d65 0.99 0.88 0.77)", 0.0001);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(xyz-d65 0.99 0.88 0.77) srgb-linear r g b) xyz-d65 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(xyz-d65 0.99 0.88 0.77) srgb-linear r g b) xyz-d65 x y z)"), "color(xyz-d65 0.99 0.88 0.77)", 0.0001);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(xyz-d65 0.99 0.88 0.77) display-p3 r g b) xyz-d65 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(xyz-d65 0.99 0.88 0.77) display-p3 r g b) xyz-d65 x y z)"), "color(xyz-d65 0.99 0.88 0.77)", 0.0001);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(xyz-d65 0.99 0.88 0.77) a98-rgb r g b) xyz-d65 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(xyz-d65 0.99 0.88 0.77) a98-rgb r g b) xyz-d65 x y z)"), "color(xyz-d65 0.99 0.88 0.77)", 0.0001);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(xyz-d65 0.99 0.88 0.77) prophoto-rgb r g b) xyz-d65 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(xyz-d65 0.99 0.88 0.77) prophoto-rgb r g b) xyz-d65 x y z)"), "color(xyz-d65 0.99 0.88 0.77)", 0.0001);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(xyz-d65 0.99 0.88 0.77) rec2020 r g b) xyz-d65 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(xyz-d65 0.99 0.88 0.77) rec2020 r g b) xyz-d65 x y z)"), "color(xyz-d65 0.99 0.88 0.77)", 0.0001);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(xyz-d65 0.99 0.88 0.77) xyz x y z) xyz-d65 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(xyz-d65 0.99 0.88 0.77) xyz x y z) xyz-d65 x y z)"), "color(xyz-d65 0.99 0.88 0.77)", 0.0001);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(xyz-d65 0.99 0.88 0.77) xyz-d50 x y z) xyz-d65 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(xyz-d65 0.99 0.88 0.77) xyz-d50 x y z) xyz-d65 x y z)"), "color(xyz-d65 0.99 0.88 0.77)", 0.0001);
  });
  it.skip("[fuzzy_test_computed_color] color(from color(from color(xyz-d65 0.99 0.88 0.77) xyz-d65 x y z) xyz-d65 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(xyz-d65 0.99 0.88 0.77) xyz-d65 x y z) xyz-d65 x y z)"), "color(xyz-d65 0.99 0.88 0.77)", 0.0001);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from var(--bg-color) r g b / 80%)", () => {
    assertFuzzyColor(assert, resolve("rgb(from var(--bg-color) r g b / 80%)"), "color(srgb 0 0 1 / 0.8)", 0.02);
  });
  it.skip("[fuzzy_test_computed_color] lch(from var(--color) calc(l / 2) c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from var(--color) calc(l / 2) c h)"), "lch(23.14 67.99 134.39)", 0.02);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from var(--color) calc(r * .3 + g * .59 + b * .11) calc(r * .3 + g * .59 + b * .11) calc(r * .3 + g * .59 + b * .11))", () => {
    assertFuzzyColor(assert, resolve("rgb(from var(--color) calc(r * .3 + g * .59 + b * .11) calc(r * .3 + g * .59 + b * .11) calc(r * .3 + g * .59 + b * .11))"), "color(srgb 0.3 0.3 0.3)", 0.02);
  });
  it.skip("[fuzzy_test_computed_color] lch(from var(--color) l 0 h)", () => {
    assertFuzzyColor(assert, resolve("lch(from var(--color) l 0 h)"), "lch(46.28 0 134.39)", 0.02);
  });
  it.skip("[fuzzy_test_computed_color] rgb(from indianred 255 g b)", () => {
    assertFuzzyColor(assert, resolve("rgb(from indianred 255 g b)"), "color(srgb 1 0.36 0.36)", 0.02);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from var(--accent) calc(h + 180) s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from var(--accent) calc(h + 180) s l)"), "color(srgb 0.7 0.13 0.16)", 0.02);
  });
  it.skip("[fuzzy_test_computed_color] lab(from var(--mycolor) l a b / 100%)", () => {
    assertFuzzyColor(assert, resolve("lab(from var(--mycolor) l a b / 100%)"), "lab(62.75 52.46 -34.12)", 0.02);
  });
  it.skip("[fuzzy_test_computed_color] lab(from var(--mycolor) l a b / calc(alpha * 0.8))", () => {
    assertFuzzyColor(assert, resolve("lab(from var(--mycolor) l a b / calc(alpha * 0.8))"), "lab(62.75 52.46 -34.12 / 0.8)", 0.02);
  });
  it.skip("[fuzzy_test_computed_color] lab(from var(--mycolor) l 0 0)", () => {
    assertFuzzyColor(assert, resolve("lab(from var(--mycolor) l 0 0)"), "lab(62.75 0 0)", 0.02);
  });
  it.skip("[fuzzy_test_computed_color] lch(from peru calc(l * 0.8) c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from peru calc(l * 0.8) c h)"), "lch(49.8 54 63.68)", 0.02);
  });
  it.skip("[fuzzy_test_computed_color] LCH(from var(--accent) l c calc(h + 180))", () => {
    assertFuzzyColor(assert, resolve("LCH(from var(--accent) l c calc(h + 180))"), "lch(65.49 39.45 10.11)", 0.02);
  });
  it.skip("[fuzzy_test_computed_color] lch(from var(--mycolor) l 0 h)", () => {
    assertFuzzyColor(assert, resolve("lch(from var(--mycolor) l 0 h)"), "lch(62.75 0 326.96)", 0.02);
  });
  it.skip("[fuzzy_test_computed_color] var(--mygray)", () => {
    assertFuzzyColor(assert, resolve("var(--mygray)"), "lch(62.75 0 326.96)", 0.02);
  });
  it.skip("[fuzzy_test_computed_color] lch(from var(--mygray) l 30 h)", () => {
    assertFuzzyColor(assert, resolve("lch(from var(--mygray) l 30 h)"), "lch(62.75 30 326.96)", 0.02);
  });
  it.skip("[fuzzy_test_computed_color] LCH(from var(--accent) l c calc(h + 180 * sibling-index()))", () => {
    assertFuzzyColor(assert, resolve("LCH(from var(--accent) l c calc(h + 180 * sibling-index()))"), "lch(65.49 39.45 10.11)", 0.02);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hsl(200 50 50) h s calc(l + sin(3) * 100))", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(200 50 50) h s calc(l + sin(3) * 100))"), "color(srgb 0.46168 0.700933 0.82056)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hsl(200 50 50) h s calc(sin(pi / 4) * 100))", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(200 50 50) h s calc(sin(pi / 4) * 100))"), "color(srgb 0.56066 0.755922 0.853553)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hsl(200 50 50) h s calc((sin(50) + 2) * 20))", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(200 50 50) h s calc((sin(50) + 2) * 20))"), "color(srgb 0.173763 0.405446 0.521288)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hsl(200 50 50) h s calc((sin(l) + 2) * 20))", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(200 50 50) h s calc((sin(l) + 2) * 20))"), "color(srgb 0.173763 0.405446 0.521288)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from green pow(l, 1) c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from green pow(l, 1) c h)"), "oklch(0.519752 0.176858 142.4953)", 0.0003);
  });
});
