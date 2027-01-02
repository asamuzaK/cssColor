/**
 * Auto-generated from WPT css/css-color/parsing/
 */
import { assert, describe, it } from 'vitest';
import { resolve } from '../../../../src/index.js';
import { assertFuzzyColor, FUZZY_EPSILON } from '../../../resource/helper.mjs';

describe('WPT (css-color): color-valid-hwb.html', () => {
  it("[fuzzy_test_valid_color] hwb(120 30% 50%)", () => {
    assertFuzzyColor(assert, resolve("hwb(120 30% 50%)", {"format":"specifiedValue"}), "rgb(77, 128, 77)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(120 30% 50% / 0.5)", () => {
    assertFuzzyColor(assert, resolve("hwb(120 30% 50% / 0.5)", {"format":"specifiedValue"}), "rgba(77, 128, 77, 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(none none none)", () => {
    assertFuzzyColor(assert, resolve("hwb(none none none)", {"format":"specifiedValue"}), "hwb(none none none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(0 0% 0%)", () => {
    assertFuzzyColor(assert, resolve("hwb(0 0% 0%)", {"format":"specifiedValue"}), "rgb(255, 0, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(none none none / none)", () => {
    assertFuzzyColor(assert, resolve("hwb(none none none / none)", {"format":"specifiedValue"}), "hwb(none none none / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(0 0% 0% / 0)", () => {
    assertFuzzyColor(assert, resolve("hwb(0 0% 0% / 0)", {"format":"specifiedValue"}), "rgba(255, 0, 0, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(120 none none)", () => {
    assertFuzzyColor(assert, resolve("hwb(120 none none)", {"format":"specifiedValue"}), "hwb(120 none none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(120 0% 0%)", () => {
    assertFuzzyColor(assert, resolve("hwb(120 0% 0%)", {"format":"specifiedValue"}), "rgb(0, 255, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(120 80% none)", () => {
    assertFuzzyColor(assert, resolve("hwb(120 80% none)", {"format":"specifiedValue"}), "hwb(120 80% none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(120 80% 0%)", () => {
    assertFuzzyColor(assert, resolve("hwb(120 80% 0%)", {"format":"specifiedValue"}), "rgb(204, 255, 204)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(120 none 50%)", () => {
    assertFuzzyColor(assert, resolve("hwb(120 none 50%)", {"format":"specifiedValue"}), "hwb(120 none 50%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(120 0% 50%)", () => {
    assertFuzzyColor(assert, resolve("hwb(120 0% 50%)", {"format":"specifiedValue"}), "rgb(0, 128, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(120 30% 50% / none)", () => {
    assertFuzzyColor(assert, resolve("hwb(120 30% 50% / none)", {"format":"specifiedValue"}), "hwb(120 30% 50% / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(120 30% 50% / 0)", () => {
    assertFuzzyColor(assert, resolve("hwb(120 30% 50% / 0)", {"format":"specifiedValue"}), "rgba(77, 128, 77, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(none 100% 50% / none)", () => {
    assertFuzzyColor(assert, resolve("hwb(none 100% 50% / none)", {"format":"specifiedValue"}), "hwb(none 100% 50% / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(0 100% 50% / 0)", () => {
    assertFuzzyColor(assert, resolve("hwb(0 100% 50% / 0)", {"format":"specifiedValue"}), "rgba(170, 170, 170, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(120 30 50)", () => {
    assertFuzzyColor(assert, resolve("hwb(120 30 50)", {"format":"specifiedValue"}), "rgb(77, 128, 77)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(120 30 50 / 0.5)", () => {
    assertFuzzyColor(assert, resolve("hwb(120 30 50 / 0.5)", {"format":"specifiedValue"}), "rgba(77, 128, 77, 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(120 30% 50)", () => {
    assertFuzzyColor(assert, resolve("hwb(120 30% 50)", {"format":"specifiedValue"}), "rgb(77, 128, 77)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(120 30% 50 / 0.5)", () => {
    assertFuzzyColor(assert, resolve("hwb(120 30% 50 / 0.5)", {"format":"specifiedValue"}), "rgba(77, 128, 77, 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(120 30 50%)", () => {
    assertFuzzyColor(assert, resolve("hwb(120 30 50%)", {"format":"specifiedValue"}), "rgb(77, 128, 77)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(120 30 50% / 0.5)", () => {
    assertFuzzyColor(assert, resolve("hwb(120 30 50% / 0.5)", {"format":"specifiedValue"}), "rgba(77, 128, 77, 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(120 none 50)", () => {
    assertFuzzyColor(assert, resolve("hwb(120 none 50)", {"format":"specifiedValue"}), "hwb(120 none 50%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(120 none 50 / 0.5)", () => {
    assertFuzzyColor(assert, resolve("hwb(120 none 50 / 0.5)", {"format":"specifiedValue"}), "hwb(120 none 50% / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(120 30 none)", () => {
    assertFuzzyColor(assert, resolve("hwb(120 30 none)", {"format":"specifiedValue"}), "hwb(120 30% none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(120 30 none / 0.5)", () => {
    assertFuzzyColor(assert, resolve("hwb(120 30 none / 0.5)", {"format":"specifiedValue"}), "hwb(120 30% none / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(120 30 50 / none)", () => {
    assertFuzzyColor(assert, resolve("hwb(120 30 50 / none)", {"format":"specifiedValue"}), "hwb(120 30% 50% / none)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(320deg 30% 40%)", () => {
    assertFuzzyColor(assert, resolve("hwb(320deg 30% 40%)", {"format":"specifiedValue"}), "rgb(153, 77, 128)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(calc(infinity) 20% 10%)", () => {
    assertFuzzyColor(assert, resolve("hwb(calc(infinity) 20% 10%)", {"format":"specifiedValue"}), "rgb(230, 51, 51)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(calc(-infinity) 20% 10%)", () => {
    assertFuzzyColor(assert, resolve("hwb(calc(-infinity) 20% 10%)", {"format":"specifiedValue"}), "rgb(230, 51, 51)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(calc(0 / 0) 20% 10%)", () => {
    assertFuzzyColor(assert, resolve("hwb(calc(0 / 0) 20% 10%)", {"format":"specifiedValue"}), "rgb(230, 51, 51)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(90 20% 10% / calc(infinity))", () => {
    assertFuzzyColor(assert, resolve("hwb(90 20% 10% / calc(infinity))", {"format":"specifiedValue"}), "rgb(140, 230, 51)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(90 20% 10% / calc(-infinity))", () => {
    assertFuzzyColor(assert, resolve("hwb(90 20% 10% / calc(-infinity))", {"format":"specifiedValue"}), "rgba(140, 230, 51, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(90 20% 10% / calc(0 / 0))", () => {
    assertFuzzyColor(assert, resolve("hwb(90 20% 10% / calc(0 / 0))", {"format":"specifiedValue"}), "rgba(140, 230, 51, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(90 20% 10% / calc(NaN))", () => {
    assertFuzzyColor(assert, resolve("hwb(90 20% 10% / calc(NaN))", {"format":"specifiedValue"}), "rgba(140, 230, 51, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(calc(110deg + (sign(1em - 10px) * 10deg)) 30% 50% / 50%)", () => {
    assertFuzzyColor(assert, resolve("hwb(calc(110deg + (sign(1em - 10px) * 10deg)) 30% 50% / 50%)", {"format":"specifiedValue"}), "hwb(calc(110deg + (10deg * sign(1em - 10px))) 30 50 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(calc(110 + (sign(1em - 10px) * 10)) 30 50 / 0.5)", () => {
    assertFuzzyColor(assert, resolve("hwb(calc(110 + (sign(1em - 10px) * 10)) 30 50 / 0.5)", {"format":"specifiedValue"}), "hwb(calc(110 + (10 * sign(1em - 10px))) 30 50 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(120deg 30% 50% / calc(50% + (sign(1em - 10px) * 10%)))", () => {
    assertFuzzyColor(assert, resolve("hwb(120deg 30% 50% / calc(50% + (sign(1em - 10px) * 10%)))", {"format":"specifiedValue"}), "hwb(120 30 50 / calc(50% + (10% * sign(1em - 10px))))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] hwb(120 30 50 / calc(0.75 + (sign(1em - 10px) * 0.1)))", () => {
    assertFuzzyColor(assert, resolve("hwb(120 30 50 / calc(0.75 + (sign(1em - 10px) * 0.1)))", {"format":"specifiedValue"}), "hwb(120 30 50 / calc(0.75 + (0.1 * sign(1em - 10px))))", FUZZY_EPSILON);
  });
});
