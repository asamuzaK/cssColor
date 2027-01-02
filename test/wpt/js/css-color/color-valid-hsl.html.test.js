/**
 * Auto-generated from WPT css/css-color/parsing/
 */
import { assert, describe, it } from 'vitest';
import { resolve } from '../../../../src/index.js';
import { assertFuzzyColor, FUZZY_EPSILON } from '../../../resource/helper.mjs';

describe('WPT (css-color): color-valid-hsl.html', () => {
  it("[fuzzy_test_valid_color] hsl(120 30% 50%)", () => {
    assertFuzzyColor(assert, resolve("hsl(120 30% 50%)", {"format":"specifiedValue"}), "rgb(89, 166, 89)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(120 30% 50% / 0.5)", () => {
    assertFuzzyColor(assert, resolve("hsl(120 30% 50% / 0.5)", {"format":"specifiedValue"}), "rgba(89, 166, 89, 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(none none none)", () => {
    assertFuzzyColor(assert, resolve("hsl(none none none)", {"format":"specifiedValue"}), "hsl(none none none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(0 0% 0%)", () => {
    assertFuzzyColor(assert, resolve("hsl(0 0% 0%)", {"format":"specifiedValue"}), "rgb(0, 0, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(none none none / none)", () => {
    assertFuzzyColor(assert, resolve("hsl(none none none / none)", {"format":"specifiedValue"}), "hsl(none none none / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(0 0% 0% / 0)", () => {
    assertFuzzyColor(assert, resolve("hsl(0 0% 0% / 0)", {"format":"specifiedValue"}), "rgba(0, 0, 0, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(none none none)", () => {
    assertFuzzyColor(assert, resolve("hsla(none none none)", {"format":"specifiedValue"}), "hsl(none none none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(0 0% 0%)", () => {
    assertFuzzyColor(assert, resolve("hsla(0 0% 0%)", {"format":"specifiedValue"}), "rgb(0, 0, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(none none none / none)", () => {
    assertFuzzyColor(assert, resolve("hsla(none none none / none)", {"format":"specifiedValue"}), "hsl(none none none / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(0 0% 0% / 0)", () => {
    assertFuzzyColor(assert, resolve("hsla(0 0% 0% / 0)", {"format":"specifiedValue"}), "rgba(0, 0, 0, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(120 none none)", () => {
    assertFuzzyColor(assert, resolve("hsl(120 none none)", {"format":"specifiedValue"}), "hsl(120 none none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(120 0% 0%)", () => {
    assertFuzzyColor(assert, resolve("hsl(120 0% 0%)", {"format":"specifiedValue"}), "rgb(0, 0, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(120 80% none)", () => {
    assertFuzzyColor(assert, resolve("hsl(120 80% none)", {"format":"specifiedValue"}), "hsl(120 80% none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(120 80% 0%)", () => {
    assertFuzzyColor(assert, resolve("hsl(120 80% 0%)", {"format":"specifiedValue"}), "rgb(0, 0, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(120 none 50%)", () => {
    assertFuzzyColor(assert, resolve("hsl(120 none 50%)", {"format":"specifiedValue"}), "hsl(120 none 50%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(120 0% 50%)", () => {
    assertFuzzyColor(assert, resolve("hsl(120 0% 50%)", {"format":"specifiedValue"}), "rgb(128, 128, 128)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(120 100% 50% / none)", () => {
    assertFuzzyColor(assert, resolve("hsl(120 100% 50% / none)", {"format":"specifiedValue"}), "hsl(120 100% 50% / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(120 100% 50% / 0)", () => {
    assertFuzzyColor(assert, resolve("hsl(120 100% 50% / 0)", {"format":"specifiedValue"}), "rgba(0, 255, 0, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(none 100% 50%)", () => {
    assertFuzzyColor(assert, resolve("hsl(none 100% 50%)", {"format":"specifiedValue"}), "hsl(none 100% 50%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(0 100% 50%)", () => {
    assertFuzzyColor(assert, resolve("hsl(0 100% 50%)", {"format":"specifiedValue"}), "rgb(255, 0, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(120 30 50)", () => {
    assertFuzzyColor(assert, resolve("hsl(120 30 50)", {"format":"specifiedValue"}), "rgb(89, 166, 89)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(120 30 50 / 0.5)", () => {
    assertFuzzyColor(assert, resolve("hsl(120 30 50 / 0.5)", {"format":"specifiedValue"}), "rgba(89, 166, 89, 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(120 30% 50)", () => {
    assertFuzzyColor(assert, resolve("hsl(120 30% 50)", {"format":"specifiedValue"}), "rgb(89, 166, 89)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(120 30% 50 / 0.5)", () => {
    assertFuzzyColor(assert, resolve("hsl(120 30% 50 / 0.5)", {"format":"specifiedValue"}), "rgba(89, 166, 89, 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(120 30 50%)", () => {
    assertFuzzyColor(assert, resolve("hsl(120 30 50%)", {"format":"specifiedValue"}), "rgb(89, 166, 89)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(120 30 50% / 0.5)", () => {
    assertFuzzyColor(assert, resolve("hsl(120 30 50% / 0.5)", {"format":"specifiedValue"}), "rgba(89, 166, 89, 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(120 none 50)", () => {
    assertFuzzyColor(assert, resolve("hsl(120 none 50)", {"format":"specifiedValue"}), "hsl(120 none 50%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(120 none 50 / 0.5)", () => {
    assertFuzzyColor(assert, resolve("hsl(120 none 50 / 0.5)", {"format":"specifiedValue"}), "hsl(120 none 50% / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(120 30 none)", () => {
    assertFuzzyColor(assert, resolve("hsl(120 30 none)", {"format":"specifiedValue"}), "hsl(120 30% none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(120 30 none / 0.5)", () => {
    assertFuzzyColor(assert, resolve("hsl(120 30 none / 0.5)", {"format":"specifiedValue"}), "hsl(120 30% none / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(120 30 50 / none)", () => {
    assertFuzzyColor(assert, resolve("hsl(120 30 50 / none)", {"format":"specifiedValue"}), "hsl(120 30% 50% / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(0 -50% 40%)", () => {
    assertFuzzyColor(assert, resolve("hsl(0 -50% 40%)", {"format":"specifiedValue"}), "rgb(102, 102, 102)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(30 -50% 60)", () => {
    assertFuzzyColor(assert, resolve("hsl(30 -50% 60)", {"format":"specifiedValue"}), "rgb(153, 153, 153)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(0 -50 40%)", () => {
    assertFuzzyColor(assert, resolve("hsl(0 -50 40%)", {"format":"specifiedValue"}), "rgb(102, 102, 102)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(30 -50 60)", () => {
    assertFuzzyColor(assert, resolve("hsl(30 -50 60)", {"format":"specifiedValue"}), "rgb(153, 153, 153)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(calc(infinity) 100% 50%)", () => {
    assertFuzzyColor(assert, resolve("hsl(calc(infinity) 100% 50%)", {"format":"specifiedValue"}), "rgb(255, 0, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(calc(-infinity) 100% 50%)", () => {
    assertFuzzyColor(assert, resolve("hsl(calc(-infinity) 100% 50%)", {"format":"specifiedValue"}), "rgb(255, 0, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(calc(0 / 0) 100% 50%)", () => {
    assertFuzzyColor(assert, resolve("hsl(calc(0 / 0) 100% 50%)", {"format":"specifiedValue"}), "rgb(255, 0, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(90 50% 50% / calc(infinity))", () => {
    assertFuzzyColor(assert, resolve("hsl(90 50% 50% / calc(infinity))", {"format":"specifiedValue"}), "rgb(128, 191, 64)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(90 50% 50% / calc(-infinity))", () => {
    assertFuzzyColor(assert, resolve("hsl(90 50% 50% / calc(-infinity))", {"format":"specifiedValue"}), "rgba(128, 191, 64, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(90 50% 50% / calc(0 / 0))", () => {
    assertFuzzyColor(assert, resolve("hsl(90 50% 50% / calc(0 / 0))", {"format":"specifiedValue"}), "rgba(128, 191, 64, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(90 50% 50% / calc(NaN))", () => {
    assertFuzzyColor(assert, resolve("hsl(90 50% 50% / calc(NaN))", {"format":"specifiedValue"}), "rgba(128, 191, 64, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(calc(50deg + (sign(1em - 10px) * 10deg)), 0%, 0%, 50%)", () => {
    assertFuzzyColor(assert, resolve("hsl(calc(50deg + (sign(1em - 10px) * 10deg)), 0%, 0%, 50%)", {"format":"specifiedValue"}), "hsl(calc(50deg + (10deg * sign(1em - 10px))) 0 0 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(calc(50deg + (sign(1em - 10px) * 10deg)), 0%, 0%, 50%)", () => {
    assertFuzzyColor(assert, resolve("hsla(calc(50deg + (sign(1em - 10px) * 10deg)), 0%, 0%, 50%)", {"format":"specifiedValue"}), "hsl(calc(50deg + (10deg * sign(1em - 10px))) 0 0 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(calc(50 + (sign(1em - 10px) * 10)), 0%, 0%, 50%)", () => {
    assertFuzzyColor(assert, resolve("hsl(calc(50 + (sign(1em - 10px) * 10)), 0%, 0%, 50%)", {"format":"specifiedValue"}), "hsl(calc(50 + (10 * sign(1em - 10px))) 0 0 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(calc(50 + (sign(1em - 10px) * 10)), 0%, 0%, 50%)", () => {
    assertFuzzyColor(assert, resolve("hsla(calc(50 + (sign(1em - 10px) * 10)), 0%, 0%, 50%)", {"format":"specifiedValue"}), "hsl(calc(50 + (10 * sign(1em - 10px))) 0 0 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(0deg, 0%, 0%, calc(50% + (sign(1em - 10px) * 10%)))", () => {
    assertFuzzyColor(assert, resolve("hsl(0deg, 0%, 0%, calc(50% + (sign(1em - 10px) * 10%)))", {"format":"specifiedValue"}), "hsl(0 0 0 / calc(50% + (10% * sign(1em - 10px))))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(0deg, 0%, 0%, calc(50% + (sign(1em - 10px) * 10%)))", () => {
    assertFuzzyColor(assert, resolve("hsla(0deg, 0%, 0%, calc(50% + (sign(1em - 10px) * 10%)))", {"format":"specifiedValue"}), "hsl(0 0 0 / calc(50% + (10% * sign(1em - 10px))))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(0, 0%, 0%, calc(50% + (sign(1em - 10px) * 10%)))", () => {
    assertFuzzyColor(assert, resolve("hsl(0, 0%, 0%, calc(50% + (sign(1em - 10px) * 10%)))", {"format":"specifiedValue"}), "hsl(0 0 0 / calc(50% + (10% * sign(1em - 10px))))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(0, 0%, 0%, calc(50% + (sign(1em - 10px) * 10%)))", () => {
    assertFuzzyColor(assert, resolve("hsla(0, 0%, 0%, calc(50% + (sign(1em - 10px) * 10%)))", {"format":"specifiedValue"}), "hsl(0 0 0 / calc(50% + (10% * sign(1em - 10px))))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(calc(50deg + (sign(1em - 10px) * 10deg)) 0% 0% / 50%)", () => {
    assertFuzzyColor(assert, resolve("hsl(calc(50deg + (sign(1em - 10px) * 10deg)) 0% 0% / 50%)", {"format":"specifiedValue"}), "hsl(calc(50deg + (10deg * sign(1em - 10px))) 0 0 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(calc(50deg + (sign(1em - 10px) * 10deg)) 0% 0% / 50%)", () => {
    assertFuzzyColor(assert, resolve("hsla(calc(50deg + (sign(1em - 10px) * 10deg)) 0% 0% / 50%)", {"format":"specifiedValue"}), "hsl(calc(50deg + (10deg * sign(1em - 10px))) 0 0 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(calc(50 + (sign(1em - 10px) * 10)) 0 0 / 0.5)", () => {
    assertFuzzyColor(assert, resolve("hsl(calc(50 + (sign(1em - 10px) * 10)) 0 0 / 0.5)", {"format":"specifiedValue"}), "hsl(calc(50 + (10 * sign(1em - 10px))) 0 0 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(calc(50 + (sign(1em - 10px) * 10)) 0 0 / 0.5)", () => {
    assertFuzzyColor(assert, resolve("hsla(calc(50 + (sign(1em - 10px) * 10)) 0 0 / 0.5)", {"format":"specifiedValue"}), "hsl(calc(50 + (10 * sign(1em - 10px))) 0 0 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(0deg 0% 0% / calc(50% + (sign(1em - 10px) * 10%)))", () => {
    assertFuzzyColor(assert, resolve("hsl(0deg 0% 0% / calc(50% + (sign(1em - 10px) * 10%)))", {"format":"specifiedValue"}), "hsl(0 0 0 / calc(50% + (10% * sign(1em - 10px))))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(0deg 0% 0% / calc(50% + (sign(1em - 10px) * 10%)))", () => {
    assertFuzzyColor(assert, resolve("hsla(0deg 0% 0% / calc(50% + (sign(1em - 10px) * 10%)))", {"format":"specifiedValue"}), "hsl(0 0 0 / calc(50% + (10% * sign(1em - 10px))))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsl(0 0 0 / calc(0.75 + (sign(1em - 10px) * 0.1)))", () => {
    assertFuzzyColor(assert, resolve("hsl(0 0 0 / calc(0.75 + (sign(1em - 10px) * 0.1)))", {"format":"specifiedValue"}), "hsl(0 0 0 / calc(0.75 + (0.1 * sign(1em - 10px))))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(0 0 0 / calc(0.75 + (sign(1em - 10px) * 0.1)))", () => {
    assertFuzzyColor(assert, resolve("hsla(0 0 0 / calc(0.75 + (sign(1em - 10px) * 0.1)))", {"format":"specifiedValue"}), "hsl(0 0 0 / calc(0.75 + (0.1 * sign(1em - 10px))))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(calc(50deg + (sign(1em - 10px) * 10deg)) -100 300 / 0.5)", () => {
    assertFuzzyColor(assert, resolve("hsla(calc(50deg + (sign(1em - 10px) * 10deg)) -100 300 / 0.5)", {"format":"specifiedValue"}), "hsl(calc(50deg + (10deg * sign(1em - 10px))) 0 300 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hsla(calc(50deg + (sign(1em - 10px) * 10deg)) -100% 300% / 0.5)", () => {
    assertFuzzyColor(assert, resolve("hsla(calc(50deg + (sign(1em - 10px) * 10deg)) -100% 300% / 0.5)", {"format":"specifiedValue"}), "hsl(calc(50deg + (10deg * sign(1em - 10px))) 0 300 / 0.5)", FUZZY_EPSILON);
  });
});
