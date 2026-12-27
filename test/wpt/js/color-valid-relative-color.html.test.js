/**
 * Auto-generated from WPT css-color/parsing
 */
import { assert, describe, it } from 'vitest';
import { resolve } from '../../../src/index.js';
import { assertFuzzyColor, FUZZY_EPSILON } from '../../resource/helper.mjs';

describe('WPT: color-valid-relative-color.html', () => {
  it("[fuzzy_test_valid_color] rgb(from rebeccapurple r g b)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r g b)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rebeccapurple r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r g b / alpha)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rgb(20%, 40%, 60%, 80%) r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) r g b / alpha)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from hsl(120deg 20% 50% / .5) r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from hsl(120deg 20% 50% / .5) r g b / alpha)", {"format":"specifiedValue"}), "rgb(from rgba(102, 153, 102, 0.5) r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rgb(from rebeccapurple r g b) r g b)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(from rebeccapurple r g b) r g b)", {"format":"specifiedValue"}), "rgb(from rgb(from rebeccapurple r g b) r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rebeccapurple 0 0 0)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple 0 0 0)", {"format":"specifiedValue"}), "rgb(from rebeccapurple 0 0 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rebeccapurple 0 0 0 / 0)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple 0 0 0 / 0)", {"format":"specifiedValue"}), "rgb(from rebeccapurple 0 0 0 / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rebeccapurple 0 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple 0 g b / alpha)", {"format":"specifiedValue"}), "rgb(from rebeccapurple 0 g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rebeccapurple r 0 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r 0 b / alpha)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r 0 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rebeccapurple r g 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r g 0 / alpha)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r g 0 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rebeccapurple r g b / 0)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r g b / 0)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r g b / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rgb(20%, 40%, 60%, 80%) 0 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) 0 g b / alpha)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) 0 g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rgb(20%, 40%, 60%, 80%) r 0 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) r 0 b / alpha)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) r 0 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rgb(20%, 40%, 60%, 80%) r g 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) r g 0 / alpha)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) r g 0 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rgb(20%, 40%, 60%, 80%) r g b / 0)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) r g b / 0)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) r g b / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rebeccapurple 25 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple 25 g b / alpha)", {"format":"specifiedValue"}), "rgb(from rebeccapurple 25 g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rebeccapurple r 25 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r 25 b / alpha)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r 25 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rebeccapurple r g 25 / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r g 25 / alpha)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r g 25 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rebeccapurple r g b / .25)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r g b / .25)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r g b / 0.25)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rgb(20%, 40%, 60%, 80%) 25 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) 25 g b / alpha)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) 25 g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rgb(20%, 40%, 60%, 80%) r 25 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) r 25 b / alpha)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) r 25 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rgb(20%, 40%, 60%, 80%) r g 25 / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) r g 25 / alpha)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) r g 25 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rgb(20%, 40%, 60%, 80%) r g b / .20)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) r g b / .20)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) r g b / 0.20)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rebeccapurple 20% g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple 20% g b / alpha)", {"format":"specifiedValue"}), "rgb(from rebeccapurple 20% g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rebeccapurple r 20% b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r 20% b / alpha)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r 20% b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rebeccapurple r g 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r g 20% / alpha)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r g 20% / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rebeccapurple r g b / 20%)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r g b / 20%)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r g b / 20%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rgb(20%, 40%, 60%, 80%) 20% g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) 20% g b / alpha)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) 20% g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rgb(20%, 40%, 60%, 80%) r 20% b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) r 20% b / alpha)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) r 20% b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rgb(20%, 40%, 60%, 80%) r g 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) r g 20% / alpha)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) r g 20% / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rgb(20%, 40%, 60%, 80%) r g b / 20%)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) r g b / 20%)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) r g b / 20%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rebeccapurple 25 g b / 25%)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple 25 g b / 25%)", {"format":"specifiedValue"}), "rgb(from rebeccapurple 25 g b / 25%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rebeccapurple r 25 b / 25%)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r 25 b / 25%)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r 25 b / 25%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rebeccapurple r g 25 / 25%)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r g 25 / 25%)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r g 25 / 25%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rgb(20%, 40%, 60%, 80%) 25 g b / 25%)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) 25 g b / 25%)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) 25 g b / 25%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rgb(20%, 40%, 60%, 80%) r 25 b / 25%)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) r 25 b / 25%)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) r 25 b / 25%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rgb(20%, 40%, 60%, 80%) r g 25 / 25%)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) r g 25 / 25%)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) r g 25 / 25%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rebeccapurple g b r)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple g b r)", {"format":"specifiedValue"}), "rgb(from rebeccapurple g b r)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rebeccapurple b alpha r / g)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple b alpha r / g)", {"format":"specifiedValue"}), "rgb(from rebeccapurple b alpha r / g)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rebeccapurple r r r / r)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r r r / r)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r r r / r)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rebeccapurple alpha alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple alpha alpha alpha / alpha)", {"format":"specifiedValue"}), "rgb(from rebeccapurple alpha alpha alpha / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rgb(20%, 40%, 60%, 80%) g b r)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) g b r)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) g b r)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rgb(20%, 40%, 60%, 80%) b alpha r / g)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) b alpha r / g)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) b alpha r / g)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rgb(20%, 40%, 60%, 80%) r r r / r)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) r r r / r)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) r r r / r)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rgb(20%, 40%, 60%, 80%) alpha alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) alpha alpha alpha / alpha)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) alpha alpha alpha / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rebeccapurple r 20% 10)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r 20% 10)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r 20% 10)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rebeccapurple r 10 20%)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r 10 20%)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r 10 20%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rebeccapurple 0% 10 10)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple 0% 10 10)", {"format":"specifiedValue"}), "rgb(from rebeccapurple 0% 10 10)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rgb(20%, 40%, 60%, 80%) r 20% 10)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) r 20% 10)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) r 20% 10)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rgb(20%, 40%, 60%, 80%) r 10 20%)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) r 10 20%)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) r 10 20%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rgb(20%, 40%, 60%, 80%) 0% 10 10)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) 0% 10 10)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) 0% 10 10)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rebeccapurple calc(r) calc(g) calc(b))", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple calc(r) calc(g) calc(b))", {"format":"specifiedValue"}), "rgb(from rebeccapurple calc(r) calc(g) calc(b))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rebeccapurple r calc(g * 2) 10)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r calc(g * 2) 10)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r calc(2 * g) 10)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rebeccapurple b calc(r * .5) 10)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple b calc(r * .5) 10)", {"format":"specifiedValue"}), "rgb(from rebeccapurple b calc(0.5 * r) 10)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rebeccapurple r calc(g * .5 + g * .5) 10)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r calc(g * .5 + g * .5) 10)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r calc((0.5 * g) + (0.5 * g)) 10)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rebeccapurple r calc(b * .5 - g * .5) 10)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r calc(b * .5 - g * .5) 10)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r calc((0.5 * b) - (0.5 * g)) 10)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rgb(20%, 40%, 60%, 80%) calc(r) calc(g) calc(b) / calc(alpha))", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20%, 40%, 60%, 80%) calc(r) calc(g) calc(b) / calc(alpha))", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) calc(r) calc(g) calc(b) / calc(alpha))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rebeccapurple none none none)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple none none none)", {"format":"specifiedValue"}), "rgb(from rebeccapurple none none none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rebeccapurple none none none / none)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple none none none / none)", {"format":"specifiedValue"}), "rgb(from rebeccapurple none none none / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rebeccapurple r g none)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r g none)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r g none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rebeccapurple r g none / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r g none / alpha)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r g none / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rebeccapurple r g b / none)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rebeccapurple r g b / none)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r g b / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rgb(20% 40% 60% / 80%) r g none / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20% 40% 60% / 80%) r g none / alpha)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) r g none / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rgb(20% 40% 60% / 80%) r g b / none)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20% 40% 60% / 80%) r g b / none)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) r g b / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rgb(none none none) r g b)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(none none none) r g b)", {"format":"specifiedValue"}), "rgb(from color(srgb none none none) r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rgb(none none none / none) r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(none none none / none) r g b / alpha)", {"format":"specifiedValue"}), "rgb(from color(srgb none none none / none) r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rgb(20% none 60%) r g b)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20% none 60%) r g b)", {"format":"specifiedValue"}), "rgb(from color(srgb 0.2 none 0.6) r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from rgb(20% 40% 60% / none) r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from rgb(20% 40% 60% / none) r g b / alpha)", {"format":"specifiedValue"}), "rgb(from color(srgb 0.2 0.4 0.6 / none) r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from currentColor r g b)", () => {
    assertFuzzyColor(assert, resolve("rgb(from currentColor r g b)", {"format":"specifiedValue"}), "rgb(from currentcolor r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from color-mix(in srgb, red, red) r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgb(from color-mix(in srgb, red, red) r g b / alpha)", {"format":"specifiedValue"}), "rgb(from color-mix(in srgb, red, red) r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rebeccapurple r g b)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rebeccapurple r g b)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rebeccapurple r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rebeccapurple r g b / alpha)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rgb(20%, 40%, 60%, 80%) r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rgb(20%, 40%, 60%, 80%) r g b / alpha)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from hsl(120deg 20% 50% / .5) r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgba(from hsl(120deg 20% 50% / .5) r g b / alpha)", {"format":"specifiedValue"}), "rgb(from rgba(102, 153, 102, 0.5) r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rgb(from rebeccapurple r g b) r g b)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rgb(from rebeccapurple r g b) r g b)", {"format":"specifiedValue"}), "rgb(from rgb(from rebeccapurple r g b) r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rebeccapurple 0 0 0)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rebeccapurple 0 0 0)", {"format":"specifiedValue"}), "rgb(from rebeccapurple 0 0 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rebeccapurple 0 0 0 / 0)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rebeccapurple 0 0 0 / 0)", {"format":"specifiedValue"}), "rgb(from rebeccapurple 0 0 0 / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rebeccapurple 0 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rebeccapurple 0 g b / alpha)", {"format":"specifiedValue"}), "rgb(from rebeccapurple 0 g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rebeccapurple r 0 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rebeccapurple r 0 b / alpha)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r 0 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rebeccapurple r g 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rebeccapurple r g 0 / alpha)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r g 0 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rebeccapurple r g b / 0)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rebeccapurple r g b / 0)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r g b / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rgb(20%, 40%, 60%, 80%) 0 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rgb(20%, 40%, 60%, 80%) 0 g b / alpha)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) 0 g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rgb(20%, 40%, 60%, 80%) r 0 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rgb(20%, 40%, 60%, 80%) r 0 b / alpha)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) r 0 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rgb(20%, 40%, 60%, 80%) r g 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rgb(20%, 40%, 60%, 80%) r g 0 / alpha)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) r g 0 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rgb(20%, 40%, 60%, 80%) r g b / 0)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rgb(20%, 40%, 60%, 80%) r g b / 0)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) r g b / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rebeccapurple 25 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rebeccapurple 25 g b / alpha)", {"format":"specifiedValue"}), "rgb(from rebeccapurple 25 g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rebeccapurple r 25 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rebeccapurple r 25 b / alpha)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r 25 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rebeccapurple r g 25 / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rebeccapurple r g 25 / alpha)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r g 25 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rebeccapurple r g b / .25)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rebeccapurple r g b / .25)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r g b / 0.25)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rgb(20%, 40%, 60%, 80%) 25 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rgb(20%, 40%, 60%, 80%) 25 g b / alpha)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) 25 g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rgb(20%, 40%, 60%, 80%) r 25 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rgb(20%, 40%, 60%, 80%) r 25 b / alpha)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) r 25 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rgb(20%, 40%, 60%, 80%) r g 25 / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rgb(20%, 40%, 60%, 80%) r g 25 / alpha)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) r g 25 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rgb(20%, 40%, 60%, 80%) r g b / .20)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rgb(20%, 40%, 60%, 80%) r g b / .20)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) r g b / 0.20)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rebeccapurple 20% g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rebeccapurple 20% g b / alpha)", {"format":"specifiedValue"}), "rgb(from rebeccapurple 20% g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rebeccapurple r 20% b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rebeccapurple r 20% b / alpha)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r 20% b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rebeccapurple r g 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rebeccapurple r g 20% / alpha)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r g 20% / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rebeccapurple r g b / 20%)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rebeccapurple r g b / 20%)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r g b / 20%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rgb(20%, 40%, 60%, 80%) 20% g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rgb(20%, 40%, 60%, 80%) 20% g b / alpha)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) 20% g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rgb(20%, 40%, 60%, 80%) r 20% b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rgb(20%, 40%, 60%, 80%) r 20% b / alpha)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) r 20% b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rgb(20%, 40%, 60%, 80%) r g 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rgb(20%, 40%, 60%, 80%) r g 20% / alpha)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) r g 20% / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rgb(20%, 40%, 60%, 80%) r g b / 20%)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rgb(20%, 40%, 60%, 80%) r g b / 20%)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) r g b / 20%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rebeccapurple 25 g b / 25%)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rebeccapurple 25 g b / 25%)", {"format":"specifiedValue"}), "rgb(from rebeccapurple 25 g b / 25%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rebeccapurple r 25 b / 25%)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rebeccapurple r 25 b / 25%)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r 25 b / 25%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rebeccapurple r g 25 / 25%)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rebeccapurple r g 25 / 25%)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r g 25 / 25%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rgb(20%, 40%, 60%, 80%) 25 g b / 25%)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rgb(20%, 40%, 60%, 80%) 25 g b / 25%)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) 25 g b / 25%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rgb(20%, 40%, 60%, 80%) r 25 b / 25%)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rgb(20%, 40%, 60%, 80%) r 25 b / 25%)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) r 25 b / 25%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rgb(20%, 40%, 60%, 80%) r g 25 / 25%)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rgb(20%, 40%, 60%, 80%) r g 25 / 25%)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) r g 25 / 25%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rebeccapurple g b r)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rebeccapurple g b r)", {"format":"specifiedValue"}), "rgb(from rebeccapurple g b r)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rebeccapurple b alpha r / g)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rebeccapurple b alpha r / g)", {"format":"specifiedValue"}), "rgb(from rebeccapurple b alpha r / g)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rebeccapurple r r r / r)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rebeccapurple r r r / r)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r r r / r)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rebeccapurple alpha alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rebeccapurple alpha alpha alpha / alpha)", {"format":"specifiedValue"}), "rgb(from rebeccapurple alpha alpha alpha / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rgb(20%, 40%, 60%, 80%) g b r)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rgb(20%, 40%, 60%, 80%) g b r)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) g b r)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rgb(20%, 40%, 60%, 80%) b alpha r / g)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rgb(20%, 40%, 60%, 80%) b alpha r / g)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) b alpha r / g)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rgb(20%, 40%, 60%, 80%) r r r / r)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rgb(20%, 40%, 60%, 80%) r r r / r)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) r r r / r)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rgb(20%, 40%, 60%, 80%) alpha alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rgb(20%, 40%, 60%, 80%) alpha alpha alpha / alpha)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) alpha alpha alpha / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rebeccapurple r 20% 10)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rebeccapurple r 20% 10)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r 20% 10)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rebeccapurple r 10 20%)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rebeccapurple r 10 20%)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r 10 20%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rebeccapurple 0% 10 10)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rebeccapurple 0% 10 10)", {"format":"specifiedValue"}), "rgb(from rebeccapurple 0% 10 10)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rgb(20%, 40%, 60%, 80%) r 20% 10)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rgb(20%, 40%, 60%, 80%) r 20% 10)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) r 20% 10)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rgb(20%, 40%, 60%, 80%) r 10 20%)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rgb(20%, 40%, 60%, 80%) r 10 20%)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) r 10 20%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rgb(20%, 40%, 60%, 80%) 0% 10 10)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rgb(20%, 40%, 60%, 80%) 0% 10 10)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) 0% 10 10)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rebeccapurple calc(r) calc(g) calc(b))", () => {
    assertFuzzyColor(assert, resolve("rgba(from rebeccapurple calc(r) calc(g) calc(b))", {"format":"specifiedValue"}), "rgb(from rebeccapurple calc(r) calc(g) calc(b))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rebeccapurple r calc(g * 2) 10)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rebeccapurple r calc(g * 2) 10)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r calc(2 * g) 10)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rebeccapurple b calc(r * .5) 10)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rebeccapurple b calc(r * .5) 10)", {"format":"specifiedValue"}), "rgb(from rebeccapurple b calc(0.5 * r) 10)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rebeccapurple r calc(g * .5 + g * .5) 10)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rebeccapurple r calc(g * .5 + g * .5) 10)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r calc((0.5 * g) + (0.5 * g)) 10)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rebeccapurple r calc(b * .5 - g * .5) 10)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rebeccapurple r calc(b * .5 - g * .5) 10)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r calc((0.5 * b) - (0.5 * g)) 10)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rgb(20%, 40%, 60%, 80%) calc(r) calc(g) calc(b) / calc(alpha))", () => {
    assertFuzzyColor(assert, resolve("rgba(from rgb(20%, 40%, 60%, 80%) calc(r) calc(g) calc(b) / calc(alpha))", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) calc(r) calc(g) calc(b) / calc(alpha))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rebeccapurple none none none)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rebeccapurple none none none)", {"format":"specifiedValue"}), "rgb(from rebeccapurple none none none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rebeccapurple none none none / none)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rebeccapurple none none none / none)", {"format":"specifiedValue"}), "rgb(from rebeccapurple none none none / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rebeccapurple r g none)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rebeccapurple r g none)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r g none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rebeccapurple r g none / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rebeccapurple r g none / alpha)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r g none / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rebeccapurple r g b / none)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rebeccapurple r g b / none)", {"format":"specifiedValue"}), "rgb(from rebeccapurple r g b / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rgb(20% 40% 60% / 80%) r g none / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rgb(20% 40% 60% / 80%) r g none / alpha)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) r g none / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rgb(20% 40% 60% / 80%) r g b / none)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rgb(20% 40% 60% / 80%) r g b / none)", {"format":"specifiedValue"}), "rgb(from rgba(51, 102, 153, 0.8) r g b / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rgb(none none none) r g b)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rgb(none none none) r g b)", {"format":"specifiedValue"}), "rgb(from color(srgb none none none) r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rgb(none none none / none) r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rgb(none none none / none) r g b / alpha)", {"format":"specifiedValue"}), "rgb(from color(srgb none none none / none) r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rgb(20% none 60%) r g b)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rgb(20% none 60%) r g b)", {"format":"specifiedValue"}), "rgb(from color(srgb 0.2 none 0.6) r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from rgb(20% 40% 60% / none) r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgba(from rgb(20% 40% 60% / none) r g b / alpha)", {"format":"specifiedValue"}), "rgb(from color(srgb 0.2 0.4 0.6 / none) r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from currentColor r g b)", () => {
    assertFuzzyColor(assert, resolve("rgba(from currentColor r g b)", {"format":"specifiedValue"}), "rgb(from currentcolor r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(from color-mix(in srgb, red, red) r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("rgba(from color-mix(in srgb, red, red) r g b / alpha)", {"format":"specifiedValue"}), "rgb(from color-mix(in srgb, red, red) r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rebeccapurple h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple h s l)", {"format":"specifiedValue"}), "hsl(from rebeccapurple h s l)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rebeccapurple h s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple h s l / alpha)", {"format":"specifiedValue"}), "hsl(from rebeccapurple h s l / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rgb(20%, 40%, 60%, 80%) h s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rgb(20%, 40%, 60%, 80%) h s l / alpha)", {"format":"specifiedValue"}), "hsl(from rgba(51, 102, 153, 0.8) h s l / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from hsl(120deg 20% 50% / .5) h s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(120deg 20% 50% / .5) h s l / alpha)", {"format":"specifiedValue"}), "hsl(from rgba(102, 153, 102, 0.5) h s l / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from hsl(from rebeccapurple h s l) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(from rebeccapurple h s l) h s l)", {"format":"specifiedValue"}), "hsl(from hsl(from rebeccapurple h s l) h s l)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rebeccapurple 0 0% 0%)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple 0 0% 0%)", {"format":"specifiedValue"}), "hsl(from rebeccapurple 0 0% 0%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rebeccapurple 0deg 0% 0%)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple 0deg 0% 0%)", {"format":"specifiedValue"}), "hsl(from rebeccapurple 0deg 0% 0%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rebeccapurple 0 0% 0% / 0)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple 0 0% 0% / 0)", {"format":"specifiedValue"}), "hsl(from rebeccapurple 0 0% 0% / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rebeccapurple 0deg 0% 0% / 0)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple 0deg 0% 0% / 0)", {"format":"specifiedValue"}), "hsl(from rebeccapurple 0deg 0% 0% / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rebeccapurple 0 s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple 0 s l / alpha)", {"format":"specifiedValue"}), "hsl(from rebeccapurple 0 s l / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rebeccapurple 0deg s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple 0deg s l / alpha)", {"format":"specifiedValue"}), "hsl(from rebeccapurple 0deg s l / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rebeccapurple h 0% l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple h 0% l / alpha)", {"format":"specifiedValue"}), "hsl(from rebeccapurple h 0% l / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rebeccapurple h s 0% / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple h s 0% / alpha)", {"format":"specifiedValue"}), "hsl(from rebeccapurple h s 0% / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rebeccapurple h s l / 0)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple h s l / 0)", {"format":"specifiedValue"}), "hsl(from rebeccapurple h s l / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rgb(20%, 40%, 60%, 80%) 0 s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rgb(20%, 40%, 60%, 80%) 0 s l / alpha)", {"format":"specifiedValue"}), "hsl(from rgba(51, 102, 153, 0.8) 0 s l / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rgb(20%, 40%, 60%, 80%) 0deg s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rgb(20%, 40%, 60%, 80%) 0deg s l / alpha)", {"format":"specifiedValue"}), "hsl(from rgba(51, 102, 153, 0.8) 0deg s l / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rgb(20%, 40%, 60%, 80%) h 0% l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rgb(20%, 40%, 60%, 80%) h 0% l / alpha)", {"format":"specifiedValue"}), "hsl(from rgba(51, 102, 153, 0.8) h 0% l / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rgb(20%, 40%, 60%, 80%) h s 0% / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rgb(20%, 40%, 60%, 80%) h s 0% / alpha)", {"format":"specifiedValue"}), "hsl(from rgba(51, 102, 153, 0.8) h s 0% / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rgb(20%, 40%, 60%, 80%) h s l / 0)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rgb(20%, 40%, 60%, 80%) h s l / 0)", {"format":"specifiedValue"}), "hsl(from rgba(51, 102, 153, 0.8) h s l / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rebeccapurple 25 s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple 25 s l / alpha)", {"format":"specifiedValue"}), "hsl(from rebeccapurple 25 s l / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rebeccapurple 25deg s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple 25deg s l / alpha)", {"format":"specifiedValue"}), "hsl(from rebeccapurple 25deg s l / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rebeccapurple h 20% l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple h 20% l / alpha)", {"format":"specifiedValue"}), "hsl(from rebeccapurple h 20% l / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rebeccapurple h s 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple h s 20% / alpha)", {"format":"specifiedValue"}), "hsl(from rebeccapurple h s 20% / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rebeccapurple h s l / .25)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple h s l / .25)", {"format":"specifiedValue"}), "hsl(from rebeccapurple h s l / .25)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rgb(20%, 40%, 60%, 80%) 25 s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rgb(20%, 40%, 60%, 80%) 25 s l / alpha)", {"format":"specifiedValue"}), "hsl(from rgba(51, 102, 153, 0.8) 25 s l / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rgb(20%, 40%, 60%, 80%) 25deg s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rgb(20%, 40%, 60%, 80%) 25deg s l / alpha)", {"format":"specifiedValue"}), "hsl(from rgba(51, 102, 153, 0.8) 25deg s l / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rgb(20%, 40%, 60%, 80%) h 20% l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rgb(20%, 40%, 60%, 80%) h 20% l / alpha)", {"format":"specifiedValue"}), "hsl(from rgba(51, 102, 153, 0.8) h 20% l / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rgb(20%, 40%, 60%, 80%) h s 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rgb(20%, 40%, 60%, 80%) h s 20% / alpha)", {"format":"specifiedValue"}), "hsl(from rgba(51, 102, 153, 0.8) h s 20% / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rgb(20%, 40%, 60%, 80%) h s l / .2)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rgb(20%, 40%, 60%, 80%) h s l / .2)", {"format":"specifiedValue"}), "hsl(from rgba(51, 102, 153, 0.8) h s l / .2)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rebeccapurple h l s)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple h l s)", {"format":"specifiedValue"}), "hsl(from rebeccapurple h l s)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rebeccapurple h alpha l / s)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple h alpha l / s)", {"format":"specifiedValue"}), "hsl(from rebeccapurple h alpha l / s)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rebeccapurple h l l / l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple h l l / l)", {"format":"specifiedValue"}), "hsl(from rebeccapurple h l l / l)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rebeccapurple h alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple h alpha alpha / alpha)", {"format":"specifiedValue"}), "hsl(from rebeccapurple h alpha alpha / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rgb(20%, 40%, 60%, 80%) h l s)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rgb(20%, 40%, 60%, 80%) h l s)", {"format":"specifiedValue"}), "hsl(from rgba(51, 102, 153, 0.8) h l s)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rgb(20%, 40%, 60%, 80%) h alpha l / s)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rgb(20%, 40%, 60%, 80%) h alpha l / s)", {"format":"specifiedValue"}), "hsl(from rgba(51, 102, 153, 0.8) h alpha l / s)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rgb(20%, 40%, 60%, 80%) h l l / l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rgb(20%, 40%, 60%, 80%) h l l / l)", {"format":"specifiedValue"}), "hsl(from rgba(51, 102, 153, 0.8) h l l / l)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rgb(20%, 40%, 60%, 80%) h alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rgb(20%, 40%, 60%, 80%) h alpha alpha / alpha)", {"format":"specifiedValue"}), "hsl(from rgba(51, 102, 153, 0.8) h alpha alpha / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rebeccapurple calc(h) calc(s) calc(l))", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple calc(h) calc(s) calc(l))", {"format":"specifiedValue"}), "hsl(from rebeccapurple calc(h) calc(s) calc(l))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rgb(20%, 40%, 60%, 80%) calc(h) calc(s) calc(l) / calc(alpha))", () => {
    assertFuzzyColor(assert, resolve("hsl(from rgb(20%, 40%, 60%, 80%) calc(h) calc(s) calc(l) / calc(alpha))", {"format":"specifiedValue"}), "hsl(from rgba(51, 102, 153, 0.8) calc(h) calc(s) calc(l) / calc(alpha))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rebeccapurple none none none)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple none none none)", {"format":"specifiedValue"}), "hsl(from rebeccapurple none none none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rebeccapurple none none none / none)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple none none none / none)", {"format":"specifiedValue"}), "hsl(from rebeccapurple none none none / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rebeccapurple h s none)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple h s none)", {"format":"specifiedValue"}), "hsl(from rebeccapurple h s none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rebeccapurple h s none / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple h s none / alpha)", {"format":"specifiedValue"}), "hsl(from rebeccapurple h s none / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rebeccapurple h s l / none)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple h s l / none)", {"format":"specifiedValue"}), "hsl(from rebeccapurple h s l / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from rebeccapurple none s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rebeccapurple none s l / alpha)", {"format":"specifiedValue"}), "hsl(from rebeccapurple none s l / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from hsl(120deg 20% 50% / .5) h s none / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(120deg 20% 50% / .5) h s none / alpha)", {"format":"specifiedValue"}), "hsl(from rgba(102, 153, 102, 0.5) h s none / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from hsl(120deg 20% 50% / .5) h s l / none)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(120deg 20% 50% / .5) h s l / none)", {"format":"specifiedValue"}), "hsl(from rgba(102, 153, 102, 0.5) h s l / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from hsl(120deg 20% 50% / .5) none s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(120deg 20% 50% / .5) none s l / alpha)", {"format":"specifiedValue"}), "hsl(from rgba(102, 153, 102, 0.5) none s l / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from hsl(none none none) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(none none none) h s l)", {"format":"specifiedValue"}), "hsl(from hsl(none none none) h s l)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from hsl(none none none / none) h s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(none none none / none) h s l / alpha)", {"format":"specifiedValue"}), "hsl(from hsl(none none none / none) h s l / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from hsl(120deg none 50% / .5) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(120deg none 50% / .5) h s l)", {"format":"specifiedValue"}), "hsl(from hsl(120 none 50% / 0.5) h s l)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from hsl(120deg 20% 50% / none) h s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(120deg 20% 50% / none) h s l / alpha)", {"format":"specifiedValue"}), "hsl(from hsl(120 20% 50% / none) h s l / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from hsl(none 20% 50% / .5) h s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(none 20% 50% / .5) h s l / alpha)", {"format":"specifiedValue"}), "hsl(from hsl(none 20% 50% / 0.5) h s l / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from currentColor h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from currentColor h s l)", {"format":"specifiedValue"}), "hsl(from currentcolor h s l)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from color-mix(in srgb, red, red) h s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsl(from color-mix(in srgb, red, red) h s l / alpha)", {"format":"specifiedValue"}), "hsl(from color-mix(in srgb, red, red) h s l / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rebeccapurple h s l)", () => {
    assertFuzzyColor(assert, resolve("hsla(from rebeccapurple h s l)", {"format":"specifiedValue"}), "hsl(from rebeccapurple h s l)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rebeccapurple h s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsla(from rebeccapurple h s l / alpha)", {"format":"specifiedValue"}), "hsl(from rebeccapurple h s l / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rgb(20%, 40%, 60%, 80%) h s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsla(from rgb(20%, 40%, 60%, 80%) h s l / alpha)", {"format":"specifiedValue"}), "hsl(from rgba(51, 102, 153, 0.8) h s l / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from hsl(120deg 20% 50% / .5) h s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsla(from hsl(120deg 20% 50% / .5) h s l / alpha)", {"format":"specifiedValue"}), "hsl(from rgba(102, 153, 102, 0.5) h s l / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from hsl(from rebeccapurple h s l) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsla(from hsl(from rebeccapurple h s l) h s l)", {"format":"specifiedValue"}), "hsl(from hsl(from rebeccapurple h s l) h s l)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rebeccapurple 0 0% 0%)", () => {
    assertFuzzyColor(assert, resolve("hsla(from rebeccapurple 0 0% 0%)", {"format":"specifiedValue"}), "hsl(from rebeccapurple 0 0% 0%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rebeccapurple 0deg 0% 0%)", () => {
    assertFuzzyColor(assert, resolve("hsla(from rebeccapurple 0deg 0% 0%)", {"format":"specifiedValue"}), "hsl(from rebeccapurple 0deg 0% 0%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rebeccapurple 0 0% 0% / 0)", () => {
    assertFuzzyColor(assert, resolve("hsla(from rebeccapurple 0 0% 0% / 0)", {"format":"specifiedValue"}), "hsl(from rebeccapurple 0 0% 0% / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rebeccapurple 0deg 0% 0% / 0)", () => {
    assertFuzzyColor(assert, resolve("hsla(from rebeccapurple 0deg 0% 0% / 0)", {"format":"specifiedValue"}), "hsl(from rebeccapurple 0deg 0% 0% / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rebeccapurple 0 s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsla(from rebeccapurple 0 s l / alpha)", {"format":"specifiedValue"}), "hsl(from rebeccapurple 0 s l / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rebeccapurple 0deg s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsla(from rebeccapurple 0deg s l / alpha)", {"format":"specifiedValue"}), "hsl(from rebeccapurple 0deg s l / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rebeccapurple h 0% l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsla(from rebeccapurple h 0% l / alpha)", {"format":"specifiedValue"}), "hsl(from rebeccapurple h 0% l / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rebeccapurple h s 0% / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsla(from rebeccapurple h s 0% / alpha)", {"format":"specifiedValue"}), "hsl(from rebeccapurple h s 0% / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rebeccapurple h s l / 0)", () => {
    assertFuzzyColor(assert, resolve("hsla(from rebeccapurple h s l / 0)", {"format":"specifiedValue"}), "hsl(from rebeccapurple h s l / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rgb(20%, 40%, 60%, 80%) 0 s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsla(from rgb(20%, 40%, 60%, 80%) 0 s l / alpha)", {"format":"specifiedValue"}), "hsl(from rgba(51, 102, 153, 0.8) 0 s l / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rgb(20%, 40%, 60%, 80%) 0deg s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsla(from rgb(20%, 40%, 60%, 80%) 0deg s l / alpha)", {"format":"specifiedValue"}), "hsl(from rgba(51, 102, 153, 0.8) 0deg s l / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rgb(20%, 40%, 60%, 80%) h 0% l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsla(from rgb(20%, 40%, 60%, 80%) h 0% l / alpha)", {"format":"specifiedValue"}), "hsl(from rgba(51, 102, 153, 0.8) h 0% l / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rgb(20%, 40%, 60%, 80%) h s 0% / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsla(from rgb(20%, 40%, 60%, 80%) h s 0% / alpha)", {"format":"specifiedValue"}), "hsl(from rgba(51, 102, 153, 0.8) h s 0% / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rgb(20%, 40%, 60%, 80%) h s l / 0)", () => {
    assertFuzzyColor(assert, resolve("hsla(from rgb(20%, 40%, 60%, 80%) h s l / 0)", {"format":"specifiedValue"}), "hsl(from rgba(51, 102, 153, 0.8) h s l / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rebeccapurple 25 s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsla(from rebeccapurple 25 s l / alpha)", {"format":"specifiedValue"}), "hsl(from rebeccapurple 25 s l / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rebeccapurple 25deg s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsla(from rebeccapurple 25deg s l / alpha)", {"format":"specifiedValue"}), "hsl(from rebeccapurple 25deg s l / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rebeccapurple h 20% l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsla(from rebeccapurple h 20% l / alpha)", {"format":"specifiedValue"}), "hsl(from rebeccapurple h 20% l / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rebeccapurple h s 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsla(from rebeccapurple h s 20% / alpha)", {"format":"specifiedValue"}), "hsl(from rebeccapurple h s 20% / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rebeccapurple h s l / .25)", () => {
    assertFuzzyColor(assert, resolve("hsla(from rebeccapurple h s l / .25)", {"format":"specifiedValue"}), "hsl(from rebeccapurple h s l / .25)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rgb(20%, 40%, 60%, 80%) 25 s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsla(from rgb(20%, 40%, 60%, 80%) 25 s l / alpha)", {"format":"specifiedValue"}), "hsl(from rgba(51, 102, 153, 0.8) 25 s l / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rgb(20%, 40%, 60%, 80%) 25deg s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsla(from rgb(20%, 40%, 60%, 80%) 25deg s l / alpha)", {"format":"specifiedValue"}), "hsl(from rgba(51, 102, 153, 0.8) 25deg s l / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rgb(20%, 40%, 60%, 80%) h 20% l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsla(from rgb(20%, 40%, 60%, 80%) h 20% l / alpha)", {"format":"specifiedValue"}), "hsl(from rgba(51, 102, 153, 0.8) h 20% l / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rgb(20%, 40%, 60%, 80%) h s 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsla(from rgb(20%, 40%, 60%, 80%) h s 20% / alpha)", {"format":"specifiedValue"}), "hsl(from rgba(51, 102, 153, 0.8) h s 20% / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rgb(20%, 40%, 60%, 80%) h s l / .2)", () => {
    assertFuzzyColor(assert, resolve("hsla(from rgb(20%, 40%, 60%, 80%) h s l / .2)", {"format":"specifiedValue"}), "hsl(from rgba(51, 102, 153, 0.8) h s l / .2)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rebeccapurple h l s)", () => {
    assertFuzzyColor(assert, resolve("hsla(from rebeccapurple h l s)", {"format":"specifiedValue"}), "hsl(from rebeccapurple h l s)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rebeccapurple h alpha l / s)", () => {
    assertFuzzyColor(assert, resolve("hsla(from rebeccapurple h alpha l / s)", {"format":"specifiedValue"}), "hsl(from rebeccapurple h alpha l / s)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rebeccapurple h l l / l)", () => {
    assertFuzzyColor(assert, resolve("hsla(from rebeccapurple h l l / l)", {"format":"specifiedValue"}), "hsl(from rebeccapurple h l l / l)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rebeccapurple h alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsla(from rebeccapurple h alpha alpha / alpha)", {"format":"specifiedValue"}), "hsl(from rebeccapurple h alpha alpha / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rgb(20%, 40%, 60%, 80%) h l s)", () => {
    assertFuzzyColor(assert, resolve("hsla(from rgb(20%, 40%, 60%, 80%) h l s)", {"format":"specifiedValue"}), "hsl(from rgba(51, 102, 153, 0.8) h l s)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rgb(20%, 40%, 60%, 80%) h alpha l / s)", () => {
    assertFuzzyColor(assert, resolve("hsla(from rgb(20%, 40%, 60%, 80%) h alpha l / s)", {"format":"specifiedValue"}), "hsl(from rgba(51, 102, 153, 0.8) h alpha l / s)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rgb(20%, 40%, 60%, 80%) h l l / l)", () => {
    assertFuzzyColor(assert, resolve("hsla(from rgb(20%, 40%, 60%, 80%) h l l / l)", {"format":"specifiedValue"}), "hsl(from rgba(51, 102, 153, 0.8) h l l / l)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rgb(20%, 40%, 60%, 80%) h alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsla(from rgb(20%, 40%, 60%, 80%) h alpha alpha / alpha)", {"format":"specifiedValue"}), "hsl(from rgba(51, 102, 153, 0.8) h alpha alpha / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rebeccapurple calc(h) calc(s) calc(l))", () => {
    assertFuzzyColor(assert, resolve("hsla(from rebeccapurple calc(h) calc(s) calc(l))", {"format":"specifiedValue"}), "hsl(from rebeccapurple calc(h) calc(s) calc(l))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rgb(20%, 40%, 60%, 80%) calc(h) calc(s) calc(l) / calc(alpha))", () => {
    assertFuzzyColor(assert, resolve("hsla(from rgb(20%, 40%, 60%, 80%) calc(h) calc(s) calc(l) / calc(alpha))", {"format":"specifiedValue"}), "hsl(from rgba(51, 102, 153, 0.8) calc(h) calc(s) calc(l) / calc(alpha))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rebeccapurple none none none)", () => {
    assertFuzzyColor(assert, resolve("hsla(from rebeccapurple none none none)", {"format":"specifiedValue"}), "hsl(from rebeccapurple none none none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rebeccapurple none none none / none)", () => {
    assertFuzzyColor(assert, resolve("hsla(from rebeccapurple none none none / none)", {"format":"specifiedValue"}), "hsl(from rebeccapurple none none none / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rebeccapurple h s none)", () => {
    assertFuzzyColor(assert, resolve("hsla(from rebeccapurple h s none)", {"format":"specifiedValue"}), "hsl(from rebeccapurple h s none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rebeccapurple h s none / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsla(from rebeccapurple h s none / alpha)", {"format":"specifiedValue"}), "hsl(from rebeccapurple h s none / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rebeccapurple h s l / none)", () => {
    assertFuzzyColor(assert, resolve("hsla(from rebeccapurple h s l / none)", {"format":"specifiedValue"}), "hsl(from rebeccapurple h s l / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from rebeccapurple none s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsla(from rebeccapurple none s l / alpha)", {"format":"specifiedValue"}), "hsl(from rebeccapurple none s l / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from hsl(120deg 20% 50% / .5) h s none / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsla(from hsl(120deg 20% 50% / .5) h s none / alpha)", {"format":"specifiedValue"}), "hsl(from rgba(102, 153, 102, 0.5) h s none / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from hsl(120deg 20% 50% / .5) h s l / none)", () => {
    assertFuzzyColor(assert, resolve("hsla(from hsl(120deg 20% 50% / .5) h s l / none)", {"format":"specifiedValue"}), "hsl(from rgba(102, 153, 102, 0.5) h s l / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from hsl(120deg 20% 50% / .5) none s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsla(from hsl(120deg 20% 50% / .5) none s l / alpha)", {"format":"specifiedValue"}), "hsl(from rgba(102, 153, 102, 0.5) none s l / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from hsl(none none none) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsla(from hsl(none none none) h s l)", {"format":"specifiedValue"}), "hsl(from hsl(none none none) h s l)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from hsl(none none none / none) h s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsla(from hsl(none none none / none) h s l / alpha)", {"format":"specifiedValue"}), "hsl(from hsl(none none none / none) h s l / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from hsl(120deg none 50% / .5) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsla(from hsl(120deg none 50% / .5) h s l)", {"format":"specifiedValue"}), "hsl(from hsl(120 none 50% / 0.5) h s l)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from hsl(120deg 20% 50% / none) h s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsla(from hsl(120deg 20% 50% / none) h s l / alpha)", {"format":"specifiedValue"}), "hsl(from hsl(120 20% 50% / none) h s l / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from hsl(none 20% 50% / .5) h s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsla(from hsl(none 20% 50% / .5) h s l / alpha)", {"format":"specifiedValue"}), "hsl(from hsl(none 20% 50% / 0.5) h s l / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from currentColor h s l)", () => {
    assertFuzzyColor(assert, resolve("hsla(from currentColor h s l)", {"format":"specifiedValue"}), "hsl(from currentcolor h s l)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(from color-mix(in srgb, red, red) h s l / alpha)", () => {
    assertFuzzyColor(assert, resolve("hsla(from color-mix(in srgb, red, red) h s l / alpha)", {"format":"specifiedValue"}), "hsl(from color-mix(in srgb, red, red) h s l / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rebeccapurple h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple h w b)", {"format":"specifiedValue"}), "hwb(from rebeccapurple h w b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rebeccapurple h w b / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple h w b / alpha)", {"format":"specifiedValue"}), "hwb(from rebeccapurple h w b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rgb(20%, 40%, 60%, 80%) h w b / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rgb(20%, 40%, 60%, 80%) h w b / alpha)", {"format":"specifiedValue"}), "hwb(from rgba(51, 102, 153, 0.8) h w b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from hsl(120deg 20% 50% / .5) h w b / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hsl(120deg 20% 50% / .5) h w b / alpha)", {"format":"specifiedValue"}), "hwb(from rgba(102, 153, 102, 0.5) h w b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from hwb(from rebeccapurple h w b) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hwb(from rebeccapurple h w b) h w b)", {"format":"specifiedValue"}), "hwb(from hwb(from rebeccapurple h w b) h w b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rebeccapurple 0 0% 0%)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple 0 0% 0%)", {"format":"specifiedValue"}), "hwb(from rebeccapurple 0 0% 0%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rebeccapurple 0deg 0% 0%)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple 0deg 0% 0%)", {"format":"specifiedValue"}), "hwb(from rebeccapurple 0deg 0% 0%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rebeccapurple 0 0% 0% / 0)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple 0 0% 0% / 0)", {"format":"specifiedValue"}), "hwb(from rebeccapurple 0 0% 0% / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rebeccapurple 0deg 0% 0% / 0)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple 0deg 0% 0% / 0)", {"format":"specifiedValue"}), "hwb(from rebeccapurple 0deg 0% 0% / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rebeccapurple 0 w b / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple 0 w b / alpha)", {"format":"specifiedValue"}), "hwb(from rebeccapurple 0 w b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rebeccapurple 0deg w b / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple 0deg w b / alpha)", {"format":"specifiedValue"}), "hwb(from rebeccapurple 0deg w b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rebeccapurple h 0% b / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple h 0% b / alpha)", {"format":"specifiedValue"}), "hwb(from rebeccapurple h 0% b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rebeccapurple h w 0% / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple h w 0% / alpha)", {"format":"specifiedValue"}), "hwb(from rebeccapurple h w 0% / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rebeccapurple h w b / 0)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple h w b / 0)", {"format":"specifiedValue"}), "hwb(from rebeccapurple h w b / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rgb(20%, 40%, 60%, 80%) 0 w b / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rgb(20%, 40%, 60%, 80%) 0 w b / alpha)", {"format":"specifiedValue"}), "hwb(from rgba(51, 102, 153, 0.8) 0 w b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rgb(20%, 40%, 60%, 80%) 0deg w b / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rgb(20%, 40%, 60%, 80%) 0deg w b / alpha)", {"format":"specifiedValue"}), "hwb(from rgba(51, 102, 153, 0.8) 0deg w b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rgb(20%, 40%, 60%, 80%) h 0% b / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rgb(20%, 40%, 60%, 80%) h 0% b / alpha)", {"format":"specifiedValue"}), "hwb(from rgba(51, 102, 153, 0.8) h 0% b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rgb(20%, 40%, 60%, 80%) h w 0% / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rgb(20%, 40%, 60%, 80%) h w 0% / alpha)", {"format":"specifiedValue"}), "hwb(from rgba(51, 102, 153, 0.8) h w 0% / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rgb(20%, 40%, 60%, 80%) h w b / 0)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rgb(20%, 40%, 60%, 80%) h w b / 0)", {"format":"specifiedValue"}), "hwb(from rgba(51, 102, 153, 0.8) h w b / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rebeccapurple 25 w b / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple 25 w b / alpha)", {"format":"specifiedValue"}), "hwb(from rebeccapurple 25 w b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rebeccapurple 25deg w b / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple 25deg w b / alpha)", {"format":"specifiedValue"}), "hwb(from rebeccapurple 25deg w b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rebeccapurple h 20% b / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple h 20% b / alpha)", {"format":"specifiedValue"}), "hwb(from rebeccapurple h 20% b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rebeccapurple h w 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple h w 20% / alpha)", {"format":"specifiedValue"}), "hwb(from rebeccapurple h w 20% / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rebeccapurple h w b / .2)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple h w b / .2)", {"format":"specifiedValue"}), "hwb(from rebeccapurple h w b / 0.2)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rgb(20%, 40%, 60%, 80%) 25 w b / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rgb(20%, 40%, 60%, 80%) 25 w b / alpha)", {"format":"specifiedValue"}), "hwb(from rgba(51, 102, 153, 0.8) 25 w b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rgb(20%, 40%, 60%, 80%) 25deg w b / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rgb(20%, 40%, 60%, 80%) 25deg w b / alpha)", {"format":"specifiedValue"}), "hwb(from rgba(51, 102, 153, 0.8) 25deg w b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rgb(20%, 40%, 60%, 80%) h 20% b / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rgb(20%, 40%, 60%, 80%) h 20% b / alpha)", {"format":"specifiedValue"}), "hwb(from rgba(51, 102, 153, 0.8) h 20% b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rgb(20%, 40%, 60%, 80%) h w 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rgb(20%, 40%, 60%, 80%) h w 20% / alpha)", {"format":"specifiedValue"}), "hwb(from rgba(51, 102, 153, 0.8) h w 20% / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rgb(20%, 40%, 60%, 80%) h w b / .2)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rgb(20%, 40%, 60%, 80%) h w b / .2)", {"format":"specifiedValue"}), "hwb(from rgba(51, 102, 153, 0.8) h w b / .2)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rebeccapurple h b w)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple h b w)", {"format":"specifiedValue"}), "hwb(from rebeccapurple h b w)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rebeccapurple h alpha w / b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple h alpha w / b)", {"format":"specifiedValue"}), "hwb(from rebeccapurple h alpha w / b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rebeccapurple h w w / w)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple h w w / w)", {"format":"specifiedValue"}), "hwb(from rebeccapurple h w w / w)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rebeccapurple h alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple h alpha alpha / alpha)", {"format":"specifiedValue"}), "hwb(from rebeccapurple h alpha alpha / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rgb(20%, 40%, 60%, 80%) h b w)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rgb(20%, 40%, 60%, 80%) h b w)", {"format":"specifiedValue"}), "hwb(from rgba(51, 102, 153, 0.8) h b w)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rgb(20%, 40%, 60%, 80%) h alpha w / b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rgb(20%, 40%, 60%, 80%) h alpha w / b)", {"format":"specifiedValue"}), "hwb(from rgba(51, 102, 153, 0.8) h alpha w / b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rgb(20%, 40%, 60%, 80%) h w w / w)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rgb(20%, 40%, 60%, 80%) h w w / w)", {"format":"specifiedValue"}), "hwb(from rgba(51, 102, 153, 0.8) h w w / w)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rgb(20%, 40%, 60%, 80%) h alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rgb(20%, 40%, 60%, 80%) h alpha alpha / alpha)", {"format":"specifiedValue"}), "hwb(from rgba(51, 102, 153, 0.8) h alpha alpha / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rebeccapurple calc(h) calc(w) calc(b))", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple calc(h) calc(w) calc(b))", {"format":"specifiedValue"}), "hwb(from rebeccapurple calc(h) calc(w) calc(b))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rgb(20%, 40%, 60%, 80%) calc(h) calc(w) calc(b) / calc(alpha))", () => {
    assertFuzzyColor(assert, resolve("hwb(from rgb(20%, 40%, 60%, 80%) calc(h) calc(w) calc(b) / calc(alpha))", {"format":"specifiedValue"}), "hwb(from rgba(51, 102, 153, 0.8) calc(h) calc(w) calc(b) / calc(alpha))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rebeccapurple none none none)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple none none none)", {"format":"specifiedValue"}), "hwb(from rebeccapurple none none none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rebeccapurple none none none / none)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple none none none / none)", {"format":"specifiedValue"}), "hwb(from rebeccapurple none none none / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rebeccapurple h w none)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple h w none)", {"format":"specifiedValue"}), "hwb(from rebeccapurple h w none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rebeccapurple h w none / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple h w none / alpha)", {"format":"specifiedValue"}), "hwb(from rebeccapurple h w none / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rebeccapurple h w b / none)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple h w b / none)", {"format":"specifiedValue"}), "hwb(from rebeccapurple h w b / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from rebeccapurple none w b / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rebeccapurple none w b / alpha)", {"format":"specifiedValue"}), "hwb(from rebeccapurple none w b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from hwb(120deg 20% 50% / .5) h w none / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hwb(120deg 20% 50% / .5) h w none / alpha)", {"format":"specifiedValue"}), "hwb(from rgba(51, 128, 51, 0.5) h w none / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from hwb(120deg 20% 50% / .5) h w b / none)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hwb(120deg 20% 50% / .5) h w b / none)", {"format":"specifiedValue"}), "hwb(from rgba(51, 128, 51, 0.5) h w b / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from hwb(120deg 20% 50% / .5) none w b / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hwb(120deg 20% 50% / .5) none w b / alpha)", {"format":"specifiedValue"}), "hwb(from rgba(51, 128, 51, 0.5) none w b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from hwb(none none none) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hwb(none none none) h w b)", {"format":"specifiedValue"}), "hwb(from hwb(none none none) h w b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from hwb(none none none / none) h w b / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hwb(none none none / none) h w b / alpha)", {"format":"specifiedValue"}), "hwb(from hwb(none none none / none) h w b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from hwb(120deg none 50% / .5) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hwb(120deg none 50% / .5) h w b)", {"format":"specifiedValue"}), "hwb(from hwb(120 none 50% / 0.5) h w b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from hwb(120deg 20% 50% / none) h w b / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hwb(120deg 20% 50% / none) h w b / alpha)", {"format":"specifiedValue"}), "hwb(from hwb(120 20% 50% / none) h w b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from hwb(none 20% 50% / .5) h w b / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hwb(none 20% 50% / .5) h w b / alpha)", {"format":"specifiedValue"}), "hwb(from hwb(none 20% 50% / 0.5) h w b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from currentColor h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from currentColor h w b)", {"format":"specifiedValue"}), "hwb(from currentcolor h w b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(from color-mix(in srgb, red, red) h w b / alpha)", () => {
    assertFuzzyColor(assert, resolve("hwb(from color-mix(in srgb, red, red) h w b / alpha)", {"format":"specifiedValue"}), "hwb(from color-mix(in srgb, red, red) h w b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(25 20 50) l a b)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50) l a b)", {"format":"specifiedValue"}), "lab(from lab(25 20 50) l a b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(25 20 50) l a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50) l a b / alpha)", {"format":"specifiedValue"}), "lab(from lab(25 20 50) l a b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(25 20 50 / 40%) l a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50 / 40%) l a b / alpha)", {"format":"specifiedValue"}), "lab(from lab(25 20 50 / 0.4) l a b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(200 300 400 / 500%) l a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(200 300 400 / 500%) l a b / alpha)", {"format":"specifiedValue"}), "lab(from lab(100 300 400) l a b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(-200 -300 -400 / -500%) l a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(-200 -300 -400 / -500%) l a b / alpha)", {"format":"specifiedValue"}), "lab(from lab(0 -300 -400 / 0) l a b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(from lab(25 20 50) l a b) l a b)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(from lab(25 20 50) l a b) l a b)", {"format":"specifiedValue"}), "lab(from lab(from lab(25 20 50) l a b) l a b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from color(display-p3 0 0 0) l a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from color(display-p3 0 0 0) l a b / alpha)", {"format":"specifiedValue"}), "lab(from color(display-p3 0 0 0) l a b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(25 20 50) 0 0 0)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50) 0 0 0)", {"format":"specifiedValue"}), "lab(from lab(25 20 50) 0 0 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(25 20 50) 0 0 0 / 0)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50) 0 0 0 / 0)", {"format":"specifiedValue"}), "lab(from lab(25 20 50) 0 0 0 / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(25 20 50) 0 a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50) 0 a b / alpha)", {"format":"specifiedValue"}), "lab(from lab(25 20 50) 0 a b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(25 20 50) l 0 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50) l 0 b / alpha)", {"format":"specifiedValue"}), "lab(from lab(25 20 50) l 0 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(25 20 50) l a 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50) l a 0 / alpha)", {"format":"specifiedValue"}), "lab(from lab(25 20 50) l a 0 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(25 20 50) l a b / 0)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50) l a b / 0)", {"format":"specifiedValue"}), "lab(from lab(25 20 50) l a b / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(25 20 50 / 40%) 0 a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50 / 40%) 0 a b / alpha)", {"format":"specifiedValue"}), "lab(from lab(25 20 50 / 0.4) 0 a b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(25 20 50 / 40%) l 0 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50 / 40%) l 0 b / alpha)", {"format":"specifiedValue"}), "lab(from lab(25 20 50 / 0.4) l 0 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(25 20 50 / 40%) l a 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50 / 40%) l a 0 / alpha)", {"format":"specifiedValue"}), "lab(from lab(25 20 50 / 0.4) l a 0 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(25 20 50 / 40%) l a b / 0)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50 / 40%) l a b / 0)", {"format":"specifiedValue"}), "lab(from lab(25 20 50 / 0.4) l a b / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(25 20 50) 35 a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50) 35 a b / alpha)", {"format":"specifiedValue"}), "lab(from lab(25 20 50) 35 a b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(25 20 50) l 35 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50) l 35 b / alpha)", {"format":"specifiedValue"}), "lab(from lab(25 20 50) l 35 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(25 20 50) l a 35 / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50) l a 35 / alpha)", {"format":"specifiedValue"}), "lab(from lab(25 20 50) l a 35 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(25 20 50) l a b / .35)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50) l a b / .35)", {"format":"specifiedValue"}), "lab(from lab(25 20 50) l a b / 0.35)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(25 20 50 / 40%) 35 a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50 / 40%) 35 a b / alpha)", {"format":"specifiedValue"}), "lab(from lab(25 20 50 / 0.4) 35 a b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(25 20 50 / 40%) l 35 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50 / 40%) l 35 b / alpha)", {"format":"specifiedValue"}), "lab(from lab(25 20 50 / 0.4) l 35 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(25 20 50 / 40%) l a 35 / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50 / 40%) l a 35 / alpha)", {"format":"specifiedValue"}), "lab(from lab(25 20 50 / 0.4) l a 35 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(25 20 50 / 40%) l a b / .35)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50 / 40%) l a b / .35)", {"format":"specifiedValue"}), "lab(from lab(25 20 50 / 0.4) l a b / .35)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(0.7 45 30 / 40%) 200 300 400 / 500)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(0.7 45 30 / 40%) 200 300 400 / 500)", {"format":"specifiedValue"}), "lab(from lab(0.7 45 30 / 0.4) 200 300 400 / 500)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(0.7 45 30 / 40%) -200 -300 -400 / -500)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(0.7 45 30 / 40%) -200 -300 -400 / -500)", {"format":"specifiedValue"}), "lab(from lab(0.7 45 30 / 0.4) -200 -300 -400 / -500)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(25 20 50) l b a)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50) l b a)", {"format":"specifiedValue"}), "lab(from lab(25 20 50) l b a)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(25 20 50) l a a / a)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50) l a a / a)", {"format":"specifiedValue"}), "lab(from lab(25 20 50) l a a / a)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(25 20 50 / 40%) l b a)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50 / 40%) l b a)", {"format":"specifiedValue"}), "lab(from lab(25 20 50 / 0.4) l b a)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(25 20 50 / 40%) l a a / a)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50 / 40%) l a a / a)", {"format":"specifiedValue"}), "lab(from lab(25 20 50 / 0.4) l a a / a)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(25 20 50) calc(l) calc(a) calc(b))", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50) calc(l) calc(a) calc(b))", {"format":"specifiedValue"}), "lab(from lab(25 20 50) calc(l) calc(a) calc(b))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(25 20 50 / 40%) calc(l) calc(a) calc(b) / calc(alpha))", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50 / 40%) calc(l) calc(a) calc(b) / calc(alpha))", {"format":"specifiedValue"}), "lab(from lab(25 20 50 / 0.4) calc(l) calc(a) calc(b) / calc(alpha))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(50 -30 40) calc(l - 20) a b)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(50 -30 40) calc(l - 20) a b)", {"format":"specifiedValue"}), "lab(from lab(50 -30 40) calc(-20 + l) a b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(50 -30 40) l calc(a / 3) calc(b / 2))", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(50 -30 40) l calc(a / 3) calc(b / 2))", {"format":"specifiedValue"}), "lab(from lab(50 -30 40) l calc(0.333333 * a) calc(0.5 * b))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(25 20 50) none none none)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50) none none none)", {"format":"specifiedValue"}), "lab(from lab(25 20 50) none none none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(25 20 50) none none none / none)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50) none none none / none)", {"format":"specifiedValue"}), "lab(from lab(25 20 50) none none none / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(25 20 50) l a none)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50) l a none)", {"format":"specifiedValue"}), "lab(from lab(25 20 50) l a none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(25 20 50) l a none / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50) l a none / alpha)", {"format":"specifiedValue"}), "lab(from lab(25 20 50) l a none / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(25 20 50) l a b / none)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50) l a b / none)", {"format":"specifiedValue"}), "lab(from lab(25 20 50) l a b / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(25 20 50 / 40%) l a none / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50 / 40%) l a none / alpha)", {"format":"specifiedValue"}), "lab(from lab(25 20 50 / 0.4) l a none / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(25 20 50 / 40%) l a b / none)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50 / 40%) l a b / none)", {"format":"specifiedValue"}), "lab(from lab(25 20 50 / 0.4) l a b / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(none none none) l a b)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(none none none) l a b)", {"format":"specifiedValue"}), "lab(from lab(none none none) l a b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(none none none / none) l a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(none none none / none) l a b / alpha)", {"format":"specifiedValue"}), "lab(from lab(none none none / none) l a b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(25 none 50) l a b)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 none 50) l a b)", {"format":"specifiedValue"}), "lab(from lab(25 none 50) l a b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from lab(25 20 50 / none) l a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from lab(25 20 50 / none) l a b / alpha)", {"format":"specifiedValue"}), "lab(from lab(25 20 50 / none) l a b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from currentColor l a b)", () => {
    assertFuzzyColor(assert, resolve("lab(from currentColor l a b)", {"format":"specifiedValue"}), "lab(from currentcolor l a b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from color-mix(in lab, lab(25 20 50), lab(25 20 50)) l a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("lab(from color-mix(in lab, lab(25 20 50), lab(25 20 50)) l a b / alpha)", {"format":"specifiedValue"}), "lab(from color-mix(in lab, lab(25 20 50), lab(25 20 50)) l a b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(0.25 0.2 0.5) l a b)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5) l a b)", {"format":"specifiedValue"}), "oklab(from oklab(0.25 0.2 0.5) l a b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(0.25 0.2 0.5) l a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5) l a b / alpha)", {"format":"specifiedValue"}), "oklab(from oklab(0.25 0.2 0.5) l a b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(0.25 0.2 0.5 / 40%) l a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5 / 40%) l a b / alpha)", {"format":"specifiedValue"}), "oklab(from oklab(0.25 0.2 0.5 / 0.4) l a b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(2 3 4 / 500%) l a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(2 3 4 / 500%) l a b / alpha)", {"format":"specifiedValue"}), "oklab(from oklab(1 3 4) l a b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(-2 -3 -4 / -500%) l a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(-2 -3 -4 / -500%) l a b / alpha)", {"format":"specifiedValue"}), "oklab(from oklab(0 -3 -4 / 0) l a b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(from oklab(0.25 0.2 0.5) l a b) l a b)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(from oklab(0.25 0.2 0.5) l a b) l a b)", {"format":"specifiedValue"}), "oklab(from oklab(from oklab(0.25 0.2 0.5) l a b) l a b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from color(display-p3 0 0 0) l a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from color(display-p3 0 0 0) l a b / alpha)", {"format":"specifiedValue"}), "oklab(from color(display-p3 0 0 0) l a b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(0.25 0.2 0.5) 0 0 0)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5) 0 0 0)", {"format":"specifiedValue"}), "oklab(from oklab(0.25 0.2 0.5) 0 0 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(0.25 0.2 0.5) 0 0 0 / 0)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5) 0 0 0 / 0)", {"format":"specifiedValue"}), "oklab(from oklab(0.25 0.2 0.5) 0 0 0 / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(0.25 0.2 0.5) 0 a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5) 0 a b / alpha)", {"format":"specifiedValue"}), "oklab(from oklab(0.25 0.2 0.5) 0 a b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(0.25 0.2 0.5) l 0 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5) l 0 b / alpha)", {"format":"specifiedValue"}), "oklab(from oklab(0.25 0.2 0.5) l 0 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(0.25 0.2 0.5) l a 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5) l a 0 / alpha)", {"format":"specifiedValue"}), "oklab(from oklab(0.25 0.2 0.5) l a 0 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(0.25 0.2 0.5) l a b / 0)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5) l a b / 0)", {"format":"specifiedValue"}), "oklab(from oklab(0.25 0.2 0.5) l a b / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(0.25 0.2 0.5 / 40%) 0 a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5 / 40%) 0 a b / alpha)", {"format":"specifiedValue"}), "oklab(from oklab(0.25 0.2 0.5 / 0.4) 0 a b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(0.25 0.2 0.5 / 40%) l 0 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5 / 40%) l 0 b / alpha)", {"format":"specifiedValue"}), "oklab(from oklab(0.25 0.2 0.5 / 0.4) l 0 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(0.25 0.2 0.5 / 40%) l a 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5 / 40%) l a 0 / alpha)", {"format":"specifiedValue"}), "oklab(from oklab(0.25 0.2 0.5 / 0.4) l a 0 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(0.25 0.2 0.5 / 40%) l a b / 0)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5 / 40%) l a b / 0)", {"format":"specifiedValue"}), "oklab(from oklab(0.25 0.2 0.5 / 0.4) l a b / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(0.25 0.2 0.5) 0.35 a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5) 0.35 a b / alpha)", {"format":"specifiedValue"}), "oklab(from oklab(0.25 0.2 0.5) 0.35 a b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(0.25 0.2 0.5) l 0.35 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5) l 0.35 b / alpha)", {"format":"specifiedValue"}), "oklab(from oklab(0.25 0.2 0.5) l 0.35 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(0.25 0.2 0.5) l a 0.35 / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5) l a 0.35 / alpha)", {"format":"specifiedValue"}), "oklab(from oklab(0.25 0.2 0.5) l a 0.35 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(0.25 0.2 0.5) l a b / 0.35)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5) l a b / 0.35)", {"format":"specifiedValue"}), "oklab(from oklab(0.25 0.2 0.5) l a b / 0.35)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(0.25 0.2 0.5 / 40%) 0.35 a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5 / 40%) 0.35 a b / alpha)", {"format":"specifiedValue"}), "oklab(from oklab(0.25 0.2 0.5 / 0.4) 0.35 a b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(0.25 0.2 0.5 / 40%) l 0.35 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5 / 40%) l 0.35 b / alpha)", {"format":"specifiedValue"}), "oklab(from oklab(0.25 0.2 0.5 / 0.4) l 0.35 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(0.25 0.2 0.5 / 40%) l a 0.35 / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5 / 40%) l a 0.35 / alpha)", {"format":"specifiedValue"}), "oklab(from oklab(0.25 0.2 0.5 / 0.4) l a 0.35 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(0.25 0.2 0.5 / 40%) l a b / .35)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5 / 40%) l a b / .35)", {"format":"specifiedValue"}), "oklab(from oklab(0.25 0.2 0.5 / 0.4) l a b / .35)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(0.7 0.45 0.3 / 40%) 2 3 4 / 500)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.7 0.45 0.3 / 40%) 2 3 4 / 500)", {"format":"specifiedValue"}), "oklab(from oklab(0.7 0.45 0.3 / 0.4) 2 3 4 / 500)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(0.7 0.45 0.3 / 40%) -2 -3 -4 / -500)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.7 0.45 0.3 / 40%) -2 -3 -4 / -500)", {"format":"specifiedValue"}), "oklab(from oklab(0.7 0.45 0.3 / 0.4) -2 -3 -4 / -500)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(0.25 0.2 0.5) l b a)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5) l b a)", {"format":"specifiedValue"}), "oklab(from oklab(0.25 0.2 0.5) l b a)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(0.25 0.2 0.5) l a a / a)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5) l a a / a)", {"format":"specifiedValue"}), "oklab(from oklab(0.25 0.2 0.5) l a a / a)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(0.25 0.2 0.5 / 40%) l b a)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5 / 40%) l b a)", {"format":"specifiedValue"}), "oklab(from oklab(0.25 0.2 0.5 / 0.4) l b a)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(0.25 0.2 0.5 / 40%) l a a / a)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5 / 40%) l a a / a)", {"format":"specifiedValue"}), "oklab(from oklab(0.25 0.2 0.5 / 0.4) l a a / a)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(0.25 0.2 0.5) calc(l) calc(a) calc(b))", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5) calc(l) calc(a) calc(b))", {"format":"specifiedValue"}), "oklab(from oklab(0.25 0.2 0.5) calc(l) calc(a) calc(b))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(0.25 0.2 0.5 / 40%) calc(l) calc(a) calc(b) / calc(alpha))", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5 / 40%) calc(l) calc(a) calc(b) / calc(alpha))", {"format":"specifiedValue"}), "oklab(from oklab(0.25 0.2 0.5 / 0.4) calc(l) calc(a) calc(b) / calc(alpha))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(0.7 0.25 -0.15) calc(l - 0.2) a b)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.7 0.25 -0.15) calc(l - 0.2) a b)", {"format":"specifiedValue"}), "oklab(from oklab(0.7 0.25 -0.15) calc(-0.2 + l) a b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(0.7 0.25 -0.15) l calc(a / 2) calc(b / 3))", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.7 0.25 -0.15) l calc(a / 2) calc(b / 3))", {"format":"specifiedValue"}), "oklab(from oklab(0.7 0.25 -0.15) l calc(0.5 * a) calc(0.333333 * b))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(0.25 0.2 0.5) none none none)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5) none none none)", {"format":"specifiedValue"}), "oklab(from oklab(0.25 0.2 0.5) none none none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(0.25 0.2 0.5) none none none / none)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5) none none none / none)", {"format":"specifiedValue"}), "oklab(from oklab(0.25 0.2 0.5) none none none / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(0.25 0.2 0.5) l a none)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5) l a none)", {"format":"specifiedValue"}), "oklab(from oklab(0.25 0.2 0.5) l a none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(0.25 0.2 0.5) l a none / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5) l a none / alpha)", {"format":"specifiedValue"}), "oklab(from oklab(0.25 0.2 0.5) l a none / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(0.25 0.2 0.5) l a b / none)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5) l a b / none)", {"format":"specifiedValue"}), "oklab(from oklab(0.25 0.2 0.5) l a b / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(0.25 0.2 0.5 / 40%) l a none / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5 / 40%) l a none / alpha)", {"format":"specifiedValue"}), "oklab(from oklab(0.25 0.2 0.5 / 0.4) l a none / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(0.25 0.2 0.5 / 40%) l a b / none)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5 / 40%) l a b / none)", {"format":"specifiedValue"}), "oklab(from oklab(0.25 0.2 0.5 / 0.4) l a b / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(none none none) l a b)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(none none none) l a b)", {"format":"specifiedValue"}), "oklab(from oklab(none none none) l a b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(none none none / none) l a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(none none none / none) l a b / alpha)", {"format":"specifiedValue"}), "oklab(from oklab(none none none / none) l a b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(0.25 none 0.5) l a b)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 none 0.5) l a b)", {"format":"specifiedValue"}), "oklab(from oklab(0.25 none 0.5) l a b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from oklab(0.25 0.2 0.5 / none) l a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from oklab(0.25 0.2 0.5 / none) l a b / alpha)", {"format":"specifiedValue"}), "oklab(from oklab(0.25 0.2 0.5 / none) l a b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from currentColor l a b)", () => {
    assertFuzzyColor(assert, resolve("oklab(from currentColor l a b)", {"format":"specifiedValue"}), "oklab(from currentcolor l a b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklab(from color-mix(in oklab, oklab(0.25 0.2 0.5), oklab(0.25 0.2 0.5)) l a b / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklab(from color-mix(in oklab, oklab(0.25 0.2 0.5), oklab(0.25 0.2 0.5)) l a b / alpha)", {"format":"specifiedValue"}), "oklab(from color-mix(oklab(0.25 0.2 0.5), oklab(0.25 0.2 0.5)) l a b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) l c h)", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30) l c h)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30) l c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) l c h / alpha)", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30) l c h / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30 / 40%) l c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30 / 40%) l c h / alpha)", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30 / 0.4) l c h / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(200 300 400 / 500%) l c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(200 300 400 / 500%) l c h / alpha)", {"format":"specifiedValue"}), "lch(from lch(100 300 40) l c h / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(-200 -300 -400 / -500%) l c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(-200 -300 -400 / -500%) l c h / alpha)", {"format":"specifiedValue"}), "lch(from lch(0 0 320 / 0) l c h / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(from lch(0.7 45 30) l c h) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(from lch(0.7 45 30) l c h) l c h)", {"format":"specifiedValue"}), "lch(from lch(from lch(0.7 45 30) l c h) l c h)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from color(display-p3 0 0 0) l c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from color(display-p3 0 0 0) l c h / alpha)", {"format":"specifiedValue"}), "lch(from color(display-p3 0 0 0) l c h / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lab(0.7 45 30) l c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lab(0.7 45 30) l c h / alpha)", {"format":"specifiedValue"}), "lch(from lab(0.7 45 30) l c h / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30) 0 0 0)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) 0 0 0)", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30) 0 0 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30) 0 0 0deg)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) 0 0 0deg)", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30) 0 0 0deg)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30) 0 0 0 / 0)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) 0 0 0 / 0)", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30) 0 0 0 / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30) 0 0 0deg / 0)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) 0 0 0deg / 0)", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30) 0 0 0deg / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30) 0 c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) 0 c h / alpha)", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30) 0 c h / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30) l 0 h / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) l 0 h / alpha)", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30) l 0 h / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30) l c 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) l c 0 / alpha)", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30) l c 0 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30) l c 0deg / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) l c 0deg / alpha)", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30) l c 0deg / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30) l c h / 0)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) l c h / 0)", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30) l c h / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30 / 40%) 0 c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30 / 40%) 0 c h / alpha)", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30 / 0.4) 0 c h / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30 / 40%) l 0 h / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30 / 40%) l 0 h / alpha)", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30 / 0.4) l 0 h / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30 / 40%) l c 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30 / 40%) l c 0 / alpha)", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30 / 0.4) l c 0 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30 / 40%) l c 0deg / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30 / 40%) l c 0deg / alpha)", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30 / 0.4) l c 0deg / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30 / 40%) l c h / 0)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30 / 40%) l c h / 0)", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30 / 0.4) l c h / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30) 25 c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) 25 c h / alpha)", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30) 25 c h / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30) l 25 h / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) l 25 h / alpha)", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30) l 25 h / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30) l c 25 / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) l c 25 / alpha)", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30) l c 25 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30) l c 25deg / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) l c 25deg / alpha)", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30) l c 25deg / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30) l c h / 0.25)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) l c h / 0.25)", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30) l c h / 0.25)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30 / 40%) 25 c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30 / 40%) 25 c h / alpha)", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30 / 0.4) 25 c h / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30 / 40%) l 25 h / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30 / 40%) l 25 h / alpha)", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30 / 0.4) l 25 h / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30 / 40%) l c 25 / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30 / 40%) l c 25 / alpha)", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30 / 0.4) l c 25 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30 / 40%) l c 25deg / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30 / 40%) l c 25deg / alpha)", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30 / 0.4) l c 25deg / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30 / 40%) l c h / .25)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30 / 40%) l c h / .25)", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30 / 0.4) l c h / .25)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30 / 40%) 200 300 400 / 500)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30 / 40%) 200 300 400 / 500)", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30 / 0.4) 200 300 400 / 500)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30 / 40%) -200 -300 -400 / -500)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30 / 40%) -200 -300 -400 / -500)", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30 / 0.4) -200 -300 -400 / -500)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30 / 40%) 50 120 400deg / 500)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30 / 40%) 50 120 400deg / 500)", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30 / 0.4) 50 120 400deg / 500)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30 / 40%) 50 120 -400deg / -500)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30 / 40%) 50 120 -400deg / -500)", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30 / 0.4) 50 120 -400deg / -500)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30) l c c / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) l c c / alpha)", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30) l c c / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30 / 40%) l c c / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30 / 40%) l c c / alpha)", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30 / 0.4) l c c / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30) calc(l) calc(c) calc(h))", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) calc(l) calc(c) calc(h))", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30) calc(l) calc(c) calc(h))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30 / 40%) calc(l) calc(c) calc(h) / calc(alpha))", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30 / 40%) calc(l) calc(c) calc(h) / calc(alpha))", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30 / 0.4) calc(l) calc(c) calc(h) / calc(alpha))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(50 100 300) calc(l - 20) c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(50 100 300) calc(l - 20) c h)", {"format":"specifiedValue"}), "lch(from lch(50 100 300) calc(-20 + l) c h)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(50 100 300) l calc(c / 2) h)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(50 100 300) l calc(c / 2) h)", {"format":"specifiedValue"}), "lch(from lch(50 100 300) l calc(0.5 * c) h)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(50 100 300) l c calc(h * 2.5))", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(50 100 300) l c calc(h * 2.5))", {"format":"specifiedValue"}), "lch(from lch(50 100 300) l c calc(2.5 * h))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30) none none none)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) none none none)", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30) none none none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30) none none none / none)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) none none none / none)", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30) none none none / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30) l c none)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) l c none)", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30) l c none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30) l c none / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) l c none / alpha)", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30) l c none / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30) l c h / none)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30) l c h / none)", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30) l c h / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30 / 40%) l c none / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30 / 40%) l c none / alpha)", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30 / 0.4) l c none / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30 / 40%) l c h / none)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30 / 40%) l c h / none)", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30 / 0.4) l c h / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(none none none) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(none none none) l c h)", {"format":"specifiedValue"}), "lch(from lch(none none none) l c h)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(none none none / none) l c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(none none none / none) l c h / alpha)", {"format":"specifiedValue"}), "lch(from lch(none none none / none) l c h / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 none 30) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 none 30) l c h)", {"format":"specifiedValue"}), "lch(from lch(0.7 none 30) l c h)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from lch(0.7 45 30 / none) l c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0.7 45 30 / none) l c h / alpha)", {"format":"specifiedValue"}), "lch(from lch(0.7 45 30 / none) l c h / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from currentColor l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from currentColor l c h)", {"format":"specifiedValue"}), "lch(from currentcolor l c h)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from color-mix(in lch, lch(70 45 30), lch(70 45 30)) l c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("lch(from color-mix(in lch, lch(70 45 30), lch(70 45 30)) l c h / alpha)", {"format":"specifiedValue"}), "lch(from color-mix(in lch, lch(70 45 30), lch(70 45 30)) l c h / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) l c h)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30) l c h)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30) l c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) l c h / alpha)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30) l c h / alpha)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30 / 40%) l c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30 / 40%) l c h / alpha)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30 / 0.4) l c h / alpha)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(2 3 400 / 500%) l c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(2 3 400 / 500%) l c h / alpha)", {"format":"specifiedValue"}), "oklch(from oklch(1 3 40) l c h / alpha)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(-2 -3 -400 / -500%) l c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(-2 -3 -400 / -500%) l c h / alpha)", {"format":"specifiedValue"}), "oklch(from oklch(0 0 320 / 0) l c h / alpha)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(from oklch(0.7 0.45 30) l c h) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(from oklch(0.7 0.45 30) l c h) l c h)", {"format":"specifiedValue"}), "oklch(from oklch(from oklch(0.7 0.45 30) l c h) l c h)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from color(display-p3 0 0 0) l c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from color(display-p3 0 0 0) l c h / alpha)", {"format":"specifiedValue"}), "oklch(from color(display-p3 0 0 0) l c h / alpha)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklab(0.7 45 30) l c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklab(0.7 45 30) l c h / alpha)", {"format":"specifiedValue"}), "oklch(from oklab(0.7 45 30) l c h / alpha)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30) 0 0 0)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) 0 0 0)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30) 0 0 0)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30) 0 0 0deg)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) 0 0 0deg)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30) 0 0 0deg)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30) 0 0 0 / 0)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) 0 0 0 / 0)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30) 0 0 0 / 0)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30) 0 0 0deg / 0)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) 0 0 0deg / 0)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30) 0 0 0deg / 0)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30) 0 c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) 0 c h / alpha)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30) 0 c h / alpha)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30) l 0 h / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) l 0 h / alpha)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30) l 0 h / alpha)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30) l c 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) l c 0 / alpha)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30) l c 0 / alpha)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30) l c 0deg / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) l c 0deg / alpha)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30) l c 0deg / alpha)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30) l c h / 0)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) l c h / 0)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30) l c h / 0)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30 / 40%) 0 c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30 / 40%) 0 c h / alpha)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30 / 0.4) 0 c h / alpha)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30 / 40%) l 0 h / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30 / 40%) l 0 h / alpha)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30 / 0.4) l 0 h / alpha)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30 / 40%) l c 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30 / 40%) l c 0 / alpha)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30 / 0.4) l c 0 / alpha)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30 / 40%) l c 0deg / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30 / 40%) l c 0deg / alpha)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30 / 0.4) l c 0deg / alpha)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30 / 40%) l c h / 0)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30 / 40%) l c h / 0)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30 / 0.4) l c h / 0)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30) 0.25 c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) 0.25 c h / alpha)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30) 0.25 c h / alpha)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30) l 0.25 h / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) l 0.25 h / alpha)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30) l 0.25 h / alpha)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30) l c 0.25 / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) l c 0.25 / alpha)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30) l c 0.25 / alpha)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30) l c 25deg / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) l c 25deg / alpha)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30) l c 25deg / alpha)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30) l c h / 0.25)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) l c h / 0.25)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30) l c h / 0.25)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30 / 40%) 0.25 c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30 / 40%) 0.25 c h / alpha)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30 / 0.4) 0.25 c h / alpha)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30 / 40%) l 0.25 h / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30 / 40%) l 0.25 h / alpha)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30 / 0.4) l 0.25 h / alpha)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30 / 40%) l c 0.25 / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30 / 40%) l c 0.25 / alpha)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30 / 0.4) l c 0.25 / alpha)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30 / 40%) l c 25deg / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30 / 40%) l c 25deg / alpha)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30 / 0.4) l c 25deg / alpha)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30 / 40%) l c h / 0.25)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30 / 40%) l c h / 0.25)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30 / 0.4) l c h / 0.25)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30 / 40%) 2 3 400 / 500)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30 / 40%) 2 3 400 / 500)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30 / 0.4) 2 3 400 / 500)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30 / 40%) -2 -3 -400 / -500)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30 / 40%) -2 -3 -400 / -500)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30 / 0.4) -2 -3 -400 / -500)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30 / 40%) 0.5 1.2 400deg / 500)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30 / 40%) 0.5 1.2 400deg / 500)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30 / 0.4) 0.5 1.2 400deg / 500)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30 / 40%) 0.5 1.2 -400deg / -500)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30 / 40%) 0.5 1.2 -400deg / -500)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30 / 0.4) 0.5 1.2 -400deg / -500)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30) l c c / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) l c c / alpha)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30) l c c / alpha)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30 / 40%) l c c / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30 / 40%) l c c / alpha)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30 / 0.4) l c c / alpha)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30) calc(l) calc(c) calc(h))", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) calc(l) calc(c) calc(h))", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30) calc(l) calc(c) calc(h))", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30 / 40%) calc(l) calc(c) calc(h) / calc(alpha))", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30 / 40%) calc(l) calc(c) calc(h) / calc(alpha))", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30 / 0.4) calc(l) calc(c) calc(h) / calc(alpha))", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.2 300) calc(l - 0.2) c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.2 300) calc(l - 0.2) c h)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.2 300) calc(-0.2 + l) c h)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.2 300) l calc(c / 2) h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.2 300) l calc(c / 2) h)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.2 300) l calc(0.5 * c) h)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.2 300) l c calc(h * 2.5))", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.2 300) l c calc(h * 2.5))", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.2 300) l c calc(2.5 * h))", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from red calc(1 / l) c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from red calc(1 / l) c h)", {"format":"specifiedValue"}), "oklch(from red calc(1 / l) c h)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30) none none none)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) none none none)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30) none none none)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30) none none none / none)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) none none none / none)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30) none none none / none)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30) l c none)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) l c none)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30) l c none)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30) l c none / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) l c none / alpha)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30) l c none / alpha)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30) l c h / none)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30) l c h / none)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30) l c h / none)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30 / 40%) l c none / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30 / 40%) l c none / alpha)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30 / 0.4) l c none / alpha)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30 / 40%) l c h / none)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30 / 40%) l c h / none)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30 / 0.4) l c h / none)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(none none none) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(none none none) l c h)", {"format":"specifiedValue"}), "oklch(from oklch(none none none) l c h)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(none none none / none) l c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(none none none / none) l c h / alpha)", {"format":"specifiedValue"}), "oklch(from oklch(none none none / none) l c h / alpha)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 none 30) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 none 30) l c h)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 none 30) l c h)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from oklch(0.7 0.45 30 / none) l c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.7 0.45 30 / none) l c h / alpha)", {"format":"specifiedValue"}), "oklch(from oklch(0.7 0.45 30 / none) l c h / alpha)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from currentColor l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from currentColor l c h)", {"format":"specifiedValue"}), "oklch(from currentcolor l c h)", 0.0003);
  });
  it("[fuzzy_test_valid_color] oklch(from color-mix(in oklch, oklch(0.7 0.45 30), oklch(0.7 0.45 30)) l c h / alpha)", () => {
    assertFuzzyColor(assert, resolve("oklch(from color-mix(in oklch, oklch(0.7 0.45 30), oklch(0.7 0.45 30)) l c h / alpha)", {"format":"specifiedValue"}), "oklch(from color-mix(in oklch, oklch(0.7 0.45 30), oklch(0.7 0.45 30)) l c h / alpha)", 0.0003);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3) srgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb r g b)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3) srgb r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3) srgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb r g b / alpha)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3) srgb r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r g b)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3 / 0.4) srgb r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r g b / alpha)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3 / 0.4) srgb r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(from color(srgb 0.7 0.5 0.3) srgb r g b) srgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(srgb 0.7 0.5 0.3) srgb r g b) srgb r g b)", {"format":"specifiedValue"}), "color(from color(from color(srgb 0.7 0.5 0.3) srgb r g b) srgb r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3) srgb 0 0 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb 0 0 0)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3) srgb 0 0 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3) srgb 0 0 0 / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb 0 0 0 / 0)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3) srgb 0 0 0 / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3) srgb 0 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb 0 g b / alpha)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3) srgb 0 g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3) srgb r 0 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb r 0 b / alpha)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3) srgb r 0 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3) srgb r g 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb r g 0 / alpha)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3) srgb r g 0 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3) srgb r g b / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb r g b / 0)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3) srgb r g b / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3 / 40%) srgb 0 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 40%) srgb 0 g b / alpha)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3 / 0.4) srgb 0 g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r 0 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r 0 b / alpha)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3 / 0.4) srgb r 0 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r g 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r g 0 / alpha)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3 / 0.4) srgb r g 0 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r g b / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r g b / 0)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3 / 0.4) srgb r g b / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3) srgb 0.2 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb 0.2 g b / alpha)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3) srgb 0.2 g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3) srgb 20% g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb 20% g b / alpha)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3) srgb 20% g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3) srgb r 0.2 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb r 0.2 b / alpha)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3) srgb r 0.2 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3) srgb r 20% b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb r 20% b / alpha)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3) srgb r 20% b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3) srgb r g 0.2 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb r g 0.2 / alpha)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3) srgb r g 0.2 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3) srgb r g 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb r g 20% / alpha)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3) srgb r g 20% / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3) srgb r g b / 0.2)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb r g b / 0.2)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3) srgb r g b / 0.2)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3) srgb r g b / 20%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb r g b / 20%)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3) srgb r g b / 20%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3 / 40%) srgb 0.2 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 40%) srgb 0.2 g b / alpha)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3 / 0.4) srgb 0.2 g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3 / 40%) srgb 20% g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 40%) srgb 20% g b / alpha)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3 / 0.4) srgb 20% g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r 0.2 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r 0.2 b / alpha)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3 / 0.4) srgb r 0.2 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r 20% b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r 20% b / alpha)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3 / 0.4) srgb r 20% b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r g 0.2 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r g 0.2 / alpha)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3 / 0.4) srgb r g 0.2 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r g 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r g 20% / alpha)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3 / 0.4) srgb r g 20% / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r g b / 0.2)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r g b / 0.2)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3 / 0.4) srgb r g b / 0.2)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r g b / 20%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r g b / 20%)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3 / 0.4) srgb r g b / 20%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3) srgb 2 3 4)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb 2 3 4)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3) srgb 2 3 4)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3) srgb 2 3 4 / 5)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb 2 3 4 / 5)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3) srgb 2 3 4 / 5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3) srgb -2 -3 -4)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb -2 -3 -4)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3) srgb -2 -3 -4)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3) srgb -2 -3 -4 / -5)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb -2 -3 -4 / -5)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3) srgb -2 -3 -4 / -5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3) srgb 200% 300% 400%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb 200% 300% 400%)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3) srgb 200% 300% 400%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3) srgb 200% 300% 400% / 500%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb 200% 300% 400% / 500%)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3) srgb 200% 300% 400% / 500%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3) srgb -200% -300% -400%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb -200% -300% -400%)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3) srgb -200% -300% -400%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3) srgb -200% -300% -400% / -500%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb -200% -300% -400% / -500%)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3) srgb -200% -300% -400% / -500%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3) srgb g b r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb g b r)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3) srgb g b r)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3) srgb b alpha r / g)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb b alpha r / g)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3) srgb b alpha r / g)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3) srgb r r r / r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb r r r / r)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3) srgb r r r / r)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3) srgb alpha alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb alpha alpha alpha / alpha)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3) srgb alpha alpha alpha / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3 / 40%) srgb g b r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 40%) srgb g b r)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3 / 0.4) srgb g b r)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3 / 40%) srgb b alpha r / g)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 40%) srgb b alpha r / g)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3 / 0.4) srgb b alpha r / g)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r r r / r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r r r / r)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3 / 0.4) srgb r r r / r)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3 / 40%) srgb alpha alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 40%) srgb alpha alpha alpha / alpha)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3 / 0.4) srgb alpha alpha alpha / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 1.7 1.5 1.3) srgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 1.7 1.5 1.3) srgb r g b)", {"format":"specifiedValue"}), "color(from color(srgb 1.7 1.5 1.3) srgb r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 1.7 1.5 1.3) srgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 1.7 1.5 1.3) srgb r g b / alpha)", {"format":"specifiedValue"}), "color(from color(srgb 1.7 1.5 1.3) srgb r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 1.7 1.5 1.3 / 140%) srgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 1.7 1.5 1.3 / 140%) srgb r g b)", {"format":"specifiedValue"}), "color(from color(srgb 1.7 1.5 1.3) srgb r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 1.7 1.5 1.3 / 140%) srgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 1.7 1.5 1.3 / 140%) srgb r g b / alpha)", {"format":"specifiedValue"}), "color(from color(srgb 1.7 1.5 1.3) srgb r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb -0.7 -0.5 -0.3) srgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb -0.7 -0.5 -0.3) srgb r g b)", {"format":"specifiedValue"}), "color(from color(srgb -0.7 -0.5 -0.3) srgb r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb -0.7 -0.5 -0.3) srgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb -0.7 -0.5 -0.3) srgb r g b / alpha)", {"format":"specifiedValue"}), "color(from color(srgb -0.7 -0.5 -0.3) srgb r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb -0.7 -0.5 -0.3 / -40%) srgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb -0.7 -0.5 -0.3 / -40%) srgb r g b)", {"format":"specifiedValue"}), "color(from color(srgb -0.7 -0.5 -0.3 / 0) srgb r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb -0.7 -0.5 -0.3 / -40%) srgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb -0.7 -0.5 -0.3 / -40%) srgb r g b / alpha)", {"format":"specifiedValue"}), "color(from color(srgb -0.7 -0.5 -0.3 / 0) srgb r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3) srgb calc(r) calc(g) calc(b))", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb calc(r) calc(g) calc(b))", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3) srgb calc(r) calc(g) calc(b))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3 / 40%) srgb calc(r) calc(g) calc(b) / calc(alpha))", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 40%) srgb calc(r) calc(g) calc(b) / calc(alpha))", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3 / 0.4) srgb calc(r) calc(g) calc(b) / calc(alpha))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3) srgb none none none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb none none none)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3) srgb none none none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3) srgb none none none / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb none none none / none)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3) srgb none none none / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3) srgb r g none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb r g none)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3) srgb r g none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3) srgb r g none / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb r g none / alpha)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3) srgb r g none / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3) srgb r g b / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3) srgb r g b / none)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3) srgb r g b / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r g none / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r g none / alpha)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3 / 0.4) srgb r g none / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r g b / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / 40%) srgb r g b / none)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3 / 0.4) srgb r g b / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb none none none) srgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb none none none) srgb r g b)", {"format":"specifiedValue"}), "color(from color(srgb none none none) srgb r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb none none none / none) srgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb none none none / none) srgb r g b / alpha)", {"format":"specifiedValue"}), "color(from color(srgb none none none / none) srgb r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 none 0.3) srgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 none 0.3) srgb r g b)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 none 0.3) srgb r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb 0.7 0.5 0.3 / none) srgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb 0.7 0.5 0.3 / none) srgb r g b / alpha)", {"format":"specifiedValue"}), "color(from color(srgb 0.7 0.5 0.3 / none) srgb r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from currentColor srgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from currentColor srgb r g b)", {"format":"specifiedValue"}), "color(from currentcolor srgb r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color-mix(in srgb, color(srgb 0.7 0.5 0.3), color(srgb 0.7 0.5 0.3)) srgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color-mix(in srgb, color(srgb 0.7 0.5 0.3), color(srgb 0.7 0.5 0.3)) srgb r g b / alpha)", {"format":"specifiedValue"}), "color(from color-mix(in srgb, color(srgb 0.7 0.5 0.3), color(srgb 0.7 0.5 0.3)) srgb r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g b)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g b / alpha)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r g b)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3 / 0.4) srgb-linear r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r g b / alpha)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3 / 0.4) srgb-linear r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g b) srgb-linear r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g b) srgb-linear r g b)", {"format":"specifiedValue"}), "color(from color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g b) srgb-linear r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 0 0 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 0 0 0)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 0 0 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 0 0 0 / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 0 0 0 / 0)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 0 0 0 / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 0 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 0 g b / alpha)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 0 g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r 0 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r 0 b / alpha)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r 0 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g 0 / alpha)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g 0 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g b / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g b / 0)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g b / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear 0 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear 0 g b / alpha)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3 / 0.4) srgb-linear 0 g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r 0 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r 0 b / alpha)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3 / 0.4) srgb-linear r 0 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r g 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r g 0 / alpha)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3 / 0.4) srgb-linear r g 0 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r g b / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r g b / 0)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3 / 0.4) srgb-linear r g b / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 0.2 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 0.2 g b / alpha)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 0.2 g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 20% g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 20% g b / alpha)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 20% g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r 0.2 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r 0.2 b / alpha)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r 0.2 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r 20% b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r 20% b / alpha)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r 20% b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g 0.2 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g 0.2 / alpha)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g 0.2 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g 20% / alpha)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g 20% / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g b / 0.2)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g b / 0.2)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g b / 0.2)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g b / 20%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g b / 20%)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g b / 20%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear 0.2 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear 0.2 g b / alpha)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3 / 0.4) srgb-linear 0.2 g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear 20% g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear 20% g b / alpha)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3 / 0.4) srgb-linear 20% g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r 0.2 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r 0.2 b / alpha)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3 / 0.4) srgb-linear r 0.2 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r 20% b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r 20% b / alpha)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3 / 0.4) srgb-linear r 20% b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r g 0.2 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r g 0.2 / alpha)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3 / 0.4) srgb-linear r g 0.2 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r g 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r g 20% / alpha)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3 / 0.4) srgb-linear r g 20% / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r g b / 0.2)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r g b / 0.2)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3 / 0.4) srgb-linear r g b / 0.2)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r g b / 20%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r g b / 20%)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3 / 0.4) srgb-linear r g b / 20%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 2 3 4)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 2 3 4)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 2 3 4)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 2 3 4 / 5)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 2 3 4 / 5)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 2 3 4 / 5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear -2 -3 -4)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear -2 -3 -4)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear -2 -3 -4)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear -2 -3 -4 / -5)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear -2 -3 -4 / -5)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear -2 -3 -4 / -5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 200% 300% 400%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 200% 300% 400%)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 200% 300% 400%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 200% 300% 400% / 500%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 200% 300% 400% / 500%)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear 200% 300% 400% / 500%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear -200% -300% -400%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear -200% -300% -400%)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear -200% -300% -400%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear -200% -300% -400% / -500%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear -200% -300% -400% / -500%)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear -200% -300% -400% / -500%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear g b r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear g b r)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear g b r)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear b alpha r / g)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear b alpha r / g)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear b alpha r / g)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r r r / r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r r r / r)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r r r / r)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear alpha alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear alpha alpha alpha / alpha)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear alpha alpha alpha / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear g b r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear g b r)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3 / 0.4) srgb-linear g b r)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear b alpha r / g)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear b alpha r / g)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3 / 0.4) srgb-linear b alpha r / g)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r r r / r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r r r / r)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3 / 0.4) srgb-linear r r r / r)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear alpha alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear alpha alpha alpha / alpha)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3 / 0.4) srgb-linear alpha alpha alpha / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 1.7 1.5 1.3) srgb-linear r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 1.7 1.5 1.3) srgb-linear r g b)", {"format":"specifiedValue"}), "color(from color(srgb-linear 1.7 1.5 1.3) srgb-linear r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 1.7 1.5 1.3) srgb-linear r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 1.7 1.5 1.3) srgb-linear r g b / alpha)", {"format":"specifiedValue"}), "color(from color(srgb-linear 1.7 1.5 1.3) srgb-linear r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 1.7 1.5 1.3 / 140%) srgb-linear r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 1.7 1.5 1.3 / 140%) srgb-linear r g b)", {"format":"specifiedValue"}), "color(from color(srgb-linear 1.7 1.5 1.3) srgb-linear r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 1.7 1.5 1.3 / 140%) srgb-linear r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 1.7 1.5 1.3 / 140%) srgb-linear r g b / alpha)", {"format":"specifiedValue"}), "color(from color(srgb-linear 1.7 1.5 1.3) srgb-linear r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear -0.7 -0.5 -0.3) srgb-linear r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear -0.7 -0.5 -0.3) srgb-linear r g b)", {"format":"specifiedValue"}), "color(from color(srgb-linear -0.7 -0.5 -0.3) srgb-linear r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear -0.7 -0.5 -0.3) srgb-linear r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear -0.7 -0.5 -0.3) srgb-linear r g b / alpha)", {"format":"specifiedValue"}), "color(from color(srgb-linear -0.7 -0.5 -0.3) srgb-linear r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear -0.7 -0.5 -0.3 / -40%) srgb-linear r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear -0.7 -0.5 -0.3 / -40%) srgb-linear r g b)", {"format":"specifiedValue"}), "color(from color(srgb-linear -0.7 -0.5 -0.3 / 0) srgb-linear r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear -0.7 -0.5 -0.3 / -40%) srgb-linear r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear -0.7 -0.5 -0.3 / -40%) srgb-linear r g b / alpha)", {"format":"specifiedValue"}), "color(from color(srgb-linear -0.7 -0.5 -0.3 / 0) srgb-linear r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear calc(r) calc(g) calc(b))", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear calc(r) calc(g) calc(b))", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear calc(r) calc(g) calc(b))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear calc(r) calc(g) calc(b) / calc(alpha))", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear calc(r) calc(g) calc(b) / calc(alpha))", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3 / 0.4) srgb-linear calc(r) calc(g) calc(b) / calc(alpha))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear none none none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear none none none)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear none none none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear none none none / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear none none none / none)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear none none none / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g none)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g none / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g none / alpha)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g none / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g b / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g b / none)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3) srgb-linear r g b / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r g none / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r g none / alpha)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3 / 0.4) srgb-linear r g none / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r g b / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / 40%) srgb-linear r g b / none)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3 / 0.4) srgb-linear r g b / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear none none none) srgb-linear r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear none none none) srgb-linear r g b)", {"format":"specifiedValue"}), "color(from color(srgb-linear none none none) srgb-linear r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear none none none / none) srgb-linear r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear none none none / none) srgb-linear r g b / alpha)", {"format":"specifiedValue"}), "color(from color(srgb-linear none none none / none) srgb-linear r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 none 0.3) srgb-linear r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 none 0.3) srgb-linear r g b)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 none 0.3) srgb-linear r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(srgb-linear 0.7 0.5 0.3 / none) srgb-linear r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(srgb-linear 0.7 0.5 0.3 / none) srgb-linear r g b / alpha)", {"format":"specifiedValue"}), "color(from color(srgb-linear 0.7 0.5 0.3 / none) srgb-linear r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from currentColor srgb-linear r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from currentColor srgb-linear r g b)", {"format":"specifiedValue"}), "color(from currentcolor srgb-linear r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color-mix(in srgb-linear, color(srgb-linear 0.7 0.5 0.3), color(srgb-linear 0.7 0.5 0.3)) srgb-linear r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color-mix(in srgb-linear, color(srgb-linear 0.7 0.5 0.3), color(srgb-linear 0.7 0.5 0.3)) srgb-linear r g b / alpha)", {"format":"specifiedValue"}), "color(from color-mix(in srgb-linear, color(srgb-linear 0.7 0.5 0.3), color(srgb-linear 0.7 0.5 0.3)) srgb-linear r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g b)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g b / alpha)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r g b)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3 / 0.4) a98-rgb r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r g b / alpha)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3 / 0.4) a98-rgb r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g b) a98-rgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g b) a98-rgb r g b)", {"format":"specifiedValue"}), "color(from color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g b) a98-rgb r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 0 0 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 0 0 0)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 0 0 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 0 0 0 / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 0 0 0 / 0)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 0 0 0 / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 0 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 0 g b / alpha)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 0 g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r 0 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r 0 b / alpha)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r 0 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g 0 / alpha)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g 0 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g b / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g b / 0)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g b / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb 0 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb 0 g b / alpha)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3 / 0.4) a98-rgb 0 g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r 0 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r 0 b / alpha)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3 / 0.4) a98-rgb r 0 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r g 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r g 0 / alpha)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3 / 0.4) a98-rgb r g 0 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r g b / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r g b / 0)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3 / 0.4) a98-rgb r g b / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 0.2 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 0.2 g b / alpha)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 0.2 g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 20% g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 20% g b / alpha)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 20% g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r 0.2 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r 0.2 b / alpha)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r 0.2 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r 20% b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r 20% b / alpha)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r 20% b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g 0.2 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g 0.2 / alpha)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g 0.2 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g 20% / alpha)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g 20% / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g b / 0.2)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g b / 0.2)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g b / 0.2)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g b / 20%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g b / 20%)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g b / 20%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb 0.2 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb 0.2 g b / alpha)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3 / 0.4) a98-rgb 0.2 g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb 20% g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb 20% g b / alpha)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3 / 0.4) a98-rgb 20% g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r 0.2 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r 0.2 b / alpha)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3 / 0.4) a98-rgb r 0.2 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r 20% b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r 20% b / alpha)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3 / 0.4) a98-rgb r 20% b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r g 0.2 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r g 0.2 / alpha)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3 / 0.4) a98-rgb r g 0.2 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r g 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r g 20% / alpha)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3 / 0.4) a98-rgb r g 20% / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r g b / 0.2)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r g b / 0.2)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3 / 0.4) a98-rgb r g b / 0.2)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r g b / 20%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r g b / 20%)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3 / 0.4) a98-rgb r g b / 20%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 2 3 4)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 2 3 4)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 2 3 4)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 2 3 4 / 5)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 2 3 4 / 5)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 2 3 4 / 5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb -2 -3 -4)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb -2 -3 -4)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb -2 -3 -4)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb -2 -3 -4 / -5)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb -2 -3 -4 / -5)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb -2 -3 -4 / -5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 200% 300% 400%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 200% 300% 400%)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 200% 300% 400%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 200% 300% 400% / 500%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 200% 300% 400% / 500%)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb 200% 300% 400% / 500%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb -200% -300% -400%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb -200% -300% -400%)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb -200% -300% -400%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb -200% -300% -400% / -500%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb -200% -300% -400% / -500%)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb -200% -300% -400% / -500%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb g b r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb g b r)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb g b r)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb b alpha r / g)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb b alpha r / g)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb b alpha r / g)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r r r / r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r r r / r)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r r r / r)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb alpha alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb alpha alpha alpha / alpha)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb alpha alpha alpha / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb g b r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb g b r)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3 / 0.4) a98-rgb g b r)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb b alpha r / g)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb b alpha r / g)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3 / 0.4) a98-rgb b alpha r / g)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r r r / r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r r r / r)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3 / 0.4) a98-rgb r r r / r)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb alpha alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb alpha alpha alpha / alpha)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3 / 0.4) a98-rgb alpha alpha alpha / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 1.7 1.5 1.3) a98-rgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 1.7 1.5 1.3) a98-rgb r g b)", {"format":"specifiedValue"}), "color(from color(a98-rgb 1.7 1.5 1.3) a98-rgb r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 1.7 1.5 1.3) a98-rgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 1.7 1.5 1.3) a98-rgb r g b / alpha)", {"format":"specifiedValue"}), "color(from color(a98-rgb 1.7 1.5 1.3) a98-rgb r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 1.7 1.5 1.3 / 140%) a98-rgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 1.7 1.5 1.3 / 140%) a98-rgb r g b)", {"format":"specifiedValue"}), "color(from color(a98-rgb 1.7 1.5 1.3) a98-rgb r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 1.7 1.5 1.3 / 140%) a98-rgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 1.7 1.5 1.3 / 140%) a98-rgb r g b / alpha)", {"format":"specifiedValue"}), "color(from color(a98-rgb 1.7 1.5 1.3) a98-rgb r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb -0.7 -0.5 -0.3) a98-rgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb -0.7 -0.5 -0.3) a98-rgb r g b)", {"format":"specifiedValue"}), "color(from color(a98-rgb -0.7 -0.5 -0.3) a98-rgb r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb -0.7 -0.5 -0.3) a98-rgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb -0.7 -0.5 -0.3) a98-rgb r g b / alpha)", {"format":"specifiedValue"}), "color(from color(a98-rgb -0.7 -0.5 -0.3) a98-rgb r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb -0.7 -0.5 -0.3 / -40%) a98-rgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb -0.7 -0.5 -0.3 / -40%) a98-rgb r g b)", {"format":"specifiedValue"}), "color(from color(a98-rgb -0.7 -0.5 -0.3 / 0) a98-rgb r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb -0.7 -0.5 -0.3 / -40%) a98-rgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb -0.7 -0.5 -0.3 / -40%) a98-rgb r g b / alpha)", {"format":"specifiedValue"}), "color(from color(a98-rgb -0.7 -0.5 -0.3 / 0) a98-rgb r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb calc(r) calc(g) calc(b))", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb calc(r) calc(g) calc(b))", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb calc(r) calc(g) calc(b))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb calc(r) calc(g) calc(b) / calc(alpha))", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb calc(r) calc(g) calc(b) / calc(alpha))", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3 / 0.4) a98-rgb calc(r) calc(g) calc(b) / calc(alpha))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb none none none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb none none none)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb none none none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb none none none / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb none none none / none)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb none none none / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g none)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g none / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g none / alpha)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g none / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g b / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g b / none)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3) a98-rgb r g b / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r g none / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r g none / alpha)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3 / 0.4) a98-rgb r g none / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r g b / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / 40%) a98-rgb r g b / none)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3 / 0.4) a98-rgb r g b / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb none none none) a98-rgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb none none none) a98-rgb r g b)", {"format":"specifiedValue"}), "color(from color(a98-rgb none none none) a98-rgb r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb none none none / none) a98-rgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb none none none / none) a98-rgb r g b / alpha)", {"format":"specifiedValue"}), "color(from color(a98-rgb none none none / none) a98-rgb r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 none 0.3) a98-rgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 none 0.3) a98-rgb r g b)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 none 0.3) a98-rgb r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(a98-rgb 0.7 0.5 0.3 / none) a98-rgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(a98-rgb 0.7 0.5 0.3 / none) a98-rgb r g b / alpha)", {"format":"specifiedValue"}), "color(from color(a98-rgb 0.7 0.5 0.3 / none) a98-rgb r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from currentColor a98-rgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from currentColor a98-rgb r g b)", {"format":"specifiedValue"}), "color(from currentcolor a98-rgb r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color-mix(in a98-rgb, color(a98-rgb 0.7 0.5 0.3), color(a98-rgb 0.7 0.5 0.3)) a98-rgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color-mix(in a98-rgb, color(a98-rgb 0.7 0.5 0.3), color(a98-rgb 0.7 0.5 0.3)) a98-rgb r g b / alpha)", {"format":"specifiedValue"}), "color(from color-mix(in a98-rgb, color(a98-rgb 0.7 0.5 0.3), color(a98-rgb 0.7 0.5 0.3)) a98-rgb r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 r g b)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3) rec2020 r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 r g b / alpha)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3) rec2020 r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r g b)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3 / 0.4) rec2020 r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r g b / alpha)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3 / 0.4) rec2020 r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(from color(rec2020 0.7 0.5 0.3) rec2020 r g b) rec2020 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(rec2020 0.7 0.5 0.3) rec2020 r g b) rec2020 r g b)", {"format":"specifiedValue"}), "color(from color(from color(rec2020 0.7 0.5 0.3) rec2020 r g b) rec2020 r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 0 0 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 0 0 0)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3) rec2020 0 0 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 0 0 0 / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 0 0 0 / 0)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3) rec2020 0 0 0 / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 0 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 0 g b / alpha)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3) rec2020 0 g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 r 0 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 r 0 b / alpha)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3) rec2020 r 0 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 r g 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 r g 0 / alpha)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3) rec2020 r g 0 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 r g b / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 r g b / 0)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3) rec2020 r g b / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 0 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 0 g b / alpha)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3 / 0.4) rec2020 0 g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r 0 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r 0 b / alpha)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3 / 0.4) rec2020 r 0 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r g 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r g 0 / alpha)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3 / 0.4) rec2020 r g 0 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r g b / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r g b / 0)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3 / 0.4) rec2020 r g b / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 0.2 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 0.2 g b / alpha)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3) rec2020 0.2 g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 20% g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 20% g b / alpha)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3) rec2020 20% g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 r 0.2 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 r 0.2 b / alpha)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3) rec2020 r 0.2 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 r 20% b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 r 20% b / alpha)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3) rec2020 r 20% b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 r g 0.2 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 r g 0.2 / alpha)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3) rec2020 r g 0.2 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 r g 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 r g 20% / alpha)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3) rec2020 r g 20% / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 r g b / 0.2)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 r g b / 0.2)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3) rec2020 r g b / 0.2)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 r g b / 20%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 r g b / 20%)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3) rec2020 r g b / 20%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 0.2 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 0.2 g b / alpha)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3 / 0.4) rec2020 0.2 g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 20% g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 20% g b / alpha)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3 / 0.4) rec2020 20% g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r 0.2 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r 0.2 b / alpha)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3 / 0.4) rec2020 r 0.2 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r 20% b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r 20% b / alpha)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3 / 0.4) rec2020 r 20% b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r g 0.2 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r g 0.2 / alpha)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3 / 0.4) rec2020 r g 0.2 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r g 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r g 20% / alpha)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3 / 0.4) rec2020 r g 20% / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r g b / 0.2)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r g b / 0.2)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3 / 0.4) rec2020 r g b / 0.2)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r g b / 20%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r g b / 20%)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3 / 0.4) rec2020 r g b / 20%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 2 3 4)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 2 3 4)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3) rec2020 2 3 4)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 2 3 4 / 5)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 2 3 4 / 5)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3) rec2020 2 3 4 / 5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 -2 -3 -4)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 -2 -3 -4)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3) rec2020 -2 -3 -4)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 -2 -3 -4 / -5)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 -2 -3 -4 / -5)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3) rec2020 -2 -3 -4 / -5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 200% 300% 400%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 200% 300% 400%)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3) rec2020 200% 300% 400%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 200% 300% 400% / 500%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 200% 300% 400% / 500%)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3) rec2020 200% 300% 400% / 500%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 -200% -300% -400%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 -200% -300% -400%)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3) rec2020 -200% -300% -400%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 -200% -300% -400% / -500%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 -200% -300% -400% / -500%)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3) rec2020 -200% -300% -400% / -500%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 g b r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 g b r)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3) rec2020 g b r)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 b alpha r / g)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 b alpha r / g)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3) rec2020 b alpha r / g)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 r r r / r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 r r r / r)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3) rec2020 r r r / r)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 alpha alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 alpha alpha alpha / alpha)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3) rec2020 alpha alpha alpha / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 g b r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 g b r)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3 / 0.4) rec2020 g b r)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 b alpha r / g)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 b alpha r / g)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3 / 0.4) rec2020 b alpha r / g)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r r r / r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r r r / r)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3 / 0.4) rec2020 r r r / r)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 alpha alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 alpha alpha alpha / alpha)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3 / 0.4) rec2020 alpha alpha alpha / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 1.7 1.5 1.3) rec2020 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 1.7 1.5 1.3) rec2020 r g b)", {"format":"specifiedValue"}), "color(from color(rec2020 1.7 1.5 1.3) rec2020 r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 1.7 1.5 1.3) rec2020 r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 1.7 1.5 1.3) rec2020 r g b / alpha)", {"format":"specifiedValue"}), "color(from color(rec2020 1.7 1.5 1.3) rec2020 r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 1.7 1.5 1.3 / 140%) rec2020 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 1.7 1.5 1.3 / 140%) rec2020 r g b)", {"format":"specifiedValue"}), "color(from color(rec2020 1.7 1.5 1.3) rec2020 r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 1.7 1.5 1.3 / 140%) rec2020 r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 1.7 1.5 1.3 / 140%) rec2020 r g b / alpha)", {"format":"specifiedValue"}), "color(from color(rec2020 1.7 1.5 1.3) rec2020 r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 -0.7 -0.5 -0.3) rec2020 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 -0.7 -0.5 -0.3) rec2020 r g b)", {"format":"specifiedValue"}), "color(from color(rec2020 -0.7 -0.5 -0.3) rec2020 r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 -0.7 -0.5 -0.3) rec2020 r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 -0.7 -0.5 -0.3) rec2020 r g b / alpha)", {"format":"specifiedValue"}), "color(from color(rec2020 -0.7 -0.5 -0.3) rec2020 r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 -0.7 -0.5 -0.3 / -40%) rec2020 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 -0.7 -0.5 -0.3 / -40%) rec2020 r g b)", {"format":"specifiedValue"}), "color(from color(rec2020 -0.7 -0.5 -0.3 / 0) rec2020 r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 -0.7 -0.5 -0.3 / -40%) rec2020 r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 -0.7 -0.5 -0.3 / -40%) rec2020 r g b / alpha)", {"format":"specifiedValue"}), "color(from color(rec2020 -0.7 -0.5 -0.3 / 0) rec2020 r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 calc(r) calc(g) calc(b))", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 calc(r) calc(g) calc(b))", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3) rec2020 calc(r) calc(g) calc(b))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 calc(r) calc(g) calc(b) / calc(alpha))", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 calc(r) calc(g) calc(b) / calc(alpha))", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3 / 0.4) rec2020 calc(r) calc(g) calc(b) / calc(alpha))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 none none none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 none none none)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3) rec2020 none none none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 none none none / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 none none none / none)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3) rec2020 none none none / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 r g none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 r g none)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3) rec2020 r g none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 r g none / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 r g none / alpha)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3) rec2020 r g none / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3) rec2020 r g b / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3) rec2020 r g b / none)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3) rec2020 r g b / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r g none / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r g none / alpha)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3 / 0.4) rec2020 r g none / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r g b / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / 40%) rec2020 r g b / none)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3 / 0.4) rec2020 r g b / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 none none none) rec2020 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 none none none) rec2020 r g b)", {"format":"specifiedValue"}), "color(from color(rec2020 none none none) rec2020 r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 none none none / none) rec2020 r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 none none none / none) rec2020 r g b / alpha)", {"format":"specifiedValue"}), "color(from color(rec2020 none none none / none) rec2020 r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 none 0.3) rec2020 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 none 0.3) rec2020 r g b)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 none 0.3) rec2020 r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(rec2020 0.7 0.5 0.3 / none) rec2020 r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(rec2020 0.7 0.5 0.3 / none) rec2020 r g b / alpha)", {"format":"specifiedValue"}), "color(from color(rec2020 0.7 0.5 0.3 / none) rec2020 r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from currentColor rec2020 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from currentColor rec2020 r g b)", {"format":"specifiedValue"}), "color(from currentcolor rec2020 r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color-mix(in rec2020, color(rec2020 0.7 0.5 0.3), color(rec2020 0.7 0.5 0.3)) rec2020 r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color-mix(in rec2020, color(rec2020 0.7 0.5 0.3), color(rec2020 0.7 0.5 0.3)) rec2020 r g b / alpha)", {"format":"specifiedValue"}), "color(from color-mix(in rec2020, color(rec2020 0.7 0.5 0.3), color(rec2020 0.7 0.5 0.3)) rec2020 r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g b)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g b / alpha)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r g b)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3 / 0.4) prophoto-rgb r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r g b / alpha)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3 / 0.4) prophoto-rgb r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g b) prophoto-rgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g b) prophoto-rgb r g b)", {"format":"specifiedValue"}), "color(from color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g b) prophoto-rgb r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 0 0 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 0 0 0)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 0 0 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 0 0 0 / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 0 0 0 / 0)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 0 0 0 / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 0 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 0 g b / alpha)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 0 g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r 0 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r 0 b / alpha)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r 0 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g 0 / alpha)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g 0 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g b / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g b / 0)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g b / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb 0 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb 0 g b / alpha)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3 / 0.4) prophoto-rgb 0 g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r 0 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r 0 b / alpha)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3 / 0.4) prophoto-rgb r 0 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r g 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r g 0 / alpha)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3 / 0.4) prophoto-rgb r g 0 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r g b / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r g b / 0)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3 / 0.4) prophoto-rgb r g b / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 0.2 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 0.2 g b / alpha)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 0.2 g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 20% g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 20% g b / alpha)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 20% g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r 0.2 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r 0.2 b / alpha)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r 0.2 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r 20% b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r 20% b / alpha)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r 20% b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g 0.2 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g 0.2 / alpha)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g 0.2 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g 20% / alpha)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g 20% / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g b / 0.2)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g b / 0.2)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g b / 0.2)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g b / 20%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g b / 20%)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g b / 20%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb 0.2 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb 0.2 g b / alpha)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3 / 0.4) prophoto-rgb 0.2 g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb 20% g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb 20% g b / alpha)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3 / 0.4) prophoto-rgb 20% g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r 0.2 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r 0.2 b / alpha)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3 / 0.4) prophoto-rgb r 0.2 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r 20% b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r 20% b / alpha)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3 / 0.4) prophoto-rgb r 20% b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r g 0.2 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r g 0.2 / alpha)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3 / 0.4) prophoto-rgb r g 0.2 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r g 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r g 20% / alpha)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3 / 0.4) prophoto-rgb r g 20% / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r g b / 0.2)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r g b / 0.2)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3 / 0.4) prophoto-rgb r g b / 0.2)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r g b / 20%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r g b / 20%)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3 / 0.4) prophoto-rgb r g b / 20%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 2 3 4)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 2 3 4)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 2 3 4)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 2 3 4 / 5)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 2 3 4 / 5)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 2 3 4 / 5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb -2 -3 -4)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb -2 -3 -4)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb -2 -3 -4)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb -2 -3 -4 / -5)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb -2 -3 -4 / -5)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb -2 -3 -4 / -5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 200% 300% 400%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 200% 300% 400%)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 200% 300% 400%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 200% 300% 400% / 500%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 200% 300% 400% / 500%)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb 200% 300% 400% / 500%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb -200% -300% -400%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb -200% -300% -400%)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb -200% -300% -400%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb -200% -300% -400% / -500%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb -200% -300% -400% / -500%)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb -200% -300% -400% / -500%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb g b r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb g b r)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb g b r)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb b alpha r / g)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb b alpha r / g)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb b alpha r / g)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r r r / r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r r r / r)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r r r / r)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb alpha alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb alpha alpha alpha / alpha)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb alpha alpha alpha / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb g b r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb g b r)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3 / 0.4) prophoto-rgb g b r)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb b alpha r / g)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb b alpha r / g)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3 / 0.4) prophoto-rgb b alpha r / g)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r r r / r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r r r / r)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3 / 0.4) prophoto-rgb r r r / r)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb alpha alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb alpha alpha alpha / alpha)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3 / 0.4) prophoto-rgb alpha alpha alpha / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 1.7 1.5 1.3) prophoto-rgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 1.7 1.5 1.3) prophoto-rgb r g b)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 1.7 1.5 1.3) prophoto-rgb r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 1.7 1.5 1.3) prophoto-rgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 1.7 1.5 1.3) prophoto-rgb r g b / alpha)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 1.7 1.5 1.3) prophoto-rgb r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 1.7 1.5 1.3 / 140%) prophoto-rgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 1.7 1.5 1.3 / 140%) prophoto-rgb r g b)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 1.7 1.5 1.3) prophoto-rgb r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 1.7 1.5 1.3 / 140%) prophoto-rgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 1.7 1.5 1.3 / 140%) prophoto-rgb r g b / alpha)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 1.7 1.5 1.3) prophoto-rgb r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb -0.7 -0.5 -0.3) prophoto-rgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb -0.7 -0.5 -0.3) prophoto-rgb r g b)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb -0.7 -0.5 -0.3) prophoto-rgb r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb -0.7 -0.5 -0.3) prophoto-rgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb -0.7 -0.5 -0.3) prophoto-rgb r g b / alpha)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb -0.7 -0.5 -0.3) prophoto-rgb r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb -0.7 -0.5 -0.3 / -40%) prophoto-rgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb -0.7 -0.5 -0.3 / -40%) prophoto-rgb r g b)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb -0.7 -0.5 -0.3 / 0) prophoto-rgb r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb -0.7 -0.5 -0.3 / -40%) prophoto-rgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb -0.7 -0.5 -0.3 / -40%) prophoto-rgb r g b / alpha)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb -0.7 -0.5 -0.3 / 0) prophoto-rgb r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb calc(r) calc(g) calc(b))", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb calc(r) calc(g) calc(b))", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb calc(r) calc(g) calc(b))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb calc(r) calc(g) calc(b) / calc(alpha))", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb calc(r) calc(g) calc(b) / calc(alpha))", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3 / 0.4) prophoto-rgb calc(r) calc(g) calc(b) / calc(alpha))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb none none none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb none none none)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb none none none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb none none none / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb none none none / none)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb none none none / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g none)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g none / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g none / alpha)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g none / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g b / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g b / none)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3) prophoto-rgb r g b / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r g none / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r g none / alpha)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3 / 0.4) prophoto-rgb r g none / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r g b / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / 40%) prophoto-rgb r g b / none)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3 / 0.4) prophoto-rgb r g b / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb none none none) prophoto-rgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb none none none) prophoto-rgb r g b)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb none none none) prophoto-rgb r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb none none none / none) prophoto-rgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb none none none / none) prophoto-rgb r g b / alpha)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb none none none / none) prophoto-rgb r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 none 0.3) prophoto-rgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 none 0.3) prophoto-rgb r g b)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 none 0.3) prophoto-rgb r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(prophoto-rgb 0.7 0.5 0.3 / none) prophoto-rgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(prophoto-rgb 0.7 0.5 0.3 / none) prophoto-rgb r g b / alpha)", {"format":"specifiedValue"}), "color(from color(prophoto-rgb 0.7 0.5 0.3 / none) prophoto-rgb r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from currentColor prophoto-rgb r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from currentColor prophoto-rgb r g b)", {"format":"specifiedValue"}), "color(from currentcolor prophoto-rgb r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color-mix(in prophoto-rgb, color(prophoto-rgb 0.7 0.5 0.3), color(prophoto-rgb 0.7 0.5 0.3)) prophoto-rgb r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color-mix(in prophoto-rgb, color(prophoto-rgb 0.7 0.5 0.3), color(prophoto-rgb 0.7 0.5 0.3)) prophoto-rgb r g b / alpha)", {"format":"specifiedValue"}), "color(from color-mix(in prophoto-rgb, color(prophoto-rgb 0.7 0.5 0.3), color(prophoto-rgb 0.7 0.5 0.3)) prophoto-rgb r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 r g b)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3) display-p3 r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 r g b / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3) display-p3 r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r g b)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3 / 0.4) display-p3 r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r g b / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3 / 0.4) display-p3 r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(from color(display-p3 0.7 0.5 0.3) display-p3 r g b) display-p3 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(display-p3 0.7 0.5 0.3) display-p3 r g b) display-p3 r g b)", {"format":"specifiedValue"}), "color(from color(from color(display-p3 0.7 0.5 0.3) display-p3 r g b) display-p3 r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 0 0 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 0 0 0)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3) display-p3 0 0 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 0 0 0 / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 0 0 0 / 0)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3) display-p3 0 0 0 / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 0 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 0 g b / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3) display-p3 0 g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 r 0 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 r 0 b / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3) display-p3 r 0 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 r g 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 r g 0 / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3) display-p3 r g 0 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 r g b / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 r g b / 0)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3) display-p3 r g b / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 0 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 0 g b / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3 / 0.4) display-p3 0 g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r 0 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r 0 b / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3 / 0.4) display-p3 r 0 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r g 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r g 0 / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3 / 0.4) display-p3 r g 0 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r g b / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r g b / 0)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3 / 0.4) display-p3 r g b / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 0.2 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 0.2 g b / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3) display-p3 0.2 g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 20% g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 20% g b / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3) display-p3 20% g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 r 0.2 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 r 0.2 b / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3) display-p3 r 0.2 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 r 20% b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 r 20% b / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3) display-p3 r 20% b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 r g 0.2 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 r g 0.2 / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3) display-p3 r g 0.2 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 r g 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 r g 20% / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3) display-p3 r g 20% / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 r g b / 0.2)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 r g b / 0.2)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3) display-p3 r g b / 0.2)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 r g b / 20%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 r g b / 20%)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3) display-p3 r g b / 20%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 0.2 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 0.2 g b / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3 / 0.4) display-p3 0.2 g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 20% g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 20% g b / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3 / 0.4) display-p3 20% g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r 0.2 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r 0.2 b / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3 / 0.4) display-p3 r 0.2 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r 20% b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r 20% b / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3 / 0.4) display-p3 r 20% b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r g 0.2 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r g 0.2 / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3 / 0.4) display-p3 r g 0.2 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r g 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r g 20% / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3 / 0.4) display-p3 r g 20% / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r g b / 0.2)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r g b / 0.2)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3 / 0.4) display-p3 r g b / 0.2)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r g b / 20%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r g b / 20%)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3 / 0.4) display-p3 r g b / 20%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 2 3 4)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 2 3 4)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3) display-p3 2 3 4)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 2 3 4 / 5)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 2 3 4 / 5)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3) display-p3 2 3 4 / 5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 -2 -3 -4)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 -2 -3 -4)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3) display-p3 -2 -3 -4)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 -2 -3 -4 / -5)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 -2 -3 -4 / -5)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3) display-p3 -2 -3 -4 / -5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 200% 300% 400%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 200% 300% 400%)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3) display-p3 200% 300% 400%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 200% 300% 400% / 500%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 200% 300% 400% / 500%)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3) display-p3 200% 300% 400% / 500%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 -200% -300% -400%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 -200% -300% -400%)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3) display-p3 -200% -300% -400%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 -200% -300% -400% / -500%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 -200% -300% -400% / -500%)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3) display-p3 -200% -300% -400% / -500%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 g b r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 g b r)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3) display-p3 g b r)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 b alpha r / g)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 b alpha r / g)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3) display-p3 b alpha r / g)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 r r r / r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 r r r / r)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3) display-p3 r r r / r)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 alpha alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 alpha alpha alpha / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3) display-p3 alpha alpha alpha / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 g b r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 g b r)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3 / 0.4) display-p3 g b r)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 b alpha r / g)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 b alpha r / g)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3 / 0.4) display-p3 b alpha r / g)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r r r / r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r r r / r)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3 / 0.4) display-p3 r r r / r)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 alpha alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 alpha alpha alpha / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3 / 0.4) display-p3 alpha alpha alpha / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 1.7 1.5 1.3) display-p3 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 1.7 1.5 1.3) display-p3 r g b)", {"format":"specifiedValue"}), "color(from color(display-p3 1.7 1.5 1.3) display-p3 r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 1.7 1.5 1.3) display-p3 r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 1.7 1.5 1.3) display-p3 r g b / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3 1.7 1.5 1.3) display-p3 r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 1.7 1.5 1.3 / 140%) display-p3 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 1.7 1.5 1.3 / 140%) display-p3 r g b)", {"format":"specifiedValue"}), "color(from color(display-p3 1.7 1.5 1.3) display-p3 r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 1.7 1.5 1.3 / 140%) display-p3 r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 1.7 1.5 1.3 / 140%) display-p3 r g b / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3 1.7 1.5 1.3) display-p3 r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 -0.7 -0.5 -0.3) display-p3 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 -0.7 -0.5 -0.3) display-p3 r g b)", {"format":"specifiedValue"}), "color(from color(display-p3 -0.7 -0.5 -0.3) display-p3 r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 -0.7 -0.5 -0.3) display-p3 r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 -0.7 -0.5 -0.3) display-p3 r g b / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3 -0.7 -0.5 -0.3) display-p3 r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 -0.7 -0.5 -0.3 / -40%) display-p3 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 -0.7 -0.5 -0.3 / -40%) display-p3 r g b)", {"format":"specifiedValue"}), "color(from color(display-p3 -0.7 -0.5 -0.3 / 0) display-p3 r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 -0.7 -0.5 -0.3 / -40%) display-p3 r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 -0.7 -0.5 -0.3 / -40%) display-p3 r g b / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3 -0.7 -0.5 -0.3 / 0) display-p3 r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 calc(r) calc(g) calc(b))", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 calc(r) calc(g) calc(b))", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3) display-p3 calc(r) calc(g) calc(b))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 calc(r) calc(g) calc(b) / calc(alpha))", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 calc(r) calc(g) calc(b) / calc(alpha))", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3 / 0.4) display-p3 calc(r) calc(g) calc(b) / calc(alpha))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 none none none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 none none none)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3) display-p3 none none none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 none none none / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 none none none / none)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3) display-p3 none none none / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 r g none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 r g none)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3) display-p3 r g none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 r g none / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 r g none / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3) display-p3 r g none / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3) display-p3 r g b / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3) display-p3 r g b / none)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3) display-p3 r g b / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r g none / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r g none / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3 / 0.4) display-p3 r g none / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r g b / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / 40%) display-p3 r g b / none)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3 / 0.4) display-p3 r g b / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 none none none) display-p3 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 none none none) display-p3 r g b)", {"format":"specifiedValue"}), "color(from color(display-p3 none none none) display-p3 r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 none none none / none) display-p3 r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 none none none / none) display-p3 r g b / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3 none none none / none) display-p3 r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 none 0.3) display-p3 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 none 0.3) display-p3 r g b)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 none 0.3) display-p3 r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3 0.7 0.5 0.3 / none) display-p3 r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3 0.7 0.5 0.3 / none) display-p3 r g b / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3 0.7 0.5 0.3 / none) display-p3 r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from currentColor display-p3 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from currentColor display-p3 r g b)", {"format":"specifiedValue"}), "color(from currentcolor display-p3 r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color-mix(in display-p3, color(display-p3 0.7 0.5 0.3), color(display-p3 0.7 0.5 0.3)) display-p3 r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color-mix(in display-p3, color(display-p3 0.7 0.5 0.3), color(display-p3 0.7 0.5 0.3)) display-p3 r g b / alpha)", {"format":"specifiedValue"}), "color(from color-mix(in display-p3, color(display-p3 0.7 0.5 0.3), color(display-p3 0.7 0.5 0.3)) display-p3 r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g b)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g b / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r g b)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3 / 0.4) display-p3-linear r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r g b / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3 / 0.4) display-p3-linear r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g b) display-p3-linear r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g b) display-p3-linear r g b)", {"format":"specifiedValue"}), "color(from color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g b) display-p3-linear r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 0 0 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 0 0 0)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 0 0 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 0 0 0 / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 0 0 0 / 0)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 0 0 0 / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 0 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 0 g b / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 0 g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r 0 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r 0 b / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r 0 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g 0 / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g 0 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g b / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g b / 0)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g b / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear 0 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear 0 g b / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3 / 0.4) display-p3-linear 0 g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r 0 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r 0 b / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3 / 0.4) display-p3-linear r 0 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r g 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r g 0 / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3 / 0.4) display-p3-linear r g 0 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r g b / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r g b / 0)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3 / 0.4) display-p3-linear r g b / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 0.2 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 0.2 g b / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 0.2 g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 20% g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 20% g b / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 20% g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r 0.2 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r 0.2 b / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r 0.2 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r 20% b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r 20% b / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r 20% b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g 0.2 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g 0.2 / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g 0.2 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g 20% / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g 20% / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g b / 0.2)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g b / 0.2)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g b / 0.2)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g b / 20%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g b / 20%)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g b / 20%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear 0.2 g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear 0.2 g b / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3 / 0.4) display-p3-linear 0.2 g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear 20% g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear 20% g b / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3 / 0.4) display-p3-linear 20% g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r 0.2 b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r 0.2 b / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3 / 0.4) display-p3-linear r 0.2 b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r 20% b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r 20% b / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3 / 0.4) display-p3-linear r 20% b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r g 0.2 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r g 0.2 / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3 / 0.4) display-p3-linear r g 0.2 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r g 20% / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r g 20% / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3 / 0.4) display-p3-linear r g 20% / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r g b / 0.2)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r g b / 0.2)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3 / 0.4) display-p3-linear r g b / 0.2)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r g b / 20%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r g b / 20%)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3 / 0.4) display-p3-linear r g b / 20%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 2 3 4)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 2 3 4)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 2 3 4)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 2 3 4 / 5)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 2 3 4 / 5)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 2 3 4 / 5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear -2 -3 -4)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear -2 -3 -4)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear -2 -3 -4)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear -2 -3 -4 / -5)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear -2 -3 -4 / -5)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear -2 -3 -4 / -5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 200% 300% 400%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 200% 300% 400%)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 200% 300% 400%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 200% 300% 400% / 500%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 200% 300% 400% / 500%)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear 200% 300% 400% / 500%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear -200% -300% -400%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear -200% -300% -400%)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear -200% -300% -400%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear -200% -300% -400% / -500%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear -200% -300% -400% / -500%)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear -200% -300% -400% / -500%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear g b r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear g b r)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear g b r)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear b alpha r / g)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear b alpha r / g)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear b alpha r / g)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r r r / r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r r r / r)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r r r / r)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear alpha alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear alpha alpha alpha / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear alpha alpha alpha / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear g b r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear g b r)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3 / 0.4) display-p3-linear g b r)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear b alpha r / g)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear b alpha r / g)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3 / 0.4) display-p3-linear b alpha r / g)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r r r / r)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r r r / r)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3 / 0.4) display-p3-linear r r r / r)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear alpha alpha alpha / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear alpha alpha alpha / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3 / 0.4) display-p3-linear alpha alpha alpha / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 1.7 1.5 1.3) display-p3-linear r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 1.7 1.5 1.3) display-p3-linear r g b)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 1.7 1.5 1.3) display-p3-linear r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 1.7 1.5 1.3) display-p3-linear r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 1.7 1.5 1.3) display-p3-linear r g b / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 1.7 1.5 1.3) display-p3-linear r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 1.7 1.5 1.3 / 140%) display-p3-linear r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 1.7 1.5 1.3 / 140%) display-p3-linear r g b)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 1.7 1.5 1.3) display-p3-linear r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 1.7 1.5 1.3 / 140%) display-p3-linear r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 1.7 1.5 1.3 / 140%) display-p3-linear r g b / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 1.7 1.5 1.3) display-p3-linear r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear -0.7 -0.5 -0.3) display-p3-linear r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear -0.7 -0.5 -0.3) display-p3-linear r g b)", {"format":"specifiedValue"}), "color(from color(display-p3-linear -0.7 -0.5 -0.3) display-p3-linear r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear -0.7 -0.5 -0.3) display-p3-linear r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear -0.7 -0.5 -0.3) display-p3-linear r g b / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3-linear -0.7 -0.5 -0.3) display-p3-linear r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear -0.7 -0.5 -0.3 / -40%) display-p3-linear r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear -0.7 -0.5 -0.3 / -40%) display-p3-linear r g b)", {"format":"specifiedValue"}), "color(from color(display-p3-linear -0.7 -0.5 -0.3 / 0) display-p3-linear r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear -0.7 -0.5 -0.3 / -40%) display-p3-linear r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear -0.7 -0.5 -0.3 / -40%) display-p3-linear r g b / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3-linear -0.7 -0.5 -0.3 / 0) display-p3-linear r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear calc(r) calc(g) calc(b))", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear calc(r) calc(g) calc(b))", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear calc(r) calc(g) calc(b))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear calc(r) calc(g) calc(b) / calc(alpha))", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear calc(r) calc(g) calc(b) / calc(alpha))", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3 / 0.4) display-p3-linear calc(r) calc(g) calc(b) / calc(alpha))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear none none none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear none none none)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear none none none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear none none none / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear none none none / none)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear none none none / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g none)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g none / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g none / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g none / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g b / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g b / none)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3) display-p3-linear r g b / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r g none / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r g none / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3 / 0.4) display-p3-linear r g none / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r g b / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / 40%) display-p3-linear r g b / none)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3 / 0.4) display-p3-linear r g b / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear none none none) display-p3-linear r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear none none none) display-p3-linear r g b)", {"format":"specifiedValue"}), "color(from color(display-p3-linear none none none) display-p3-linear r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear none none none / none) display-p3-linear r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear none none none / none) display-p3-linear r g b / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3-linear none none none / none) display-p3-linear r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 none 0.3) display-p3-linear r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 none 0.3) display-p3-linear r g b)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 none 0.3) display-p3-linear r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(display-p3-linear 0.7 0.5 0.3 / none) display-p3-linear r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(display-p3-linear 0.7 0.5 0.3 / none) display-p3-linear r g b / alpha)", {"format":"specifiedValue"}), "color(from color(display-p3-linear 0.7 0.5 0.3 / none) display-p3-linear r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from currentColor display-p3-linear r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from currentColor display-p3-linear r g b)", {"format":"specifiedValue"}), "color(from currentcolor display-p3-linear r g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color-mix(in display-p3-linear, color(display-p3-linear 0.7 0.5 0.3), color(display-p3-linear 0.7 0.5 0.3)) display-p3-linear r g b / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color-mix(in display-p3-linear, color(display-p3-linear 0.7 0.5 0.3), color(display-p3-linear 0.7 0.5 0.3)) display-p3-linear r g b / alpha)", {"format":"specifiedValue"}), "color(from color-mix(in display-p3-linear, color(display-p3-linear 0.7 0.5 0.3), color(display-p3-linear 0.7 0.5 0.3)) display-p3-linear r g b / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz 7 -20.5 100) xyz x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz x y z)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz 7 -20.5 100) xyz x y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz x y z / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz 7 -20.5 100 / 40%) xyz x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100 / 40%) xyz x y z)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100 / 0.4) xyz-d65 x y z)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz 7 -20.5 100 / 40%) xyz x y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100 / 40%) xyz x y z / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100 / 0.4) xyz-d65 x y z / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(from color(xyz 7 -20.5 100) xyz x y z) xyz x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(xyz 7 -20.5 100) xyz x y z) xyz x y z)", {"format":"specifiedValue"}), "color(from color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z) xyz-d65 x y z)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz 7 -20.5 100) xyz 0 0 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz 0 0 0)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100) xyz-d65 0 0 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz 7 -20.5 100) xyz 0 0 0 / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz 0 0 0 / 0)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100) xyz-d65 0 0 0 / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz 7 -20.5 100) xyz 0 y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz 0 y z / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100) xyz-d65 0 y z / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz 7 -20.5 100) xyz x 0 z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz x 0 z / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100) xyz-d65 x 0 z / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz 7 -20.5 100) xyz x y 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz x y 0 / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y 0 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz 7 -20.5 100) xyz x y z / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz x y z / 0)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz 7 -20.5 100 / 40%) xyz 0 y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100 / 40%) xyz 0 y z / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100 / 0.4) xyz-d65 0 y z / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz 7 -20.5 100 / 40%) xyz x 0 z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100 / 40%) xyz x 0 z / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100 / 0.4) xyz-d65 x 0 z / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz 7 -20.5 100 / 40%) xyz x y 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100 / 40%) xyz x y 0 / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100 / 0.4) xyz-d65 x y 0 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz 7 -20.5 100 / 40%) xyz x y z / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100 / 40%) xyz x y z / 0)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100 / 0.4) xyz-d65 x y z / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz 7 -20.5 100) xyz 0.2 y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz 0.2 y z / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100) xyz-d65 0.2 y z / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz 7 -20.5 100) xyz x 0.2 z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz x 0.2 z / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100) xyz-d65 x 0.2 z / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz 7 -20.5 100) xyz x y 0.2 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz x y 0.2 / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y 0.2 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz 7 -20.5 100) xyz x y z / 0.2)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz x y z / 0.2)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z / 0.2)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz 7 -20.5 100) xyz x y z / 20%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz x y z / 20%)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z / 20%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz 7 -20.5 100 / 40%) xyz 0.2 y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100 / 40%) xyz 0.2 y z / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100 / 0.4) xyz-d65 0.2 y z / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz 7 -20.5 100 / 40%) xyz x 0.2 z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100 / 40%) xyz x 0.2 z / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100 / 0.4) xyz-d65 x 0.2 z / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz 7 -20.5 100 / 40%) xyz x y 0.2 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100 / 40%) xyz x y 0.2 / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100 / 0.4) xyz-d65 x y 0.2 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz 7 -20.5 100 / 40%) xyz x y z / 0.2)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100 / 40%) xyz x y z / 0.2)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100 / 0.4) xyz-d65 x y z / 0.2)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz 7 -20.5 100) xyz y z x)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz y z x)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100) xyz-d65 y z x)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz 7 -20.5 100) xyz x x x / x)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz x x x / x)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100) xyz-d65 x x x / x)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz 7 -20.5 100 / 40%) xyz y z x)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100 / 40%) xyz y z x)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100 / 0.4) xyz-d65 y z x)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz 7 -20.5 100 / 40%) xyz x x x / x)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100 / 40%) xyz x x x / x)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100 / 0.4) xyz-d65 x x x / x)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz 7 -20.5 100) xyz calc(x) calc(y) calc(z))", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz calc(x) calc(y) calc(z))", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100) xyz-d65 calc(x) calc(y) calc(z))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz 7 -20.5 100 / 40%) xyz calc(x) calc(y) calc(z) / calc(alpha))", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100 / 40%) xyz calc(x) calc(y) calc(z) / calc(alpha))", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100 / 0.4) xyz-d65 calc(x) calc(y) calc(z) / calc(alpha))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz 7 -20.5 100) xyz none none none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz none none none)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100) xyz-d65 none none none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz 7 -20.5 100) xyz none none none / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz none none none / none)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100) xyz-d65 none none none / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz 7 -20.5 100) xyz x y none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz x y none)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz 7 -20.5 100) xyz x y none / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz x y none / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y none / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz 7 -20.5 100) xyz x y z / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100) xyz x y z / none)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz 7 -20.5 100 / 40%) xyz x y none / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100 / 40%) xyz x y none / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100 / 0.4) xyz-d65 x y none / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz 7 -20.5 100 / 40%) xyz x y z / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100 / 40%) xyz x y z / none)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100 / 0.4) xyz-d65 x y z / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz none none none) xyz x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz none none none) xyz x y z)", {"format":"specifiedValue"}), "color(from color(xyz-d65 none none none) xyz-d65 x y z)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz none none none / none) xyz x y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz none none none / none) xyz x y z / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d65 none none none / none) xyz-d65 x y z / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz 7 none 100) xyz x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 none 100) xyz x y z)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 none 100) xyz-d65 x y z)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz 7 -20.5 100 / none) xyz x y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz 7 -20.5 100 / none) xyz x y z / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100 / none) xyz-d65 x y z / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from currentColor xyz x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from currentColor xyz x y z)", {"format":"specifiedValue"}), "color(from currentcolor xyz-d65 x y z)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color-mix(in xyz, color(xyz 0.7 0.5 0.3), color(xyz 0.7 0.5 0.3)) xyz x y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color-mix(in xyz, color(xyz 0.7 0.5 0.3), color(xyz 0.7 0.5 0.3)) xyz x y z / alpha)", {"format":"specifiedValue"}), "color(from color-mix(in xyz-d65, color(xyz-d65 0.7 0.5 0.3), color(xyz-d65 0.7 0.5 0.3)) xyz-d65 x y z / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y z)", {"format":"specifiedValue"}), "color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y z)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y z / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y z / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x y z)", {"format":"specifiedValue"}), "color(from color(xyz-d50 7 -20.5 100 / 0.4) xyz-d50 x y z)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x y z / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d50 7 -20.5 100 / 0.4) xyz-d50 x y z / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y z) xyz-d50 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y z) xyz-d50 x y z)", {"format":"specifiedValue"}), "color(from color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y z) xyz-d50 x y z)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 0 0 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 0 0 0)", {"format":"specifiedValue"}), "color(from color(xyz-d50 7 -20.5 100) xyz-d50 0 0 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 0 0 0 / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 0 0 0 / 0)", {"format":"specifiedValue"}), "color(from color(xyz-d50 7 -20.5 100) xyz-d50 0 0 0 / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 0 y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 0 y z / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d50 7 -20.5 100) xyz-d50 0 y z / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 x 0 z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 x 0 z / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d50 7 -20.5 100) xyz-d50 x 0 z / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y 0 / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y 0 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y z / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y z / 0)", {"format":"specifiedValue"}), "color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y z / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 0 y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 0 y z / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d50 7 -20.5 100 / 0.4) xyz-d50 0 y z / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x 0 z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x 0 z / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d50 7 -20.5 100 / 0.4) xyz-d50 x 0 z / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x y 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x y 0 / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d50 7 -20.5 100 / 0.4) xyz-d50 x y 0 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x y z / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x y z / 0)", {"format":"specifiedValue"}), "color(from color(xyz-d50 7 -20.5 100 / 0.4) xyz-d50 x y z / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 0.2 y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 0.2 y z / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d50 7 -20.5 100) xyz-d50 0.2 y z / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 x 0.2 z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 x 0.2 z / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d50 7 -20.5 100) xyz-d50 x 0.2 z / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y 0.2 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y 0.2 / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y 0.2 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y z / 0.2)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y z / 0.2)", {"format":"specifiedValue"}), "color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y z / 0.2)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y z / 20%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y z / 20%)", {"format":"specifiedValue"}), "color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y z / 20%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 0.2 y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 0.2 y z / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d50 7 -20.5 100 / 0.4) xyz-d50 0.2 y z / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x 0.2 z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x 0.2 z / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d50 7 -20.5 100 / 0.4) xyz-d50 x 0.2 z / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x y 0.2 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x y 0.2 / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d50 7 -20.5 100 / 0.4) xyz-d50 x y 0.2 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x y z / 0.2)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x y z / 0.2)", {"format":"specifiedValue"}), "color(from color(xyz-d50 7 -20.5 100 / 0.4) xyz-d50 x y z / 0.2)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 y z x)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 y z x)", {"format":"specifiedValue"}), "color(from color(xyz-d50 7 -20.5 100) xyz-d50 y z x)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 x x x / x)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 x x x / x)", {"format":"specifiedValue"}), "color(from color(xyz-d50 7 -20.5 100) xyz-d50 x x x / x)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 y z x)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 y z x)", {"format":"specifiedValue"}), "color(from color(xyz-d50 7 -20.5 100 / 0.4) xyz-d50 y z x)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x x x / x)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x x x / x)", {"format":"specifiedValue"}), "color(from color(xyz-d50 7 -20.5 100 / 0.4) xyz-d50 x x x / x)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 calc(x) calc(y) calc(z))", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 calc(x) calc(y) calc(z))", {"format":"specifiedValue"}), "color(from color(xyz-d50 7 -20.5 100) xyz-d50 calc(x) calc(y) calc(z))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 calc(x) calc(y) calc(z) / calc(alpha))", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 calc(x) calc(y) calc(z) / calc(alpha))", {"format":"specifiedValue"}), "color(from color(xyz-d50 7 -20.5 100 / 0.4) xyz-d50 calc(x) calc(y) calc(z) / calc(alpha))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 none none none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 none none none)", {"format":"specifiedValue"}), "color(from color(xyz-d50 7 -20.5 100) xyz-d50 none none none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 none none none / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 none none none / none)", {"format":"specifiedValue"}), "color(from color(xyz-d50 7 -20.5 100) xyz-d50 none none none / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y none)", {"format":"specifiedValue"}), "color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y none / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y none / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y none / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y z / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y z / none)", {"format":"specifiedValue"}), "color(from color(xyz-d50 7 -20.5 100) xyz-d50 x y z / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x y none / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x y none / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d50 7 -20.5 100 / 0.4) xyz-d50 x y none / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x y z / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100 / 40%) xyz-d50 x y z / none)", {"format":"specifiedValue"}), "color(from color(xyz-d50 7 -20.5 100 / 0.4) xyz-d50 x y z / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d50 none none none) xyz-d50 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 none none none) xyz-d50 x y z)", {"format":"specifiedValue"}), "color(from color(xyz-d50 none none none) xyz-d50 x y z)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d50 none none none / none) xyz-d50 x y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 none none none / none) xyz-d50 x y z / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d50 none none none / none) xyz-d50 x y z / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d50 7 none 100) xyz-d50 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 none 100) xyz-d50 x y z)", {"format":"specifiedValue"}), "color(from color(xyz-d50 7 none 100) xyz-d50 x y z)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d50 7 -20.5 100 / none) xyz-d50 x y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d50 7 -20.5 100 / none) xyz-d50 x y z / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d50 7 -20.5 100 / none) xyz-d50 x y z / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from currentColor xyz-d50 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from currentColor xyz-d50 x y z)", {"format":"specifiedValue"}), "color(from currentcolor xyz-d50 x y z)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color-mix(in xyz-d50, color(xyz-d50 0.7 0.5 0.3), color(xyz-d50 0.7 0.5 0.3)) xyz-d50 x y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color-mix(in xyz-d50, color(xyz-d50 0.7 0.5 0.3), color(xyz-d50 0.7 0.5 0.3)) xyz-d50 x y z / alpha)", {"format":"specifiedValue"}), "color(from color-mix(in xyz-d50, color(xyz-d50 0.7 0.5 0.3), color(xyz-d50 0.7 0.5 0.3)) xyz-d50 x y z / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x y z)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100 / 0.4) xyz-d65 x y z)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x y z / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100 / 0.4) xyz-d65 x y z / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z) xyz-d65 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z) xyz-d65 x y z)", {"format":"specifiedValue"}), "color(from color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z) xyz-d65 x y z)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 0 0 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 0 0 0)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100) xyz-d65 0 0 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 0 0 0 / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 0 0 0 / 0)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100) xyz-d65 0 0 0 / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 0 y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 0 y z / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100) xyz-d65 0 y z / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 x 0 z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 x 0 z / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100) xyz-d65 x 0 z / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y 0 / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y 0 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z / 0)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 0 y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 0 y z / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100 / 0.4) xyz-d65 0 y z / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x 0 z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x 0 z / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100 / 0.4) xyz-d65 x 0 z / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x y 0 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x y 0 / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100 / 0.4) xyz-d65 x y 0 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x y z / 0)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x y z / 0)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100 / 0.4) xyz-d65 x y z / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 0.2 y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 0.2 y z / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100) xyz-d65 0.2 y z / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 x 0.2 z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 x 0.2 z / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100) xyz-d65 x 0.2 z / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y 0.2 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y 0.2 / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y 0.2 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z / 0.2)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z / 0.2)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z / 0.2)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z / 20%)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z / 20%)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z / 20%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 0.2 y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 0.2 y z / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100 / 0.4) xyz-d65 0.2 y z / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x 0.2 z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x 0.2 z / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100 / 0.4) xyz-d65 x 0.2 z / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x y 0.2 / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x y 0.2 / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100 / 0.4) xyz-d65 x y 0.2 / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x y z / 0.2)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x y z / 0.2)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100 / 0.4) xyz-d65 x y z / 0.2)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 y z x)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 y z x)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100) xyz-d65 y z x)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 x x x / x)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 x x x / x)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100) xyz-d65 x x x / x)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 y z x)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 y z x)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100 / 0.4) xyz-d65 y z x)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x x x / x)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x x x / x)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100 / 0.4) xyz-d65 x x x / x)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 calc(x) calc(y) calc(z))", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 calc(x) calc(y) calc(z))", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100) xyz-d65 calc(x) calc(y) calc(z))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 calc(x) calc(y) calc(z) / calc(alpha))", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 calc(x) calc(y) calc(z) / calc(alpha))", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100 / 0.4) xyz-d65 calc(x) calc(y) calc(z) / calc(alpha))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 none none none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 none none none)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100) xyz-d65 none none none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 none none none / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 none none none / none)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100) xyz-d65 none none none / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y none)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y none / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y none / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y none / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z / none)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100) xyz-d65 x y z / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x y none / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x y none / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100 / 0.4) xyz-d65 x y none / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x y z / none)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100 / 40%) xyz-d65 x y z / none)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100 / 0.4) xyz-d65 x y z / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d65 none none none) xyz-d65 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 none none none) xyz-d65 x y z)", {"format":"specifiedValue"}), "color(from color(xyz-d65 none none none) xyz-d65 x y z)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d65 none none none / none) xyz-d65 x y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 none none none / none) xyz-d65 x y z / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d65 none none none / none) xyz-d65 x y z / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d65 7 none 100) xyz-d65 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 none 100) xyz-d65 x y z)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 none 100) xyz-d65 x y z)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color(xyz-d65 7 -20.5 100 / none) xyz-d65 x y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color(xyz-d65 7 -20.5 100 / none) xyz-d65 x y z / alpha)", {"format":"specifiedValue"}), "color(from color(xyz-d65 7 -20.5 100 / none) xyz-d65 x y z / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from currentColor xyz-d65 x y z)", () => {
    assertFuzzyColor(assert, resolve("color(from currentColor xyz-d65 x y z)", {"format":"specifiedValue"}), "color(from currentcolor xyz-d65 x y z)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color(from color-mix(in xyz-d65, color(xyz-d65 0.7 0.5 0.3), color(xyz-d65 0.7 0.5 0.3)) xyz-d65 x y z / alpha)", () => {
    assertFuzzyColor(assert, resolve("color(from color-mix(in xyz-d65, color(xyz-d65 0.7 0.5 0.3), color(xyz-d65 0.7 0.5 0.3)) xyz-d65 x y z / alpha)", {"format":"specifiedValue"}), "color(from color-mix(in xyz-d65, color(xyz-d65 0.7 0.5 0.3), color(xyz-d65 0.7 0.5 0.3)) xyz-d65 x y z / alpha)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from var(--bg-color) r g b / 80%)", () => {
    assertFuzzyColor(assert, resolve("rgb(from var(--bg-color) r g b / 80%)", {"format":"specifiedValue"}), "rgb(from var(--bg-color) r g b / 80%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from var(--color) calc(l / 2) c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from var(--color) calc(l / 2) c h)", {"format":"specifiedValue"}), "lch(from var(--color) calc(l / 2) c h)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from var(--color) calc(r * .3 + g * .59 + b * .11) calc(r * .3 + g * .59 + b * .11) calc(r * .3 + g * .59 + b * .11))", () => {
    assertFuzzyColor(assert, resolve("rgb(from var(--color) calc(r * .3 + g * .59 + b * .11) calc(r * .3 + g * .59 + b * .11) calc(r * .3 + g * .59 + b * .11))", {"format":"specifiedValue"}), "rgb(from var(--color) calc(r * .3 + g * .59 + b * .11) calc(r * .3 + g * .59 + b * .11) calc(r * .3 + g * .59 + b * .11))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from var(--color) l 0 h)", () => {
    assertFuzzyColor(assert, resolve("lch(from var(--color) l 0 h)", {"format":"specifiedValue"}), "lch(from var(--color) l 0 h)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(from indianred 255 g b)", () => {
    assertFuzzyColor(assert, resolve("rgb(from indianred 255 g b)", {"format":"specifiedValue"}), "rgb(from indianred 255 g b)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(from var(--accent) calc(h + 180) s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from var(--accent) calc(h + 180) s l)", {"format":"specifiedValue"}), "hsl(from var(--accent) calc(h + 180) s l)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from var(--mycolor) l a b / 100%)", () => {
    assertFuzzyColor(assert, resolve("lab(from var(--mycolor) l a b / 100%)", {"format":"specifiedValue"}), "lab(from var(--mycolor) l a b / 100%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from var(--mycolor) l a b / calc(alpha * 0.8))", () => {
    assertFuzzyColor(assert, resolve("lab(from var(--mycolor) l a b / calc(alpha * 0.8))", {"format":"specifiedValue"}), "lab(from var(--mycolor) l a b / calc(alpha * 0.8))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lab(from var(--mycolor) l 0 0)", () => {
    assertFuzzyColor(assert, resolve("lab(from var(--mycolor) l 0 0)", {"format":"specifiedValue"}), "lab(from var(--mycolor) l 0 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from peru calc(l * 0.8) c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from peru calc(l * 0.8) c h)", {"format":"specifiedValue"}), "lch(from peru calc(0.8 * l) c h)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] LCH(from var(--accent) l c calc(h + 180))", () => {
    assertFuzzyColor(assert, resolve("LCH(from var(--accent) l c calc(h + 180))", {"format":"specifiedValue"}), "LCH(from var(--accent) l c calc(h + 180))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from var(--mycolor) l 0 h)", () => {
    assertFuzzyColor(assert, resolve("lch(from var(--mycolor) l 0 h)", {"format":"specifiedValue"}), "lch(from var(--mycolor) l 0 h)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] var(--mygray)", () => {
    assertFuzzyColor(assert, resolve("var(--mygray)", {"format":"specifiedValue"}), "var(--mygray)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] lch(from var(--mygray) l 30 h)", () => {
    assertFuzzyColor(assert, resolve("lch(from var(--mygray) l 30 h)", {"format":"specifiedValue"}), "lch(from var(--mygray) l 30 h)", FUZZY_EPSILON);
  });
});
