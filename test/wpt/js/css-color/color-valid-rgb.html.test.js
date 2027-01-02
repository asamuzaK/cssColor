/**
 * Auto-generated from WPT css/css-color/parsing/
 */
import { assert, describe, it } from 'vitest';
import { resolve } from '../../../../src/index.js';
import { assertFuzzyColor, FUZZY_EPSILON } from '../../../resource/helper.mjs';

describe('WPT (css-color): color-valid-rgb.html', () => {
  it("[fuzzy_test_valid_color] rgb(none none none)", () => {
    assertFuzzyColor(assert, resolve("rgb(none none none)", {"format":"specifiedValue"}), "color(srgb none none none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(none none none / none)", () => {
    assertFuzzyColor(assert, resolve("rgb(none none none / none)", {"format":"specifiedValue"}), "color(srgb none none none / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(128 none none)", () => {
    assertFuzzyColor(assert, resolve("rgb(128 none none)", {"format":"specifiedValue"}), "color(srgb 0.50196078 none none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(128 none none / none)", () => {
    assertFuzzyColor(assert, resolve("rgb(128 none none / none)", {"format":"specifiedValue"}), "color(srgb 0.50196078 none none / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(none none none / .5)", () => {
    assertFuzzyColor(assert, resolve("rgb(none none none / .5)", {"format":"specifiedValue"}), "color(srgb none none none / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(20% none none)", () => {
    assertFuzzyColor(assert, resolve("rgb(20% none none)", {"format":"specifiedValue"}), "color(srgb 0.2 none none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(20% none none / none)", () => {
    assertFuzzyColor(assert, resolve("rgb(20% none none / none)", {"format":"specifiedValue"}), "color(srgb 0.2 none none / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(none none none / 50%)", () => {
    assertFuzzyColor(assert, resolve("rgb(none none none / 50%)", {"format":"specifiedValue"}), "color(srgb none none none / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(none none none)", () => {
    assertFuzzyColor(assert, resolve("rgba(none none none)", {"format":"specifiedValue"}), "color(srgb none none none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(none none none / none)", () => {
    assertFuzzyColor(assert, resolve("rgba(none none none / none)", {"format":"specifiedValue"}), "color(srgb none none none / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(128 none none)", () => {
    assertFuzzyColor(assert, resolve("rgba(128 none none)", {"format":"specifiedValue"}), "color(srgb 0.50196078 none none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(128 none none / none)", () => {
    assertFuzzyColor(assert, resolve("rgba(128 none none / none)", {"format":"specifiedValue"}), "color(srgb 0.501961 none none / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(none none none / .5)", () => {
    assertFuzzyColor(assert, resolve("rgba(none none none / .5)", {"format":"specifiedValue"}), "color(srgb none none none / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(20% none none)", () => {
    assertFuzzyColor(assert, resolve("rgba(20% none none)", {"format":"specifiedValue"}), "color(srgb 0.2 none none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(20% none none / none)", () => {
    assertFuzzyColor(assert, resolve("rgba(20% none none / none)", {"format":"specifiedValue"}), "color(srgb 0.2 none none / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(none none none / 50%)", () => {
    assertFuzzyColor(assert, resolve("rgba(none none none / 50%)", {"format":"specifiedValue"}), "color(srgb none none none / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(-2 3 4)", () => {
    assertFuzzyColor(assert, resolve("rgb(-2 3 4)", {"format":"specifiedValue"}), "rgb(0, 3, 4)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(-20% 20% 40%)", () => {
    assertFuzzyColor(assert, resolve("rgb(-20% 20% 40%)", {"format":"specifiedValue"}), "rgb(0, 51, 102)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(257 30 40)", () => {
    assertFuzzyColor(assert, resolve("rgb(257 30 40)", {"format":"specifiedValue"}), "rgb(255, 30, 40)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(250% 20% 40%)", () => {
    assertFuzzyColor(assert, resolve("rgb(250% 20% 40%)", {"format":"specifiedValue"}), "rgb(255, 51, 102)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(-2 3 4)", () => {
    assertFuzzyColor(assert, resolve("rgba(-2 3 4)", {"format":"specifiedValue"}), "rgb(0, 3, 4)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(-20% 20% 40%)", () => {
    assertFuzzyColor(assert, resolve("rgba(-20% 20% 40%)", {"format":"specifiedValue"}), "rgb(0, 51, 102)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(257 30 40)", () => {
    assertFuzzyColor(assert, resolve("rgba(257 30 40)", {"format":"specifiedValue"}), "rgb(255, 30, 40)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(250% 20% 40%)", () => {
    assertFuzzyColor(assert, resolve("rgba(250% 20% 40%)", {"format":"specifiedValue"}), "rgb(255, 51, 102)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(-2 3 4 / .5)", () => {
    assertFuzzyColor(assert, resolve("rgba(-2 3 4 / .5)", {"format":"specifiedValue"}), "rgba(0, 3, 4, 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(-20% 20% 40% / 50%)", () => {
    assertFuzzyColor(assert, resolve("rgba(-20% 20% 40% / 50%)", {"format":"specifiedValue"}), "rgba(0, 51, 102, 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(257 30 40 / 50%)", () => {
    assertFuzzyColor(assert, resolve("rgba(257 30 40 / 50%)", {"format":"specifiedValue"}), "rgba(255, 30, 40, 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(250% 20% 40% / .5)", () => {
    assertFuzzyColor(assert, resolve("rgba(250% 20% 40% / .5)", {"format":"specifiedValue"}), "rgba(255, 51, 102, 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(250% 51 40%)", () => {
    assertFuzzyColor(assert, resolve("rgb(250% 51 40%)", {"format":"specifiedValue"}), "rgb(255, 51, 102)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(255 20% 102)", () => {
    assertFuzzyColor(assert, resolve("rgb(255 20% 102)", {"format":"specifiedValue"}), "rgb(255, 51, 102)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(500, 0, 0)", () => {
    assertFuzzyColor(assert, resolve("rgb(500, 0, 0)", {"format":"specifiedValue"}), "rgb(255, 0, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(-500, 64, 128)", () => {
    assertFuzzyColor(assert, resolve("rgb(-500, 64, 128)", {"format":"specifiedValue"}), "rgb(0, 64, 128)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(calc(infinity), 0, 0)", () => {
    assertFuzzyColor(assert, resolve("rgb(calc(infinity), 0, 0)", {"format":"specifiedValue"}), "rgb(255, 0, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(0, calc(infinity), 0)", () => {
    assertFuzzyColor(assert, resolve("rgb(0, calc(infinity), 0)", {"format":"specifiedValue"}), "rgb(0, 255, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(0, 0, calc(infinity))", () => {
    assertFuzzyColor(assert, resolve("rgb(0, 0, calc(infinity))", {"format":"specifiedValue"}), "rgb(0, 0, 255)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(0, 0, 0, calc(infinity))", () => {
    assertFuzzyColor(assert, resolve("rgba(0, 0, 0, calc(infinity))", {"format":"specifiedValue"}), "rgb(0, 0, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(calc(-infinity), 0, 0)", () => {
    assertFuzzyColor(assert, resolve("rgb(calc(-infinity), 0, 0)", {"format":"specifiedValue"}), "rgb(0, 0, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(0, calc(-infinity), 0)", () => {
    assertFuzzyColor(assert, resolve("rgb(0, calc(-infinity), 0)", {"format":"specifiedValue"}), "rgb(0, 0, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(0, 0, calc(-infinity))", () => {
    assertFuzzyColor(assert, resolve("rgb(0, 0, calc(-infinity))", {"format":"specifiedValue"}), "rgb(0, 0, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(0, 0, 0, calc(-infinity))", () => {
    assertFuzzyColor(assert, resolve("rgba(0, 0, 0, calc(-infinity))", {"format":"specifiedValue"}), "rgba(0, 0, 0, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(calc(NaN), 0, 0)", () => {
    assertFuzzyColor(assert, resolve("rgb(calc(NaN), 0, 0)", {"format":"specifiedValue"}), "rgb(0, 0, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(0, calc(NaN), 0)", () => {
    assertFuzzyColor(assert, resolve("rgb(0, calc(NaN), 0)", {"format":"specifiedValue"}), "rgb(0, 0, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(0, 0, calc(NaN))", () => {
    assertFuzzyColor(assert, resolve("rgb(0, 0, calc(NaN))", {"format":"specifiedValue"}), "rgb(0, 0, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(0, 0, 0, calc(NaN))", () => {
    assertFuzzyColor(assert, resolve("rgba(0, 0, 0, calc(NaN))", {"format":"specifiedValue"}), "rgba(0, 0, 0, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(calc(0 / 0), 0, 0)", () => {
    assertFuzzyColor(assert, resolve("rgb(calc(0 / 0), 0, 0)", {"format":"specifiedValue"}), "rgb(0, 0, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(0, calc(0 / 0), 0)", () => {
    assertFuzzyColor(assert, resolve("rgb(0, calc(0 / 0), 0)", {"format":"specifiedValue"}), "rgb(0, 0, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(0, 0, calc(0 / 0))", () => {
    assertFuzzyColor(assert, resolve("rgb(0, 0, calc(0 / 0))", {"format":"specifiedValue"}), "rgb(0, 0, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(0, 0, 0, calc(0 / 0))", () => {
    assertFuzzyColor(assert, resolve("rgba(0, 0, 0, calc(0 / 0))", {"format":"specifiedValue"}), "rgba(0, 0, 0, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(calc(50% + (sign(1em - 10px) * 10%)), 0%, 0%, 50%)", () => {
    assertFuzzyColor(assert, resolve("rgb(calc(50% + (sign(1em - 10px) * 10%)), 0%, 0%, 50%)", {"format":"specifiedValue"}), "rgb(calc(50% + (10% * sign(1em - 10px))) 0 0 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(calc(50% + (sign(1em - 10px) * 10%)), 0%, 0%, 50%)", () => {
    assertFuzzyColor(assert, resolve("rgba(calc(50% + (sign(1em - 10px) * 10%)), 0%, 0%, 50%)", {"format":"specifiedValue"}), "rgb(calc(50% + (10% * sign(1em - 10px))) 0 0 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(calc(50 + (sign(1em - 10px) * 10)), 0, 0, 0.5)", () => {
    assertFuzzyColor(assert, resolve("rgb(calc(50 + (sign(1em - 10px) * 10)), 0, 0, 0.5)", {"format":"specifiedValue"}), "rgb(calc(50 + (10 * sign(1em - 10px))) 0 0 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(calc(50 + (sign(1em - 10px) * 10)), 0, 0, 0.5)", () => {
    assertFuzzyColor(assert, resolve("rgba(calc(50 + (sign(1em - 10px) * 10)), 0, 0, 0.5)", {"format":"specifiedValue"}), "rgb(calc(50 + (10 * sign(1em - 10px))) 0 0 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(0%, 0%, 0%, calc(50% + (sign(1em - 10px) * 10%)))", () => {
    assertFuzzyColor(assert, resolve("rgb(0%, 0%, 0%, calc(50% + (sign(1em - 10px) * 10%)))", {"format":"specifiedValue"}), "rgb(0 0 0 / calc(50% + (10% * sign(1em - 10px))))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(0%, 0%, 0%, calc(50% + (sign(1em - 10px) * 10%)))", () => {
    assertFuzzyColor(assert, resolve("rgba(0%, 0%, 0%, calc(50% + (sign(1em - 10px) * 10%)))", {"format":"specifiedValue"}), "rgb(0 0 0 / calc(50% + (10% * sign(1em - 10px))))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(0, 0, 0, calc(0.75 + (sign(1em - 10px) * 0.1)))", () => {
    assertFuzzyColor(assert, resolve("rgb(0, 0, 0, calc(0.75 + (sign(1em - 10px) * 0.1)))", {"format":"specifiedValue"}), "rgb(0 0 0 / calc(0.75 + (0.1 * sign(1em - 10px))))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(0, 0, 0, calc(0.75 + (sign(1em - 10px) * 0.1)))", () => {
    assertFuzzyColor(assert, resolve("rgba(0, 0, 0, calc(0.75 + (sign(1em - 10px) * 0.1)))", {"format":"specifiedValue"}), "rgb(0 0 0 / calc(0.75 + (0.1 * sign(1em - 10px))))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(calc(50% + (sign(1em - 10px) * 10%)) 0% 0% / 50%)", () => {
    assertFuzzyColor(assert, resolve("rgb(calc(50% + (sign(1em - 10px) * 10%)) 0% 0% / 50%)", {"format":"specifiedValue"}), "rgb(calc(50% + (10% * sign(1em - 10px))) 0 0 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(calc(50% + (sign(1em - 10px) * 10%)) 0% 0% / 50%)", () => {
    assertFuzzyColor(assert, resolve("rgba(calc(50% + (sign(1em - 10px) * 10%)) 0% 0% / 50%)", {"format":"specifiedValue"}), "rgb(calc(50% + (10% * sign(1em - 10px))) 0 0 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(calc(50 + (sign(1em - 10px) * 10)) 0 0 / 0.5)", () => {
    assertFuzzyColor(assert, resolve("rgb(calc(50 + (sign(1em - 10px) * 10)) 0 0 / 0.5)", {"format":"specifiedValue"}), "rgb(calc(50 + (10 * sign(1em - 10px))) 0 0 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(calc(50 + (sign(1em - 10px) * 10)) 0 0 / 0.5)", () => {
    assertFuzzyColor(assert, resolve("rgba(calc(50 + (sign(1em - 10px) * 10)) 0 0 / 0.5)", {"format":"specifiedValue"}), "rgb(calc(50 + (10 * sign(1em - 10px))) 0 0 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(0% 0% 0% / calc(50% + (sign(1em - 10px) * 10%)))", () => {
    assertFuzzyColor(assert, resolve("rgb(0% 0% 0% / calc(50% + (sign(1em - 10px) * 10%)))", {"format":"specifiedValue"}), "rgb(0 0 0 / calc(50% + (10% * sign(1em - 10px))))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(0% 0% 0% / calc(50% + (sign(1em - 10px) * 10%)))", () => {
    assertFuzzyColor(assert, resolve("rgba(0% 0% 0% / calc(50% + (sign(1em - 10px) * 10%)))", {"format":"specifiedValue"}), "rgb(0 0 0 / calc(50% + (10% * sign(1em - 10px))))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgb(0 0 0 / calc(0.75 + (sign(1em - 10px) * 0.1)))", () => {
    assertFuzzyColor(assert, resolve("rgb(0 0 0 / calc(0.75 + (sign(1em - 10px) * 0.1)))", {"format":"specifiedValue"}), "rgb(0 0 0 / calc(0.75 + (0.1 * sign(1em - 10px))))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(0 0 0 / calc(0.75 + (sign(1em - 10px) * 0.1)))", () => {
    assertFuzzyColor(assert, resolve("rgba(0 0 0 / calc(0.75 + (sign(1em - 10px) * 0.1)))", {"format":"specifiedValue"}), "rgb(0 0 0 / calc(0.75 + (0.1 * sign(1em - 10px))))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(calc(50% + (sign(1em - 10px) * 10%)) 0 0% / 0.5)", () => {
    assertFuzzyColor(assert, resolve("rgba(calc(50% + (sign(1em - 10px) * 10%)) 0 0% / 0.5)", {"format":"specifiedValue"}), "rgb(calc(50% + (10% * sign(1em - 10px))) 0 0 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(0% 0 0% / calc(0.75 + (sign(1em - 10px) * 0.1)))", () => {
    assertFuzzyColor(assert, resolve("rgba(0% 0 0% / calc(0.75 + (sign(1em - 10px) * 0.1)))", {"format":"specifiedValue"}), "rgb(0 0 0 / calc(0.75 + (0.1 * sign(1em - 10px))))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(calc(50 + (sign(1em - 10px) * 10)) 400 -400 / 0.5)", () => {
    assertFuzzyColor(assert, resolve("rgba(calc(50 + (sign(1em - 10px) * 10)) 400 -400 / 0.5)", {"format":"specifiedValue"}), "rgb(calc(50 + (10 * sign(1em - 10px))) 255 0 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(calc(50% + (sign(1em - 10px) * 10%)) 400% -400% / 0.5)", () => {
    assertFuzzyColor(assert, resolve("rgba(calc(50% + (sign(1em - 10px) * 10%)) 400% -400% / 0.5)", {"format":"specifiedValue"}), "rgb(calc(50% + (10% * sign(1em - 10px))) 255 0 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(calc(50 + (sign(1em - 10px) * 10)), 400, -400, 0.5)", () => {
    assertFuzzyColor(assert, resolve("rgba(calc(50 + (sign(1em - 10px) * 10)), 400, -400, 0.5)", {"format":"specifiedValue"}), "rgb(calc(50 + (10 * sign(1em - 10px))) 255 0 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] rgba(calc(50% + (sign(1em - 10px) * 10%)), 400%, -400%, 0.5)", () => {
    assertFuzzyColor(assert, resolve("rgba(calc(50% + (sign(1em - 10px) * 10%)), 400%, -400%, 0.5)", {"format":"specifiedValue"}), "rgb(calc(50% + (10% * sign(1em - 10px))) 255 0 / 0.5)", FUZZY_EPSILON);
  });
});
