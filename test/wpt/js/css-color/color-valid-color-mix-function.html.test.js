/**
 * Auto-generated from WPT css/css-color/parsing/
 */
import { assert, describe, it } from 'vitest';
import { resolve } from '../../../../src/index.js';
import { assertFuzzyColor, FUZZY_EPSILON } from '../../../resource/helper.mjs';

describe('WPT (css-color): color-valid-color-mix-function.html', () => {
  it("[fuzzy_test_valid_color] color-mix(in srgb, red, blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red, blue)", {"format":"specifiedValue"}), "color-mix(in srgb, red, blue)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, 70% red, 50% blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, 70% red, 50% blue)", {"format":"specifiedValue"}), "color-mix(in srgb, red 70%, blue 50%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, red, blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, red, blue)", {"format":"specifiedValue"}), "color-mix(in hsl, red, blue)", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, red calc(20%), blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, red calc(20%), blue)", {"format":"specifiedValue"}), "color-mix(in hsl, red calc(20%), blue)", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, red calc(var(--v)*1%), blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, red calc(var(--v)*1%), blue)", {"format":"specifiedValue"}), "color-mix(in hsl, red calc(var(--v)*1%), blue)", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, currentcolor, blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, currentcolor, blue)", {"format":"specifiedValue"}), "color-mix(in hsl, currentcolor, blue)", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, red 60%, blue 40%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, red 60%, blue 40%)", {"format":"specifiedValue"}), "color-mix(in hsl, red 60%, blue 40%)", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, red 50%, blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, red 50%, blue)", {"format":"specifiedValue"}), "color-mix(in hsl, red, blue)", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, red, blue 50%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, red, blue 50%)", {"format":"specifiedValue"}), "color-mix(in hsl, red, blue)", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch decreasing hue, red, hsl(120, 100%, 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch decreasing hue, red, hsl(120, 100%, 50%))", {"format":"specifiedValue"}), "color-mix(in lch decreasing hue, red, rgb(0, 255, 0))", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, red calc(50% * sign(100em - 1px)), blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, red calc(50% * sign(100em - 1px)), blue)", {"format":"specifiedValue"}), "color-mix(in hsl, red calc(50% * sign(100em - 1px)), blue)", 0.0005);
  });
  it.skip("[fuzzy_test_valid_color] color-mix(in hsl, red calc(10% * sibling-index()), blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, red calc(10% * sibling-index()), blue)", {"format":"specifiedValue"}), "color-mix(in hsl, red calc(10% * sibling-index()), blue)", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, hsl(120deg 10% 20%), hsl(30deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 10% 20%), hsl(30deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hsl, rgb(46, 56, 46), rgb(133, 102, 71))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, 50% hsl(120deg 10% 20%), hsl(30deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, 50% hsl(120deg 10% 20%), hsl(30deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hsl, rgb(46, 56, 46), rgb(133, 102, 71))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, hsl(120deg 10% 20%), 50% hsl(30deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 10% 20%), 50% hsl(30deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hsl, rgb(46, 56, 46), rgb(133, 102, 71))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, hsl(120deg 10% 20%) 25%, hsl(30deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 10% 20%) 25%, hsl(30deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hsl, rgb(46, 56, 46) 25%, rgb(133, 102, 71) 75%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, 25% hsl(120deg 10% 20%), hsl(30deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, 25% hsl(120deg 10% 20%), hsl(30deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hsl, rgb(46, 56, 46) 25%, rgb(133, 102, 71) 75%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, hsl(120deg 10% 20%), 25% hsl(30deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 10% 20%), 25% hsl(30deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hsl, rgb(46, 56, 46) 75%, rgb(133, 102, 71) 25%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, hsl(120deg 10% 20%), hsl(30deg 30% 40%) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 10% 20%), hsl(30deg 30% 40%) 25%)", {"format":"specifiedValue"}), "color-mix(in hsl, rgb(46, 56, 46) 75%, rgb(133, 102, 71) 25%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, hsl(120deg 10% 20%) 25%, hsl(30deg 30% 40%) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 10% 20%) 25%, hsl(30deg 30% 40%) 75%)", {"format":"specifiedValue"}), "color-mix(in hsl, rgb(46, 56, 46) 25%, rgb(133, 102, 71) 75%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, hsl(120deg 10% 20%) 30%, hsl(30deg 30% 40%) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 10% 20%) 30%, hsl(30deg 30% 40%) 90%)", {"format":"specifiedValue"}), "color-mix(in hsl, rgb(46, 56, 46) 30%, rgb(133, 102, 71) 90%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, hsl(120deg 10% 20%) 12.5%, hsl(30deg 30% 40%) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 10% 20%) 12.5%, hsl(30deg 30% 40%) 37.5%)", {"format":"specifiedValue"}), "color-mix(in hsl, rgb(46, 56, 46) 12.5%, rgb(133, 102, 71) 37.5%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, hsl(120deg 10% 20%) 0%, hsl(30deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 10% 20%) 0%, hsl(30deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hsl, rgb(46, 56, 46) 0%, rgb(133, 102, 71) 100%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, hsl(120deg 10% 20% / .4), hsl(30deg 30% 40% / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 10% 20% / .4), hsl(30deg 30% 40% / .8))", {"format":"specifiedValue"}), "color-mix(in hsl, rgba(46, 56, 46, 0.4), rgba(133, 102, 71, 0.8))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, hsl(120deg 10% 20%) 25%, hsl(30deg 30% 40% / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 10% 20%) 25%, hsl(30deg 30% 40% / .8))", {"format":"specifiedValue"}), "color-mix(in hsl, rgb(46, 56, 46) 25%, rgba(133, 102, 71, 0.8) 75%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, 25% hsl(120deg 10% 20% / .4), hsl(30deg 30% 40% / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, 25% hsl(120deg 10% 20% / .4), hsl(30deg 30% 40% / .8))", {"format":"specifiedValue"}), "color-mix(in hsl, rgba(46, 56, 46, 0.4) 25%, rgba(133, 102, 71, 0.8) 75%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, hsl(120deg 10% 20% / .4), 25% hsl(30deg 30% 40% / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 10% 20% / .4), 25% hsl(30deg 30% 40% / .8))", {"format":"specifiedValue"}), "color-mix(in hsl, rgba(46, 56, 46, 0.4) 75%, rgba(133, 102, 71, 0.8) 25%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, hsl(120deg 10% 20% / .4), hsl(30deg 30% 40% / .8) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 10% 20% / .4), hsl(30deg 30% 40% / .8) 25%)", {"format":"specifiedValue"}), "color-mix(in hsl, rgba(46, 56, 46, 0.4) 75%, rgba(133, 102, 71, 0.8) 25%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, hsl(120deg 10% 20% / .4) 25%, hsl(30deg 30% 40% / .8) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 10% 20% / .4) 25%, hsl(30deg 30% 40% / .8) 75%)", {"format":"specifiedValue"}), "color-mix(in hsl, rgba(46, 56, 46, 0.4) 25%, rgba(133, 102, 71, 0.8) 75%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, hsl(120deg 10% 20% / .4) 30%, hsl(30deg 30% 40% / .8) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 10% 20% / .4) 30%, hsl(30deg 30% 40% / .8) 90%)", {"format":"specifiedValue"}), "color-mix(in hsl, rgba(46, 56, 46, 0.4) 30%, rgba(133, 102, 71, 0.8) 90%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, hsl(120deg 10% 20% / .4) 12.5%, hsl(30deg 30% 40% / .8) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 10% 20% / .4) 12.5%, hsl(30deg 30% 40% / .8) 37.5%)", {"format":"specifiedValue"}), "color-mix(in hsl, rgba(46, 56, 46, 0.4) 12.5%, rgba(133, 102, 71, 0.8) 37.5%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, hsl(120deg 10% 20% / .4) 0%, hsl(30deg 30% 40% / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 10% 20% / .4) 0%, hsl(30deg 30% 40% / .8))", {"format":"specifiedValue"}), "color-mix(in hsl, rgba(46, 56, 46, 0.4) 0%, rgba(133, 102, 71, 0.8) 100%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, hsl(40deg 50% 50%), hsl(60deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(40deg 50% 50%), hsl(60deg 50% 50%))", {"format":"specifiedValue"}), "color-mix(in hsl, rgb(191, 149, 64), rgb(191, 191, 64))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, hsl(60deg 50% 50%), hsl(40deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(60deg 50% 50%), hsl(40deg 50% 50%))", {"format":"specifiedValue"}), "color-mix(in hsl, rgb(191, 191, 64), rgb(191, 149, 64))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, hsl(50deg 50% 50%), hsl(330deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(50deg 50% 50%), hsl(330deg 50% 50%))", {"format":"specifiedValue"}), "color-mix(in hsl, rgb(191, 170, 64), rgb(191, 64, 128))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, hsl(330deg 50% 50%), hsl(50deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(330deg 50% 50%), hsl(50deg 50% 50%))", {"format":"specifiedValue"}), "color-mix(in hsl, rgb(191, 64, 128), rgb(191, 170, 64))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, hsl(20deg 50% 50%), hsl(320deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(20deg 50% 50%), hsl(320deg 50% 50%))", {"format":"specifiedValue"}), "color-mix(in hsl, rgb(191, 106, 64), rgb(191, 64, 149))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, hsl(320deg 50% 50%), hsl(20deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(320deg 50% 50%), hsl(20deg 50% 50%))", {"format":"specifiedValue"}), "color-mix(in hsl, rgb(191, 64, 149), rgb(191, 106, 64))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl shorter hue, hsl(40deg 50% 50%), hsl(60deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl shorter hue, hsl(40deg 50% 50%), hsl(60deg 50% 50%))", {"format":"specifiedValue"}), "color-mix(in hsl, rgb(191, 149, 64), rgb(191, 191, 64))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl shorter hue, hsl(60deg 50% 50%), hsl(40deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl shorter hue, hsl(60deg 50% 50%), hsl(40deg 50% 50%))", {"format":"specifiedValue"}), "color-mix(in hsl, rgb(191, 191, 64), rgb(191, 149, 64))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl shorter hue, hsl(50deg 50% 50%), hsl(330deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl shorter hue, hsl(50deg 50% 50%), hsl(330deg 50% 50%))", {"format":"specifiedValue"}), "color-mix(in hsl, rgb(191, 170, 64), rgb(191, 64, 128))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl shorter hue, hsl(330deg 50% 50%), hsl(50deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl shorter hue, hsl(330deg 50% 50%), hsl(50deg 50% 50%))", {"format":"specifiedValue"}), "color-mix(in hsl, rgb(191, 64, 128), rgb(191, 170, 64))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl shorter hue, hsl(20deg 50% 50%), hsl(320deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl shorter hue, hsl(20deg 50% 50%), hsl(320deg 50% 50%))", {"format":"specifiedValue"}), "color-mix(in hsl, rgb(191, 106, 64), rgb(191, 64, 149))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl shorter hue, hsl(320deg 50% 50%), hsl(20deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl shorter hue, hsl(320deg 50% 50%), hsl(20deg 50% 50%))", {"format":"specifiedValue"}), "color-mix(in hsl, rgb(191, 64, 149), rgb(191, 106, 64))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl longer hue, hsl(40deg 50% 50%), hsl(60deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl longer hue, hsl(40deg 50% 50%), hsl(60deg 50% 50%))", {"format":"specifiedValue"}), "color-mix(in hsl longer hue, rgb(191, 149, 64), rgb(191, 191, 64))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl longer hue, hsl(60deg 50% 50%), hsl(40deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl longer hue, hsl(60deg 50% 50%), hsl(40deg 50% 50%))", {"format":"specifiedValue"}), "color-mix(in hsl longer hue, rgb(191, 191, 64), rgb(191, 149, 64))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl longer hue, hsl(50deg 50% 50%), hsl(330deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl longer hue, hsl(50deg 50% 50%), hsl(330deg 50% 50%))", {"format":"specifiedValue"}), "color-mix(in hsl longer hue, rgb(191, 170, 64), rgb(191, 64, 128))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl longer hue, hsl(330deg 50% 50%), hsl(50deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl longer hue, hsl(330deg 50% 50%), hsl(50deg 50% 50%))", {"format":"specifiedValue"}), "color-mix(in hsl longer hue, rgb(191, 64, 128), rgb(191, 170, 64))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl longer hue, hsl(20deg 50% 50%), hsl(320deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl longer hue, hsl(20deg 50% 50%), hsl(320deg 50% 50%))", {"format":"specifiedValue"}), "color-mix(in hsl longer hue, rgb(191, 106, 64), rgb(191, 64, 149))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl longer hue, hsl(320deg 50% 50%), hsl(20deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl longer hue, hsl(320deg 50% 50%), hsl(20deg 50% 50%))", {"format":"specifiedValue"}), "color-mix(in hsl longer hue, rgb(191, 64, 149), rgb(191, 106, 64))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl increasing hue, hsl(40deg 50% 50%), hsl(60deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl increasing hue, hsl(40deg 50% 50%), hsl(60deg 50% 50%))", {"format":"specifiedValue"}), "color-mix(in hsl increasing hue, rgb(191, 149, 64), rgb(191, 191, 64))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl increasing hue, hsl(60deg 50% 50%), hsl(40deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl increasing hue, hsl(60deg 50% 50%), hsl(40deg 50% 50%))", {"format":"specifiedValue"}), "color-mix(in hsl increasing hue, rgb(191, 191, 64), rgb(191, 149, 64))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl increasing hue, hsl(50deg 50% 50%), hsl(330deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl increasing hue, hsl(50deg 50% 50%), hsl(330deg 50% 50%))", {"format":"specifiedValue"}), "color-mix(in hsl increasing hue, rgb(191, 170, 64), rgb(191, 64, 128))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl increasing hue, hsl(330deg 50% 50%), hsl(50deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl increasing hue, hsl(330deg 50% 50%), hsl(50deg 50% 50%))", {"format":"specifiedValue"}), "color-mix(in hsl increasing hue, rgb(191, 64, 128), rgb(191, 170, 64))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl increasing hue, hsl(20deg 50% 50%), hsl(320deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl increasing hue, hsl(20deg 50% 50%), hsl(320deg 50% 50%))", {"format":"specifiedValue"}), "color-mix(in hsl increasing hue, rgb(191, 106, 64), rgb(191, 64, 149))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl increasing hue, hsl(320deg 50% 50%), hsl(20deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl increasing hue, hsl(320deg 50% 50%), hsl(20deg 50% 50%))", {"format":"specifiedValue"}), "color-mix(in hsl increasing hue, rgb(191, 64, 149), rgb(191, 106, 64))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl decreasing hue, hsl(40deg 50% 50%), hsl(60deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl decreasing hue, hsl(40deg 50% 50%), hsl(60deg 50% 50%))", {"format":"specifiedValue"}), "color-mix(in hsl decreasing hue, rgb(191, 149, 64), rgb(191, 191, 64))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl decreasing hue, hsl(60deg 50% 50%), hsl(40deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl decreasing hue, hsl(60deg 50% 50%), hsl(40deg 50% 50%))", {"format":"specifiedValue"}), "color-mix(in hsl decreasing hue, rgb(191, 191, 64), rgb(191, 149, 64))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl decreasing hue, hsl(50deg 50% 50%), hsl(330deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl decreasing hue, hsl(50deg 50% 50%), hsl(330deg 50% 50%))", {"format":"specifiedValue"}), "color-mix(in hsl decreasing hue, rgb(191, 170, 64), rgb(191, 64, 128))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl decreasing hue, hsl(330deg 50% 50%), hsl(50deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl decreasing hue, hsl(330deg 50% 50%), hsl(50deg 50% 50%))", {"format":"specifiedValue"}), "color-mix(in hsl decreasing hue, rgb(191, 64, 128), rgb(191, 170, 64))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl decreasing hue, hsl(20deg 50% 50%), hsl(320deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl decreasing hue, hsl(20deg 50% 50%), hsl(320deg 50% 50%))", {"format":"specifiedValue"}), "color-mix(in hsl decreasing hue, rgb(191, 106, 64), rgb(191, 64, 149))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl decreasing hue, hsl(320deg 50% 50%), hsl(20deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl decreasing hue, hsl(320deg 50% 50%), hsl(20deg 50% 50%))", {"format":"specifiedValue"}), "color-mix(in hsl decreasing hue, rgb(191, 64, 149), rgb(191, 106, 64))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, hsl(none none none), hsl(none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(none none none), hsl(none none none))", {"format":"specifiedValue"}), "color-mix(in hsl, hsl(none none none), hsl(none none none))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, hsl(none none none), hsl(30deg 40% 80%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(none none none), hsl(30deg 40% 80%))", {"format":"specifiedValue"}), "color-mix(in hsl, hsl(none none none), rgb(224, 204, 184))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, hsl(120deg 20% 40%), hsl(none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 20% 40%), hsl(none none none))", {"format":"specifiedValue"}), "color-mix(in hsl, rgb(82, 122, 82), hsl(none none none))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, hsl(120deg 20% none), hsl(30deg 40% 60%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 20% none), hsl(30deg 40% 60%))", {"format":"specifiedValue"}), "color-mix(in hsl, hsl(120 20% none), rgb(194, 153, 112))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, hsl(120deg 20% 40%), hsl(30deg 20% none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 20% 40%), hsl(30deg 20% none))", {"format":"specifiedValue"}), "color-mix(in hsl, rgb(82, 122, 82), hsl(30 20% none))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, hsl(none 20% 40%), hsl(30deg none 80%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(none 20% 40%), hsl(30deg none 80%))", {"format":"specifiedValue"}), "color-mix(in hsl, hsl(none 20% 40%), hsl(30 none 80%))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, hsl(120deg 40% 40% / none), hsl(0deg 40% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 40% 40% / none), hsl(0deg 40% 40%))", {"format":"specifiedValue"}), "color-mix(in hsl, hsl(120 40% 40% / none), rgb(143, 61, 61))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, hsl(120deg 40% 40% / none), hsl(0deg 40% 40% / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 40% 40% / none), hsl(0deg 40% 40% / 0.5))", {"format":"specifiedValue"}), "color-mix(in hsl, hsl(120 40% 40% / none), rgba(143, 61, 61, 0.5))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, hsl(120deg 40% 40% / none), hsl(0deg 40% 40% / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 40% 40% / none), hsl(0deg 40% 40% / none))", {"format":"specifiedValue"}), "color-mix(in hsl, hsl(120 40% 40% / none), hsl(0 40% 40% / none))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, color(display-p3 0 1 0) 100%, rgb(0, 0, 0) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, color(display-p3 0 1 0) 100%, rgb(0, 0, 0) 0%)", {"format":"specifiedValue"}), "color-mix(in hsl, color(display-p3 0 1 0) 100%, rgb(0, 0, 0) 0%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, lab(100 104.3 -50.9) 100%, rgb(0, 0, 0) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, lab(100 104.3 -50.9) 100%, rgb(0, 0, 0) 0%)", {"format":"specifiedValue"}), "color-mix(in hsl, lab(100 104.3 -50.9) 100%, rgb(0, 0, 0) 0%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, lab(0 104.3 -50.9) 100%, rgb(0, 0, 0) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, lab(0 104.3 -50.9) 100%, rgb(0, 0, 0) 0%)", {"format":"specifiedValue"}), "color-mix(in hsl, lab(0 104.3 -50.9) 100%, rgb(0, 0, 0) 0%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, lch(100 116 334) 100%, rgb(0, 0, 0) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, lch(100 116 334) 100%, rgb(0, 0, 0) 0%)", {"format":"specifiedValue"}), "color-mix(in hsl, lch(100 116 334) 100%, rgb(0, 0, 0) 0%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, lch(0 116 334) 100%, rgb(0, 0, 0) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, lch(0 116 334) 100%, rgb(0, 0, 0) 0%)", {"format":"specifiedValue"}), "color-mix(in hsl, lch(0 116 334) 100%, rgb(0, 0, 0) 0%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, oklab(100 0.365 -0.16) 100%, rgb(0, 0, 0) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, oklab(100 0.365 -0.16) 100%, rgb(0, 0, 0) 0%)", {"format":"specifiedValue"}), "color-mix(in hsl, oklab(1 0.365 -0.16) 100%, rgb(0, 0, 0) 0%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, oklab(0 0.365 -0.16) 100%, rgb(0, 0, 0) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, oklab(0 0.365 -0.16) 100%, rgb(0, 0, 0) 0%)", {"format":"specifiedValue"}), "color-mix(in hsl, oklab(0 0.365 -0.16) 100%, rgb(0, 0, 0) 0%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, oklch(100 0.399 336.3) 100%, rgb(0, 0, 0) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, oklch(100 0.399 336.3) 100%, rgb(0, 0, 0) 0%)", {"format":"specifiedValue"}), "color-mix(in hsl, oklch(1 0.399 336.3) 100%, rgb(0, 0, 0) 0%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, oklab(1 0.365 -0.16) 100%, rgb(0, 0, 0) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, oklab(1 0.365 -0.16) 100%, rgb(0, 0, 0) 0%)", {"format":"specifiedValue"}), "color-mix(in hsl, oklab(1 0.365 -0.16) 100%, rgb(0, 0, 0) 0%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, oklch(1 0.399 336.3) 100%, rgb(0, 0, 0) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, oklch(1 0.399 336.3) 100%, rgb(0, 0, 0) 0%)", {"format":"specifiedValue"}), "color-mix(in hsl, oklch(1 0.399 336.3) 100%, rgb(0, 0, 0) 0%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, oklch(0 0.399 336.3) 100%, rgb(0, 0, 0) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, oklch(0 0.399 336.3) 100%, rgb(0, 0, 0) 0%)", {"format":"specifiedValue"}), "color-mix(in hsl, oklch(0 0.399 336.3) 100%, rgb(0, 0, 0) 0%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, hsl(120deg 10% 20%) 0%, hsl(30deg 30% 40%) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 10% 20%) 0%, hsl(30deg 30% 40%) 0%)", {"format":"specifiedValue"}), "color-mix(in hsl, rgb(46, 56, 46) 0%, rgb(133, 102, 71) 0%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, hsl(120deg 10% 20% / .4) 0%, hsl(30deg 30% 40% / .8) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 10% 20% / .4) 0%, hsl(30deg 30% 40% / .8) 0%)", {"format":"specifiedValue"}), "color-mix(in hsl, rgba(46, 56, 46, 0.4) 0%, rgba(133, 102, 71, 0.8) 0%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(hsl(120deg 10% 20%), hsl(30deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(hsl(120deg 10% 20%), hsl(30deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(rgb(46, 56, 46), rgb(133, 102, 71))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, hwb(120deg 10% 20%), hwb(30deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20%), hwb(30deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hwb, rgb(26, 204, 26), rgb(153, 115, 77))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, 50% hwb(120deg 10% 20%), hwb(30deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, 50% hwb(120deg 10% 20%), hwb(30deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hwb, rgb(26, 204, 26), rgb(153, 115, 77))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, hwb(120deg 10% 20%), 50% hwb(30deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20%), 50% hwb(30deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hwb, rgb(26, 204, 26), rgb(153, 115, 77))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, hwb(120deg 10% 20%) 25%, hwb(30deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20%) 25%, hwb(30deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hwb, rgb(26, 204, 26) 25%, rgb(153, 115, 77) 75%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, 25% hwb(120deg 10% 20%), hwb(30deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, 25% hwb(120deg 10% 20%), hwb(30deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hwb, rgb(26, 204, 26) 25%, rgb(153, 115, 77) 75%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, hwb(120deg 10% 20%), 25% hwb(30deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20%), 25% hwb(30deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hwb, rgb(26, 204, 26) 75%, rgb(153, 115, 77) 25%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, hwb(120deg 10% 20%), hwb(30deg 30% 40%) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20%), hwb(30deg 30% 40%) 25%)", {"format":"specifiedValue"}), "color-mix(in hwb, rgb(26, 204, 26) 75%, rgb(153, 115, 77) 25%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, hwb(120deg 10% 20%) 25%, hwb(30deg 30% 40%) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20%) 25%, hwb(30deg 30% 40%) 75%)", {"format":"specifiedValue"}), "color-mix(in hwb, rgb(26, 204, 26) 25%, rgb(153, 115, 77) 75%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, hwb(120deg 10% 20%) 30%, hwb(30deg 30% 40%) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20%) 30%, hwb(30deg 30% 40%) 90%)", {"format":"specifiedValue"}), "color-mix(in hwb, rgb(26, 204, 26) 30%, rgb(153, 115, 77) 90%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, hwb(120deg 10% 20%) 12.5%, hwb(30deg 30% 40%) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20%) 12.5%, hwb(30deg 30% 40%) 37.5%)", {"format":"specifiedValue"}), "color-mix(in hwb, rgb(26, 204, 26) 12.5%, rgb(153, 115, 77) 37.5%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, hwb(120deg 10% 20%) 0%, hwb(30deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20%) 0%, hwb(30deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hwb, rgb(26, 204, 26) 0%, rgb(153, 115, 77) 100%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, hwb(120deg 10% 20% / .4), hwb(30deg 30% 40% / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20% / .4), hwb(30deg 30% 40% / .8))", {"format":"specifiedValue"}), "color-mix(in hwb, rgba(26, 204, 26, 0.4), rgba(153, 115, 77, 0.8))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, hwb(120deg 10% 20% / .4) 25%, hwb(30deg 30% 40% / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20% / .4) 25%, hwb(30deg 30% 40% / .8))", {"format":"specifiedValue"}), "color-mix(in hwb, rgba(26, 204, 26, 0.4) 25%, rgba(153, 115, 77, 0.8) 75%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, 25% hwb(120deg 10% 20% / .4), hwb(30deg 30% 40% / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, 25% hwb(120deg 10% 20% / .4), hwb(30deg 30% 40% / .8))", {"format":"specifiedValue"}), "color-mix(in hwb, rgba(26, 204, 26, 0.4) 25%, rgba(153, 115, 77, 0.8) 75%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, hwb(120deg 10% 20%), 25% hwb(30deg 30% 40% / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20%), 25% hwb(30deg 30% 40% / .8))", {"format":"specifiedValue"}), "color-mix(in hwb, rgb(26, 204, 26) 75%, rgba(153, 115, 77, 0.8) 25%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, hwb(120deg 10% 20% / .4), hwb(30deg 30% 40% / .8) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20% / .4), hwb(30deg 30% 40% / .8) 25%)", {"format":"specifiedValue"}), "color-mix(in hwb, rgba(26, 204, 26, 0.4) 75%, rgba(153, 115, 77, 0.8) 25%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, hwb(120deg 10% 20% / .4) 25%, hwb(30deg 30% 40% / .8) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20% / .4) 25%, hwb(30deg 30% 40% / .8) 75%)", {"format":"specifiedValue"}), "color-mix(in hwb, rgba(26, 204, 26, 0.4) 25%, rgba(153, 115, 77, 0.8) 75%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, hwb(120deg 10% 20% / .4) 30%, hwb(30deg 30% 40% / .8) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20% / .4) 30%, hwb(30deg 30% 40% / .8) 90%)", {"format":"specifiedValue"}), "color-mix(in hwb, rgba(26, 204, 26, 0.4) 30%, rgba(153, 115, 77, 0.8) 90%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, hwb(120deg 10% 20% / .4) 12.5%, hwb(30deg 30% 40% / .8) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20% / .4) 12.5%, hwb(30deg 30% 40% / .8) 37.5%)", {"format":"specifiedValue"}), "color-mix(in hwb, rgba(26, 204, 26, 0.4) 12.5%, rgba(153, 115, 77, 0.8) 37.5%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, hwb(120deg 10% 20% / .4) 0%, hwb(30deg 30% 40% / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20% / .4) 0%, hwb(30deg 30% 40% / .8))", {"format":"specifiedValue"}), "color-mix(in hwb, rgba(26, 204, 26, 0.4) 0%, rgba(153, 115, 77, 0.8) 100%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, hwb(40deg 30% 40%), hwb(60deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(40deg 30% 40%), hwb(60deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hwb, rgb(153, 128, 77), rgb(153, 153, 77))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, hwb(60deg 30% 40%), hwb(40deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(60deg 30% 40%), hwb(40deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hwb, rgb(153, 153, 77), rgb(153, 128, 77))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, hwb(50deg 30% 40%), hwb(330deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(50deg 30% 40%), hwb(330deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hwb, rgb(153, 140, 77), rgb(153, 77, 115))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, hwb(330deg 30% 40%), hwb(50deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(330deg 30% 40%), hwb(50deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hwb, rgb(153, 77, 115), rgb(153, 140, 77))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, hwb(20deg 30% 40%), hwb(320deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(20deg 30% 40%), hwb(320deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hwb, rgb(153, 102, 77), rgb(153, 77, 128))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, hwb(320deg 30% 40%), hwb(20deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(320deg 30% 40%), hwb(20deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hwb, rgb(153, 77, 128), rgb(153, 102, 77))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb shorter hue, hwb(40deg 30% 40%), hwb(60deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb shorter hue, hwb(40deg 30% 40%), hwb(60deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hwb, rgb(153, 128, 77), rgb(153, 153, 77))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb shorter hue, hwb(60deg 30% 40%), hwb(40deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb shorter hue, hwb(60deg 30% 40%), hwb(40deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hwb, rgb(153, 153, 77), rgb(153, 128, 77))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb shorter hue, hwb(50deg 30% 40%), hwb(330deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb shorter hue, hwb(50deg 30% 40%), hwb(330deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hwb, rgb(153, 140, 77), rgb(153, 77, 115))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb shorter hue, hwb(330deg 30% 40%), hwb(50deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb shorter hue, hwb(330deg 30% 40%), hwb(50deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hwb, rgb(153, 77, 115), rgb(153, 140, 77))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb shorter hue, hwb(20deg 30% 40%), hwb(320deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb shorter hue, hwb(20deg 30% 40%), hwb(320deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hwb, rgb(153, 102, 77), rgb(153, 77, 128))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb shorter hue, hwb(320deg 30% 40%), hwb(20deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb shorter hue, hwb(320deg 30% 40%), hwb(20deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hwb, rgb(153, 77, 128), rgb(153, 102, 77))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb longer hue, hwb(40deg 30% 40%), hwb(60deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb longer hue, hwb(40deg 30% 40%), hwb(60deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hwb longer hue, rgb(153, 128, 77), rgb(153, 153, 77))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb longer hue, hwb(60deg 30% 40%), hwb(40deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb longer hue, hwb(60deg 30% 40%), hwb(40deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hwb longer hue, rgb(153, 153, 77), rgb(153, 128, 77))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb longer hue, hwb(50deg 30% 40%), hwb(330deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb longer hue, hwb(50deg 30% 40%), hwb(330deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hwb longer hue, rgb(153, 140, 77), rgb(153, 77, 115))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb longer hue, hwb(330deg 30% 40%), hwb(50deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb longer hue, hwb(330deg 30% 40%), hwb(50deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hwb longer hue, rgb(153, 77, 115), rgb(153, 140, 77))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb longer hue, hwb(20deg 30% 40%), hwb(320deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb longer hue, hwb(20deg 30% 40%), hwb(320deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hwb longer hue, rgb(153, 102, 77), rgb(153, 77, 128))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb longer hue, hwb(320deg 30% 40%), hwb(20deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb longer hue, hwb(320deg 30% 40%), hwb(20deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hwb longer hue, rgb(153, 77, 128), rgb(153, 102, 77))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb increasing hue, hwb(40deg 30% 40%), hwb(60deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb increasing hue, hwb(40deg 30% 40%), hwb(60deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hwb increasing hue, rgb(153, 128, 77), rgb(153, 153, 77))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb increasing hue, hwb(60deg 30% 40%), hwb(40deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb increasing hue, hwb(60deg 30% 40%), hwb(40deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hwb increasing hue, rgb(153, 153, 77), rgb(153, 128, 77))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb increasing hue, hwb(50deg 30% 40%), hwb(330deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb increasing hue, hwb(50deg 30% 40%), hwb(330deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hwb increasing hue, rgb(153, 140, 77), rgb(153, 77, 115))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb increasing hue, hwb(330deg 30% 40%), hwb(50deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb increasing hue, hwb(330deg 30% 40%), hwb(50deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hwb increasing hue, rgb(153, 77, 115), rgb(153, 140, 77))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb increasing hue, hwb(20deg 30% 40%), hwb(320deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb increasing hue, hwb(20deg 30% 40%), hwb(320deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hwb increasing hue, rgb(153, 102, 77), rgb(153, 77, 128))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb increasing hue, hwb(320deg 30% 40%), hwb(20deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb increasing hue, hwb(320deg 30% 40%), hwb(20deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hwb increasing hue, rgb(153, 77, 128), rgb(153, 102, 77))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb decreasing hue, hwb(40deg 30% 40%), hwb(60deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb decreasing hue, hwb(40deg 30% 40%), hwb(60deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hwb decreasing hue, rgb(153, 128, 77), rgb(153, 153, 77))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb decreasing hue, hwb(60deg 30% 40%), hwb(40deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb decreasing hue, hwb(60deg 30% 40%), hwb(40deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hwb decreasing hue, rgb(153, 153, 77), rgb(153, 128, 77))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb decreasing hue, hwb(50deg 30% 40%), hwb(330deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb decreasing hue, hwb(50deg 30% 40%), hwb(330deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hwb decreasing hue, rgb(153, 140, 77), rgb(153, 77, 115))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb decreasing hue, hwb(330deg 30% 40%), hwb(50deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb decreasing hue, hwb(330deg 30% 40%), hwb(50deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hwb decreasing hue, rgb(153, 77, 115), rgb(153, 140, 77))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb decreasing hue, hwb(20deg 30% 40%), hwb(320deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb decreasing hue, hwb(20deg 30% 40%), hwb(320deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hwb decreasing hue, rgb(153, 102, 77), rgb(153, 77, 128))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb decreasing hue, hwb(320deg 30% 40%), hwb(20deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb decreasing hue, hwb(320deg 30% 40%), hwb(20deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hwb decreasing hue, rgb(153, 77, 128), rgb(153, 102, 77))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, hwb(none none none), hwb(none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(none none none), hwb(none none none))", {"format":"specifiedValue"}), "color-mix(in hwb, hwb(none none none), hwb(none none none))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, hwb(none none none), hwb(30deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(none none none), hwb(30deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hwb, hwb(none none none), rgb(153, 115, 77))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, hwb(120deg 10% 20%), hwb(none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20%), hwb(none none none))", {"format":"specifiedValue"}), "color-mix(in hwb, rgb(26, 204, 26), hwb(none none none))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, hwb(120deg 10% none), hwb(30deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% none), hwb(30deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hwb, hwb(120 10% none), rgb(153, 115, 77))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, hwb(120deg 10% 20%), hwb(30deg 30% none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20%), hwb(30deg 30% none))", {"format":"specifiedValue"}), "color-mix(in hwb, rgb(26, 204, 26), hwb(30 30% none))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, hwb(none 10% 20%), hwb(30deg none 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(none 10% 20%), hwb(30deg none 40%))", {"format":"specifiedValue"}), "color-mix(in hwb, hwb(none 10% 20%), hwb(30 none 40%))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, hwb(120deg 10% 20% / none), hwb(30deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20% / none), hwb(30deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(in hwb, hwb(120 10% 20% / none), rgb(153, 115, 77))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, hwb(120deg 10% 20% / none), hwb(30deg 30% 40% / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20% / none), hwb(30deg 30% 40% / 0.5))", {"format":"specifiedValue"}), "color-mix(in hwb, hwb(120 10% 20% / none), rgba(153, 115, 77, 0.5))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, hwb(120deg 10% 20% / none), hwb(30deg 30% 40% / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20% / none), hwb(30deg 30% 40% / none))", {"format":"specifiedValue"}), "color-mix(in hwb, hwb(120 10% 20% / none), hwb(30 30% 40% / none))", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, color(display-p3 0 1 0) 100%, rgb(0, 0, 0) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, color(display-p3 0 1 0) 100%, rgb(0, 0, 0) 0%)", {"format":"specifiedValue"}), "color-mix(in hwb, color(display-p3 0 1 0) 100%, rgb(0, 0, 0) 0%)", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, lab(100 104.3 -50.9) 100%, rgb(0, 0, 0) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, lab(100 104.3 -50.9) 100%, rgb(0, 0, 0) 0%)", {"format":"specifiedValue"}), "color-mix(in hwb, lab(100 104.3 -50.9) 100%, rgb(0, 0, 0) 0%)", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, lab(0 104.3 -50.9) 100%, rgb(0, 0, 0) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, lab(0 104.3 -50.9) 100%, rgb(0, 0, 0) 0%)", {"format":"specifiedValue"}), "color-mix(in hwb, lab(0 104.3 -50.9) 100%, rgb(0, 0, 0) 0%)", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, lch(100 116 334) 100%, rgb(0, 0, 0) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, lch(100 116 334) 100%, rgb(0, 0, 0) 0%)", {"format":"specifiedValue"}), "color-mix(in hwb, lch(100 116 334) 100%, rgb(0, 0, 0) 0%)", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, lch(0 116 334) 100%, rgb(0, 0, 0) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, lch(0 116 334) 100%, rgb(0, 0, 0) 0%)", {"format":"specifiedValue"}), "color-mix(in hwb, lch(0 116 334) 100%, rgb(0, 0, 0) 0%)", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, oklab(100 0.365 -0.16) 100%, rgb(0, 0, 0) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, oklab(100 0.365 -0.16) 100%, rgb(0, 0, 0) 0%)", {"format":"specifiedValue"}), "color-mix(in hwb, oklab(1 0.365 -0.16) 100%, rgb(0, 0, 0) 0%)", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, oklab(0 0.365 -0.16) 100%, rgb(0, 0, 0) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, oklab(0 0.365 -0.16) 100%, rgb(0, 0, 0) 0%)", {"format":"specifiedValue"}), "color-mix(in hwb, oklab(0 0.365 -0.16) 100%, rgb(0, 0, 0) 0%)", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, oklch(100 0.399 336.3) 100%, rgb(0, 0, 0) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, oklch(100 0.399 336.3) 100%, rgb(0, 0, 0) 0%)", {"format":"specifiedValue"}), "color-mix(in hwb, oklch(1 0.399 336.3) 100%, rgb(0, 0, 0) 0%)", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, oklch(0 0.399 336.3) 100%, rgb(0, 0, 0) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, oklch(0 0.399 336.3) 100%, rgb(0, 0, 0) 0%)", {"format":"specifiedValue"}), "color-mix(in hwb, oklch(0 0.399 336.3) 100%, rgb(0, 0, 0) 0%)", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, oklab(1 0.365 -0.16) 100%, rgb(0, 0, 0) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, oklab(1 0.365 -0.16) 100%, rgb(0, 0, 0) 0%)", {"format":"specifiedValue"}), "color-mix(in hwb, oklab(1 0.365 -0.16) 100%, rgb(0, 0, 0) 0%)", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, oklch(1 0.399 336.3) 100%, rgb(0, 0, 0) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, oklch(1 0.399 336.3) 100%, rgb(0, 0, 0) 0%)", {"format":"specifiedValue"}), "color-mix(in hwb, oklch(1 0.399 336.3) 100%, rgb(0, 0, 0) 0%)", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, hwb(120deg 10% 20%) 0%, hwb(30deg 30% 40%) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20%) 0%, hwb(30deg 30% 40%) 0%)", {"format":"specifiedValue"}), "color-mix(in hwb, rgb(26, 204, 26) 0%, rgb(153, 115, 77) 0%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(in hwb, hwb(120deg 10% 20% / 0.4) 0%, hwb(30deg 30% 40% / 0.8) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20% / 0.4) 0%, hwb(30deg 30% 40% / 0.8) 0%)", {"format":"specifiedValue"}), "color-mix(in hwb, rgba(26, 204, 26, 0.4) 0%, rgba(153, 115, 77, 0.8) 0%)", 1);
  });
  it("[fuzzy_test_valid_color] color-mix(hwb(120deg 10% 20%), hwb(30deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(hwb(120deg 10% 20%), hwb(30deg 30% 40%))", {"format":"specifiedValue"}), "color-mix(rgb(26, 204, 26), rgb(153, 115, 77))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch, lch(10 20 30deg), lch(50 60 70deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 30deg), lch(50 60 70deg))", {"format":"specifiedValue"}), "color-mix(in lch, lch(10 20 30), lch(50 60 70))", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch, lch(10 20 30deg) 25%, lch(50 60 70deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 30deg) 25%, lch(50 60 70deg))", {"format":"specifiedValue"}), "color-mix(in lch, lch(10 20 30) 25%, lch(50 60 70) 75%)", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch, 25% lch(10 20 30deg), lch(50 60 70deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, 25% lch(10 20 30deg), lch(50 60 70deg))", {"format":"specifiedValue"}), "color-mix(in lch, lch(10 20 30) 25%, lch(50 60 70) 75%)", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch, lch(10 20 30deg), 25% lch(50 60 70deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 30deg), 25% lch(50 60 70deg))", {"format":"specifiedValue"}), "color-mix(in lch, lch(10 20 30) 75%, lch(50 60 70) 25%)", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch, lch(10 20 30deg), lch(50 60 70deg) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 30deg), lch(50 60 70deg) 25%)", {"format":"specifiedValue"}), "color-mix(in lch, lch(10 20 30) 75%, lch(50 60 70) 25%)", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch, lch(10 20 30deg) 25%, lch(50 60 70deg) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 30deg) 25%, lch(50 60 70deg) 75%)", {"format":"specifiedValue"}), "color-mix(in lch, lch(10 20 30) 25%, lch(50 60 70) 75%)", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch, lch(10 20 30deg) 30%, lch(50 60 70deg) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 30deg) 30%, lch(50 60 70deg) 90%)", {"format":"specifiedValue"}), "color-mix(in lch, lch(10 20 30) 30%, lch(50 60 70) 90%)", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch, lch(10 20 30deg) 12.5%, lch(50 60 70deg) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 30deg) 12.5%, lch(50 60 70deg) 37.5%)", {"format":"specifiedValue"}), "color-mix(in lch, lch(10 20 30) 12.5%, lch(50 60 70) 37.5%)", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch, lch(10 20 30deg) 0%, lch(50 60 70deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 30deg) 0%, lch(50 60 70deg))", {"format":"specifiedValue"}), "color-mix(in lch, lch(10 20 30) 0%, lch(50 60 70) 100%)", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch, lch(10 20 30deg / .4), lch(50 60 70deg / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 30deg / .4), lch(50 60 70deg / .8))", {"format":"specifiedValue"}), "color-mix(in lch, lch(10 20 30 / 0.4), lch(50 60 70 / 0.8))", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch, lch(10 20 30deg / .4) 25%, lch(50 60 70deg / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 30deg / .4) 25%, lch(50 60 70deg / .8))", {"format":"specifiedValue"}), "color-mix(in lch, lch(10 20 30 / 0.4) 25%, lch(50 60 70 / 0.8) 75%)", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch, 25% lch(10 20 30deg / .4), lch(50 60 70deg / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, 25% lch(10 20 30deg / .4), lch(50 60 70deg / .8))", {"format":"specifiedValue"}), "color-mix(in lch, lch(10 20 30 / 0.4) 25%, lch(50 60 70 / 0.8) 75%)", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch, lch(10 20 30deg / .4), 25% lch(50 60 70deg / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 30deg / .4), 25% lch(50 60 70deg / .8))", {"format":"specifiedValue"}), "color-mix(in lch, lch(10 20 30 / 0.4) 75%, lch(50 60 70 / 0.8) 25%)", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch, lch(10 20 30deg / .4), lch(50 60 70deg / .8) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 30deg / .4), lch(50 60 70deg / .8) 25%)", {"format":"specifiedValue"}), "color-mix(in lch, lch(10 20 30 / 0.4) 75%, lch(50 60 70 / 0.8) 25%)", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch, lch(10 20 30deg / .4) 25%, lch(50 60 70deg / .8) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 30deg / .4) 25%, lch(50 60 70deg / .8) 75%)", {"format":"specifiedValue"}), "color-mix(in lch, lch(10 20 30 / 0.4) 25%, lch(50 60 70 / 0.8) 75%)", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch, lch(10 20 30deg / .4) 30%, lch(50 60 70deg / .8) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 30deg / .4) 30%, lch(50 60 70deg / .8) 90%)", {"format":"specifiedValue"}), "color-mix(in lch, lch(10 20 30 / 0.4) 30%, lch(50 60 70 / 0.8) 90%)", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch, lch(10 20 30deg / .4) 12.5%, lch(50 60 70deg / .8) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 30deg / .4) 12.5%, lch(50 60 70deg / .8) 37.5%)", {"format":"specifiedValue"}), "color-mix(in lch, lch(10 20 30 / 0.4) 12.5%, lch(50 60 70 / 0.8) 37.5%)", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch, lch(10 20 30deg / .4) 0%, lch(50 60 70deg / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 30deg / .4) 0%, lch(50 60 70deg / .8))", {"format":"specifiedValue"}), "color-mix(in lch, lch(10 20 30 / 0.4) 0%, lch(50 60 70 / 0.8) 100%)", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch, lch(100 0 40deg), lch(100 0 60deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(100 0 40deg), lch(100 0 60deg))", {"format":"specifiedValue"}), "color-mix(in lch, lch(100 0 40), lch(100 0 60))", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch, lch(100 0 60deg), lch(100 0 40deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(100 0 60deg), lch(100 0 40deg))", {"format":"specifiedValue"}), "color-mix(in lch, lch(100 0 60), lch(100 0 40))", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch, lch(100 0 50deg), lch(100 0 330deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(100 0 50deg), lch(100 0 330deg))", {"format":"specifiedValue"}), "color-mix(in lch, lch(100 0 50), lch(100 0 330))", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch, lch(100 0 330deg), lch(100 0 50deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(100 0 330deg), lch(100 0 50deg))", {"format":"specifiedValue"}), "color-mix(in lch, lch(100 0 330), lch(100 0 50))", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch, lch(100 0 20deg), lch(100 0 320deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(100 0 20deg), lch(100 0 320deg))", {"format":"specifiedValue"}), "color-mix(in lch, lch(100 0 20), lch(100 0 320))", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch, lch(100 0 320deg), lch(100 0 20deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(100 0 320deg), lch(100 0 20deg))", {"format":"specifiedValue"}), "color-mix(in lch, lch(100 0 320), lch(100 0 20))", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch shorter hue, lch(100 0 40deg), lch(100 0 60deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch shorter hue, lch(100 0 40deg), lch(100 0 60deg))", {"format":"specifiedValue"}), "color-mix(in lch, lch(100 0 40), lch(100 0 60))", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch shorter hue, lch(100 0 60deg), lch(100 0 40deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch shorter hue, lch(100 0 60deg), lch(100 0 40deg))", {"format":"specifiedValue"}), "color-mix(in lch, lch(100 0 60), lch(100 0 40))", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch shorter hue, lch(100 0 50deg), lch(100 0 330deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch shorter hue, lch(100 0 50deg), lch(100 0 330deg))", {"format":"specifiedValue"}), "color-mix(in lch, lch(100 0 50), lch(100 0 330))", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch shorter hue, lch(100 0 330deg), lch(100 0 50deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch shorter hue, lch(100 0 330deg), lch(100 0 50deg))", {"format":"specifiedValue"}), "color-mix(in lch, lch(100 0 330), lch(100 0 50))", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch shorter hue, lch(100 0 20deg), lch(100 0 320deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch shorter hue, lch(100 0 20deg), lch(100 0 320deg))", {"format":"specifiedValue"}), "color-mix(in lch, lch(100 0 20), lch(100 0 320))", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch shorter hue, lch(100 0 320deg), lch(100 0 20deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch shorter hue, lch(100 0 320deg), lch(100 0 20deg))", {"format":"specifiedValue"}), "color-mix(in lch, lch(100 0 320), lch(100 0 20))", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch longer hue, lch(100 0 40deg), lch(100 0 60deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch longer hue, lch(100 0 40deg), lch(100 0 60deg))", {"format":"specifiedValue"}), "color-mix(in lch longer hue, lch(100 0 40), lch(100 0 60))", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch longer hue, lch(100 0 60deg), lch(100 0 40deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch longer hue, lch(100 0 60deg), lch(100 0 40deg))", {"format":"specifiedValue"}), "color-mix(in lch longer hue, lch(100 0 60), lch(100 0 40))", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch longer hue, lch(100 0 50deg), lch(100 0 330deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch longer hue, lch(100 0 50deg), lch(100 0 330deg))", {"format":"specifiedValue"}), "color-mix(in lch longer hue, lch(100 0 50), lch(100 0 330))", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch longer hue, lch(100 0 330deg), lch(100 0 50deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch longer hue, lch(100 0 330deg), lch(100 0 50deg))", {"format":"specifiedValue"}), "color-mix(in lch longer hue, lch(100 0 330), lch(100 0 50))", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch longer hue, lch(100 0 20deg), lch(100 0 320deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch longer hue, lch(100 0 20deg), lch(100 0 320deg))", {"format":"specifiedValue"}), "color-mix(in lch longer hue, lch(100 0 20), lch(100 0 320))", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch longer hue, lch(100 0 320deg), lch(100 0 20deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch longer hue, lch(100 0 320deg), lch(100 0 20deg))", {"format":"specifiedValue"}), "color-mix(in lch longer hue, lch(100 0 320), lch(100 0 20))", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch increasing hue, lch(100 0 40deg), lch(100 0 60deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch increasing hue, lch(100 0 40deg), lch(100 0 60deg))", {"format":"specifiedValue"}), "color-mix(in lch increasing hue, lch(100 0 40), lch(100 0 60))", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch increasing hue, lch(100 0 60deg), lch(100 0 40deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch increasing hue, lch(100 0 60deg), lch(100 0 40deg))", {"format":"specifiedValue"}), "color-mix(in lch increasing hue, lch(100 0 60), lch(100 0 40))", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch increasing hue, lch(100 0 50deg), lch(100 0 330deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch increasing hue, lch(100 0 50deg), lch(100 0 330deg))", {"format":"specifiedValue"}), "color-mix(in lch increasing hue, lch(100 0 50), lch(100 0 330))", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch increasing hue, lch(100 0 330deg), lch(100 0 50deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch increasing hue, lch(100 0 330deg), lch(100 0 50deg))", {"format":"specifiedValue"}), "color-mix(in lch increasing hue, lch(100 0 330), lch(100 0 50))", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch increasing hue, lch(100 0 20deg), lch(100 0 320deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch increasing hue, lch(100 0 20deg), lch(100 0 320deg))", {"format":"specifiedValue"}), "color-mix(in lch increasing hue, lch(100 0 20), lch(100 0 320))", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch increasing hue, lch(100 0 320deg), lch(100 0 20deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch increasing hue, lch(100 0 320deg), lch(100 0 20deg))", {"format":"specifiedValue"}), "color-mix(in lch increasing hue, lch(100 0 320), lch(100 0 20))", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch decreasing hue, lch(100 0 40deg), lch(100 0 60deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch decreasing hue, lch(100 0 40deg), lch(100 0 60deg))", {"format":"specifiedValue"}), "color-mix(in lch decreasing hue, lch(100 0 40), lch(100 0 60))", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch decreasing hue, lch(100 0 60deg), lch(100 0 40deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch decreasing hue, lch(100 0 60deg), lch(100 0 40deg))", {"format":"specifiedValue"}), "color-mix(in lch decreasing hue, lch(100 0 60), lch(100 0 40))", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch decreasing hue, lch(100 0 50deg), lch(100 0 330deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch decreasing hue, lch(100 0 50deg), lch(100 0 330deg))", {"format":"specifiedValue"}), "color-mix(in lch decreasing hue, lch(100 0 50), lch(100 0 330))", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch decreasing hue, lch(100 0 330deg), lch(100 0 50deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch decreasing hue, lch(100 0 330deg), lch(100 0 50deg))", {"format":"specifiedValue"}), "color-mix(in lch decreasing hue, lch(100 0 330), lch(100 0 50))", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch decreasing hue, lch(100 0 20deg), lch(100 0 320deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch decreasing hue, lch(100 0 20deg), lch(100 0 320deg))", {"format":"specifiedValue"}), "color-mix(in lch decreasing hue, lch(100 0 20), lch(100 0 320))", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch decreasing hue, lch(100 0 320deg), lch(100 0 20deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch decreasing hue, lch(100 0 320deg), lch(100 0 20deg))", {"format":"specifiedValue"}), "color-mix(in lch decreasing hue, lch(100 0 320), lch(100 0 20))", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch, lch(none none none), lch(none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(none none none), lch(none none none))", {"format":"specifiedValue"}), "color-mix(in lch, lch(none none none), lch(none none none))", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch, lch(none none none), lch(50 60 70deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(none none none), lch(50 60 70deg))", {"format":"specifiedValue"}), "color-mix(in lch, lch(none none none), lch(50 60 70))", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch, lch(10 20 30deg), lch(none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 30deg), lch(none none none))", {"format":"specifiedValue"}), "color-mix(in lch, lch(10 20 30), lch(none none none))", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch, lch(10 20 none), lch(50 60 70deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 none), lch(50 60 70deg))", {"format":"specifiedValue"}), "color-mix(in lch, lch(10 20 none), lch(50 60 70))", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch, lch(10 20 30deg), lch(50 60 none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 30deg), lch(50 60 none))", {"format":"specifiedValue"}), "color-mix(in lch, lch(10 20 30), lch(50 60 none))", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch, lch(none 20 30deg), lch(50 none 70deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(none 20 30deg), lch(50 none 70deg))", {"format":"specifiedValue"}), "color-mix(in lch, lch(none 20 30), lch(50 none 70))", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch, lch(10 20 30deg / none), lch(50 60 70deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 30deg / none), lch(50 60 70deg))", {"format":"specifiedValue"}), "color-mix(in lch, lch(10 20 30 / none), lch(50 60 70))", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch, lch(10 20 30deg / none), lch(50 60 70deg / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 30deg / none), lch(50 60 70deg / 0.5))", {"format":"specifiedValue"}), "color-mix(in lch, lch(10 20 30 / none), lch(50 60 70 / 0.5))", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch, lch(10 20 30deg / none), lch(50 60 70deg / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 30deg / none), lch(50 60 70deg / none))", {"format":"specifiedValue"}), "color-mix(in lch, lch(10 20 30 / none), lch(50 60 70 / none))", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch, lch(10% 20 30deg) 0%, lch(50% 60 70deg) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10% 20 30deg) 0%, lch(50% 60 70deg) 0%)", {"format":"specifiedValue"}), "color-mix(in lch, lch(10 20 30) 0%, lch(50 60 70) 0%)", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(in lch, lch(10% 20 30deg / .4) 0%, lch(50% 60 70deg / .8) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10% 20 30deg / .4) 0%, lch(50% 60 70deg / .8) 0%)", {"format":"specifiedValue"}), "color-mix(in lch, lch(10 20 30 / 0.4) 0%, lch(50 60 70 / 0.8) 0%)", 0.0006);
  });
  it("[fuzzy_test_valid_color] color-mix(lch(10 20 30), lch(50 60 70))", () => {
    assertFuzzyColor(assert, resolve("color-mix(lch(10 20 30), lch(50 60 70))", {"format":"specifiedValue"}), "color-mix(lch(10 20 30), lch(50 60 70))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch, oklch(0.1 0.2 30deg), oklch(0.5 0.6 70deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg), oklch(0.5 0.6 70deg))", {"format":"specifiedValue"}), "color-mix(in oklch, oklch(0.1 0.2 30), oklch(0.5 0.6 70))", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch, oklch(0.1 0.2 30deg) 25%, oklch(0.5 0.6 70deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg) 25%, oklch(0.5 0.6 70deg))", {"format":"specifiedValue"}), "color-mix(in oklch, oklch(0.1 0.2 30) 25%, oklch(0.5 0.6 70) 75%)", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch, 25% oklch(0.1 0.2 30deg), oklch(0.5 0.6 70deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, 25% oklch(0.1 0.2 30deg), oklch(0.5 0.6 70deg))", {"format":"specifiedValue"}), "color-mix(in oklch, oklch(0.1 0.2 30) 25%, oklch(0.5 0.6 70) 75%)", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch, oklch(0.1 0.2 30deg), 25% oklch(0.5 0.6 70deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg), 25% oklch(0.5 0.6 70deg))", {"format":"specifiedValue"}), "color-mix(in oklch, oklch(0.1 0.2 30) 75%, oklch(0.5 0.6 70) 25%)", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch, oklch(0.1 0.2 30deg), oklch(0.5 0.6 70deg) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg), oklch(0.5 0.6 70deg) 25%)", {"format":"specifiedValue"}), "color-mix(in oklch, oklch(0.1 0.2 30) 75%, oklch(0.5 0.6 70) 25%)", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch, oklch(0.1 0.2 30deg) 25%, oklch(0.5 0.6 70deg) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg) 25%, oklch(0.5 0.6 70deg) 75%)", {"format":"specifiedValue"}), "color-mix(in oklch, oklch(0.1 0.2 30) 25%, oklch(0.5 0.6 70) 75%)", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch, oklch(0.1 0.2 30deg) 30%, oklch(0.5 0.6 70deg) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg) 30%, oklch(0.5 0.6 70deg) 90%)", {"format":"specifiedValue"}), "color-mix(in oklch, oklch(0.1 0.2 30) 30%, oklch(0.5 0.6 70) 90%)", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch, oklch(0.1 0.2 30deg) 12.5%, oklch(0.5 0.6 70deg) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg) 12.5%, oklch(0.5 0.6 70deg) 37.5%)", {"format":"specifiedValue"}), "color-mix(in oklch, oklch(0.1 0.2 30) 12.5%, oklch(0.5 0.6 70) 37.5%)", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch, oklch(0.1 0.2 30deg) 0%, oklch(0.5 0.6 70deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg) 0%, oklch(0.5 0.6 70deg))", {"format":"specifiedValue"}), "color-mix(in oklch, oklch(0.1 0.2 30) 0%, oklch(0.5 0.6 70) 100%)", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch, oklch(0.1 0.2 30deg / .4), oklch(0.5 0.6 70deg / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg / .4), oklch(0.5 0.6 70deg / .8))", {"format":"specifiedValue"}), "color-mix(in oklch, oklch(0.1 0.2 30 / 0.4), oklch(0.5 0.6 70 / 0.8))", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch, oklch(0.1 0.2 30deg / .4) 25%, oklch(0.5 0.6 70deg / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg / .4) 25%, oklch(0.5 0.6 70deg / .8))", {"format":"specifiedValue"}), "color-mix(in oklch, oklch(0.1 0.2 30 / 0.4) 25%, oklch(0.5 0.6 70 / 0.8) 75%)", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch, 25% oklch(0.1 0.2 30deg / .4), oklch(0.5 0.6 70deg / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, 25% oklch(0.1 0.2 30deg / .4), oklch(0.5 0.6 70deg / .8))", {"format":"specifiedValue"}), "color-mix(in oklch, oklch(0.1 0.2 30 / 0.4) 25%, oklch(0.5 0.6 70 / 0.8) 75%)", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch, oklch(0.1 0.2 30deg / .4), 25% oklch(0.5 0.6 70deg / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg / .4), 25% oklch(0.5 0.6 70deg / .8))", {"format":"specifiedValue"}), "color-mix(in oklch, oklch(0.1 0.2 30 / 0.4) 75%, oklch(0.5 0.6 70 / 0.8) 25%)", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch, oklch(0.1 0.2 30deg / .4), oklch(0.5 0.6 70deg / .8) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg / .4), oklch(0.5 0.6 70deg / .8) 25%)", {"format":"specifiedValue"}), "color-mix(in oklch, oklch(0.1 0.2 30 / 0.4) 75%, oklch(0.5 0.6 70 / 0.8) 25%)", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch, oklch(0.1 0.2 30deg / .4) 25%, oklch(0.5 0.6 70deg / .8) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg / .4) 25%, oklch(0.5 0.6 70deg / .8) 75%)", {"format":"specifiedValue"}), "color-mix(in oklch, oklch(0.1 0.2 30 / 0.4) 25%, oklch(0.5 0.6 70 / 0.8) 75%)", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch, oklch(0.1 0.2 30deg / .4) 30%, oklch(0.5 0.6 70deg / .8) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg / .4) 30%, oklch(0.5 0.6 70deg / .8) 90%)", {"format":"specifiedValue"}), "color-mix(in oklch, oklch(0.1 0.2 30 / 0.4) 30%, oklch(0.5 0.6 70 / 0.8) 90%)", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch, oklch(0.1 0.2 30deg / .4) 12.5%, oklch(0.5 0.6 70deg / .8) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg / .4) 12.5%, oklch(0.5 0.6 70deg / .8) 37.5%)", {"format":"specifiedValue"}), "color-mix(in oklch, oklch(0.1 0.2 30 / 0.4) 12.5%, oklch(0.5 0.6 70 / 0.8) 37.5%)", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch, oklch(0.1 0.2 30deg / .4) 0%, oklch(0.5 0.6 70deg / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg / .4) 0%, oklch(0.5 0.6 70deg / .8))", {"format":"specifiedValue"}), "color-mix(in oklch, oklch(0.1 0.2 30 / 0.4) 0%, oklch(0.5 0.6 70 / 0.8) 100%)", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch, oklch(1 0 40deg), oklch(1 0 60deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(1 0 40deg), oklch(1 0 60deg))", {"format":"specifiedValue"}), "color-mix(in oklch, oklch(1 0 40), oklch(1 0 60))", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch, oklch(1 0 60deg), oklch(1 0 40deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(1 0 60deg), oklch(1 0 40deg))", {"format":"specifiedValue"}), "color-mix(in oklch, oklch(1 0 60), oklch(1 0 40))", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch, oklch(1 0 50deg), oklch(1 0 330deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(1 0 50deg), oklch(1 0 330deg))", {"format":"specifiedValue"}), "color-mix(in oklch, oklch(1 0 50), oklch(1 0 330))", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch, oklch(1 0 330deg), oklch(1 0 50deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(1 0 330deg), oklch(1 0 50deg))", {"format":"specifiedValue"}), "color-mix(in oklch, oklch(1 0 330), oklch(1 0 50))", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch, oklch(1 0 20deg), oklch(1 0 320deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(1 0 20deg), oklch(1 0 320deg))", {"format":"specifiedValue"}), "color-mix(in oklch, oklch(1 0 20), oklch(1 0 320))", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch, oklch(1 0 320deg), oklch(1 0 20deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(1 0 320deg), oklch(1 0 20deg))", {"format":"specifiedValue"}), "color-mix(in oklch, oklch(1 0 320), oklch(1 0 20))", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch shorter hue, oklch(1 0 40deg), oklch(1 0 60deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch shorter hue, oklch(1 0 40deg), oklch(1 0 60deg))", {"format":"specifiedValue"}), "color-mix(in oklch, oklch(1 0 40), oklch(1 0 60))", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch shorter hue, oklch(1 0 60deg), oklch(1 0 40deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch shorter hue, oklch(1 0 60deg), oklch(1 0 40deg))", {"format":"specifiedValue"}), "color-mix(in oklch, oklch(1 0 60), oklch(1 0 40))", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch shorter hue, oklch(1 0 50deg), oklch(1 0 330deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch shorter hue, oklch(1 0 50deg), oklch(1 0 330deg))", {"format":"specifiedValue"}), "color-mix(in oklch, oklch(1 0 50), oklch(1 0 330))", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch shorter hue, oklch(1 0 330deg), oklch(1 0 50deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch shorter hue, oklch(1 0 330deg), oklch(1 0 50deg))", {"format":"specifiedValue"}), "color-mix(in oklch, oklch(1 0 330), oklch(1 0 50))", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch shorter hue, oklch(1 0 20deg), oklch(1 0 320deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch shorter hue, oklch(1 0 20deg), oklch(1 0 320deg))", {"format":"specifiedValue"}), "color-mix(in oklch, oklch(1 0 20), oklch(1 0 320))", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch shorter hue, oklch(1 0 320deg), oklch(1 0 20deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch shorter hue, oklch(1 0 320deg), oklch(1 0 20deg))", {"format":"specifiedValue"}), "color-mix(in oklch, oklch(1 0 320), oklch(1 0 20))", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch longer hue, oklch(1 0 40deg), oklch(1 0 60deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch longer hue, oklch(1 0 40deg), oklch(1 0 60deg))", {"format":"specifiedValue"}), "color-mix(in oklch longer hue, oklch(1 0 40), oklch(1 0 60))", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch longer hue, oklch(1 0 60deg), oklch(1 0 40deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch longer hue, oklch(1 0 60deg), oklch(1 0 40deg))", {"format":"specifiedValue"}), "color-mix(in oklch longer hue, oklch(1 0 60), oklch(1 0 40))", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch longer hue, oklch(1 0 50deg), oklch(1 0 330deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch longer hue, oklch(1 0 50deg), oklch(1 0 330deg))", {"format":"specifiedValue"}), "color-mix(in oklch longer hue, oklch(1 0 50), oklch(1 0 330))", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch longer hue, oklch(1 0 330deg), oklch(1 0 50deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch longer hue, oklch(1 0 330deg), oklch(1 0 50deg))", {"format":"specifiedValue"}), "color-mix(in oklch longer hue, oklch(1 0 330), oklch(1 0 50))", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch longer hue, oklch(1 0 20deg), oklch(1 0 320deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch longer hue, oklch(1 0 20deg), oklch(1 0 320deg))", {"format":"specifiedValue"}), "color-mix(in oklch longer hue, oklch(1 0 20), oklch(1 0 320))", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch longer hue, oklch(1 0 320deg), oklch(1 0 20deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch longer hue, oklch(1 0 320deg), oklch(1 0 20deg))", {"format":"specifiedValue"}), "color-mix(in oklch longer hue, oklch(1 0 320), oklch(1 0 20))", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch increasing hue, oklch(1 0 40deg), oklch(1 0 60deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch increasing hue, oklch(1 0 40deg), oklch(1 0 60deg))", {"format":"specifiedValue"}), "color-mix(in oklch increasing hue, oklch(1 0 40), oklch(1 0 60))", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch increasing hue, oklch(1 0 60deg), oklch(1 0 40deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch increasing hue, oklch(1 0 60deg), oklch(1 0 40deg))", {"format":"specifiedValue"}), "color-mix(in oklch increasing hue, oklch(1 0 60), oklch(1 0 40))", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch increasing hue, oklch(1 0 50deg), oklch(1 0 330deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch increasing hue, oklch(1 0 50deg), oklch(1 0 330deg))", {"format":"specifiedValue"}), "color-mix(in oklch increasing hue, oklch(1 0 50), oklch(1 0 330))", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch increasing hue, oklch(1 0 330deg), oklch(1 0 50deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch increasing hue, oklch(1 0 330deg), oklch(1 0 50deg))", {"format":"specifiedValue"}), "color-mix(in oklch increasing hue, oklch(1 0 330), oklch(1 0 50))", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch increasing hue, oklch(1 0 20deg), oklch(1 0 320deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch increasing hue, oklch(1 0 20deg), oklch(1 0 320deg))", {"format":"specifiedValue"}), "color-mix(in oklch increasing hue, oklch(1 0 20), oklch(1 0 320))", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch increasing hue, oklch(1 0 320deg), oklch(1 0 20deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch increasing hue, oklch(1 0 320deg), oklch(1 0 20deg))", {"format":"specifiedValue"}), "color-mix(in oklch increasing hue, oklch(1 0 320), oklch(1 0 20))", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch decreasing hue, oklch(1 0 40deg), oklch(1 0 60deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch decreasing hue, oklch(1 0 40deg), oklch(1 0 60deg))", {"format":"specifiedValue"}), "color-mix(in oklch decreasing hue, oklch(1 0 40), oklch(1 0 60))", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch decreasing hue, oklch(1 0 60deg), oklch(1 0 40deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch decreasing hue, oklch(1 0 60deg), oklch(1 0 40deg))", {"format":"specifiedValue"}), "color-mix(in oklch decreasing hue, oklch(1 0 60), oklch(1 0 40))", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch decreasing hue, oklch(1 0 50deg), oklch(1 0 330deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch decreasing hue, oklch(1 0 50deg), oklch(1 0 330deg))", {"format":"specifiedValue"}), "color-mix(in oklch decreasing hue, oklch(1 0 50), oklch(1 0 330))", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch decreasing hue, oklch(1 0 330deg), oklch(1 0 50deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch decreasing hue, oklch(1 0 330deg), oklch(1 0 50deg))", {"format":"specifiedValue"}), "color-mix(in oklch decreasing hue, oklch(1 0 330), oklch(1 0 50))", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch decreasing hue, oklch(1 0 20deg), oklch(1 0 320deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch decreasing hue, oklch(1 0 20deg), oklch(1 0 320deg))", {"format":"specifiedValue"}), "color-mix(in oklch decreasing hue, oklch(1 0 20), oklch(1 0 320))", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch decreasing hue, oklch(1 0 320deg), oklch(1 0 20deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch decreasing hue, oklch(1 0 320deg), oklch(1 0 20deg))", {"format":"specifiedValue"}), "color-mix(in oklch decreasing hue, oklch(1 0 320), oklch(1 0 20))", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch, oklch(none none none), oklch(none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(none none none), oklch(none none none))", {"format":"specifiedValue"}), "color-mix(in oklch, oklch(none none none), oklch(none none none))", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch, oklch(none none none), oklch(0.5 0.6 70deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(none none none), oklch(0.5 0.6 70deg))", {"format":"specifiedValue"}), "color-mix(in oklch, oklch(none none none), oklch(0.5 0.6 70))", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch, oklch(0.1 0.2 30deg), oklch(none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg), oklch(none none none))", {"format":"specifiedValue"}), "color-mix(in oklch, oklch(0.1 0.2 30), oklch(none none none))", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch, oklch(0.1 0.2 none), oklch(0.5 0.6 70deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 none), oklch(0.5 0.6 70deg))", {"format":"specifiedValue"}), "color-mix(in oklch, oklch(0.1 0.2 none), oklch(0.5 0.6 70))", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch, oklch(0.1 0.2 30deg), oklch(0.5 0.6 none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg), oklch(0.5 0.6 none))", {"format":"specifiedValue"}), "color-mix(in oklch, oklch(0.1 0.2 30), oklch(0.5 0.6 none))", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch, oklch(none 0.2 30deg), oklch(0.5 none 70deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(none 0.2 30deg), oklch(0.5 none 70deg))", {"format":"specifiedValue"}), "color-mix(in oklch, oklch(none 0.2 30), oklch(0.5 none 70))", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch, oklch(0.1 0.2 30deg / none), oklch(0.5 0.6 70deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg / none), oklch(0.5 0.6 70deg))", {"format":"specifiedValue"}), "color-mix(in oklch, oklch(0.1 0.2 30 / none), oklch(0.5 0.6 70))", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch, oklch(0.1 0.2 30deg / none), oklch(0.5 0.6 70deg / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg / none), oklch(0.5 0.6 70deg / 0.5))", {"format":"specifiedValue"}), "color-mix(in oklch, oklch(0.1 0.2 30 / none), oklch(0.5 0.6 70 / 0.5))", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch, oklch(0.1 0.2 30deg / none), oklch(0.5 0.6 70deg / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg / none), oklch(0.5 0.6 70deg / none))", {"format":"specifiedValue"}), "color-mix(in oklch, oklch(0.1 0.2 30 / none), oklch(0.5 0.6 70 / none))", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch, oklch(10% 20 30deg) 0%, oklch(50% 60 70deg) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(10% 20 30deg) 0%, oklch(50% 60 70deg) 0%)", {"format":"specifiedValue"}), "color-mix(in oklch, oklch(0.1 20 30) 0%, oklch(0.5 60 70) 0%)", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch, oklch(10% 20 30deg / .4) 0%, oklch(50% 60 70deg / .8) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(10% 20 30deg / .4) 0%, oklch(50% 60 70deg / .8) 0%)", {"format":"specifiedValue"}), "color-mix(in oklch, oklch(0.1 20 30 / 0.4) 0%, oklch(0.5 60 70 / 0.8) 0%)", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(oklch(0.1 20 30), oklch(0.5 60 70))", () => {
    assertFuzzyColor(assert, resolve("color-mix(oklch(0.1 20 30), oklch(0.5 60 70))", {"format":"specifiedValue"}), "color-mix(oklch(0.1 20 30), oklch(0.5 60 70))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in lab, lab(10 20 30), lab(50 60 70))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30), lab(50 60 70))", {"format":"specifiedValue"}), "color-mix(in lab, lab(10 20 30), lab(50 60 70))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in lab, lab(10 20 30) 25%, lab(50 60 70))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30) 25%, lab(50 60 70))", {"format":"specifiedValue"}), "color-mix(in lab, lab(10 20 30) 25%, lab(50 60 70) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in lab, 25% lab(10 20 30), lab(50 60 70))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, 25% lab(10 20 30), lab(50 60 70))", {"format":"specifiedValue"}), "color-mix(in lab, lab(10 20 30) 25%, lab(50 60 70) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in lab, lab(10 20 30), 25% lab(50 60 70))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30), 25% lab(50 60 70))", {"format":"specifiedValue"}), "color-mix(in lab, lab(10 20 30) 75%, lab(50 60 70) 25%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in lab, lab(10 20 30), lab(50 60 70) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30), lab(50 60 70) 25%)", {"format":"specifiedValue"}), "color-mix(in lab, lab(10 20 30) 75%, lab(50 60 70) 25%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in lab, lab(10 20 30) 25%, lab(50 60 70) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30) 25%, lab(50 60 70) 75%)", {"format":"specifiedValue"}), "color-mix(in lab, lab(10 20 30) 25%, lab(50 60 70) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in lab, lab(10 20 30) 30%, lab(50 60 70) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30) 30%, lab(50 60 70) 90%)", {"format":"specifiedValue"}), "color-mix(in lab, lab(10 20 30) 30%, lab(50 60 70) 90%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in lab, lab(10 20 30) 12.5%, lab(50 60 70) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30) 12.5%, lab(50 60 70) 37.5%)", {"format":"specifiedValue"}), "color-mix(in lab, lab(10 20 30) 12.5%, lab(50 60 70) 37.5%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in lab, lab(10 20 30) 0%, lab(50 60 70))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30) 0%, lab(50 60 70))", {"format":"specifiedValue"}), "color-mix(in lab, lab(10 20 30) 0%, lab(50 60 70) 100%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in lab, lab(10 20 30 / .4), lab(50 60 70 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30 / .4), lab(50 60 70 / .8))", {"format":"specifiedValue"}), "color-mix(in lab, lab(10 20 30 / 0.4), lab(50 60 70 / 0.8))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in lab, lab(10 20 30 / .4) 25%, lab(50 60 70 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30 / .4) 25%, lab(50 60 70 / .8))", {"format":"specifiedValue"}), "color-mix(in lab, lab(10 20 30 / 0.4) 25%, lab(50 60 70 / 0.8) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in lab, 25% lab(10 20 30 / .4), lab(50 60 70 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, 25% lab(10 20 30 / .4), lab(50 60 70 / .8))", {"format":"specifiedValue"}), "color-mix(in lab, lab(10 20 30 / 0.4) 25%, lab(50 60 70 / 0.8) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in lab, lab(10 20 30 / .4), 25% lab(50 60 70 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30 / .4), 25% lab(50 60 70 / .8))", {"format":"specifiedValue"}), "color-mix(in lab, lab(10 20 30 / 0.4) 75%, lab(50 60 70 / 0.8) 25%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in lab, lab(10 20 30 / .4), lab(50 60 70 / .8) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30 / .4), lab(50 60 70 / .8) 25%)", {"format":"specifiedValue"}), "color-mix(in lab, lab(10 20 30 / 0.4) 75%, lab(50 60 70 / 0.8) 25%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in lab, lab(10 20 30 / .4) 25%, lab(50 60 70 / .8) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30 / .4) 25%, lab(50 60 70 / .8) 75%)", {"format":"specifiedValue"}), "color-mix(in lab, lab(10 20 30 / 0.4) 25%, lab(50 60 70 / 0.8) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in lab, lab(10 20 30 / .4) 30%, lab(50 60 70 / .8) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30 / .4) 30%, lab(50 60 70 / .8) 90%)", {"format":"specifiedValue"}), "color-mix(in lab, lab(10 20 30 / 0.4) 30%, lab(50 60 70 / 0.8) 90%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in lab, lab(10 20 30 / .4) 12.5%, lab(50 60 70 / .8) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30 / .4) 12.5%, lab(50 60 70 / .8) 37.5%)", {"format":"specifiedValue"}), "color-mix(in lab, lab(10 20 30 / 0.4) 12.5%, lab(50 60 70 / 0.8) 37.5%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in lab, lab(10 20 30 / .4) 0%, lab(50 60 70 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30 / .4) 0%, lab(50 60 70 / .8))", {"format":"specifiedValue"}), "color-mix(in lab, lab(10 20 30 / 0.4) 0%, lab(50 60 70 / 0.8) 100%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in lab, lab(none none none), lab(none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(none none none), lab(none none none))", {"format":"specifiedValue"}), "color-mix(in lab, lab(none none none), lab(none none none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in lab, lab(none none none), lab(50 60 70))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(none none none), lab(50 60 70))", {"format":"specifiedValue"}), "color-mix(in lab, lab(none none none), lab(50 60 70))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in lab, lab(10 20 30), lab(none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30), lab(none none none))", {"format":"specifiedValue"}), "color-mix(in lab, lab(10 20 30), lab(none none none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in lab, lab(10 20 none), lab(50 60 70))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 none), lab(50 60 70))", {"format":"specifiedValue"}), "color-mix(in lab, lab(10 20 none), lab(50 60 70))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in lab, lab(10 20 30), lab(50 60 none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30), lab(50 60 none))", {"format":"specifiedValue"}), "color-mix(in lab, lab(10 20 30), lab(50 60 none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in lab, lab(none 20 30), lab(50 none 70))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(none 20 30), lab(50 none 70))", {"format":"specifiedValue"}), "color-mix(in lab, lab(none 20 30), lab(50 none 70))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in lab, lab(10 20 30 / none), lab(50 60 70))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30 / none), lab(50 60 70))", {"format":"specifiedValue"}), "color-mix(in lab, lab(10 20 30 / none), lab(50 60 70))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in lab, lab(10 20 30 / none), lab(50 60 70 / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30 / none), lab(50 60 70 / 0.5))", {"format":"specifiedValue"}), "color-mix(in lab, lab(10 20 30 / none), lab(50 60 70 / 0.5))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in lab, lab(10 20 30 / none), lab(50 60 70 / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30 / none), lab(50 60 70 / none))", {"format":"specifiedValue"}), "color-mix(in lab, lab(10 20 30 / none), lab(50 60 70 / none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in lab, lab(10% 20 30) 0%, lab(50% 60 70) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10% 20 30) 0%, lab(50% 60 70) 0%)", {"format":"specifiedValue"}), "color-mix(in lab, lab(10 20 30) 0%, lab(50 60 70) 0%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in lab, lab(10% 20 30 / .4) 0%, lab(50% 60 70 / .8) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10% 20 30 / .4) 0%, lab(50% 60 70 / .8) 0%)", {"format":"specifiedValue"}), "color-mix(in lab, lab(10 20 30 / 0.4) 0%, lab(50 60 70 / 0.8) 0%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(lab(10 20 30), lab(50 60 70))", () => {
    assertFuzzyColor(assert, resolve("color-mix(lab(10 20 30), lab(50 60 70))", {"format":"specifiedValue"}), "color-mix(lab(10 20 30), lab(50 60 70))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklab, oklab(0.1 0.2 0.3), oklab(0.5 0.6 0.7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3), oklab(0.5 0.6 0.7))", {"format":"specifiedValue"}), "color-mix(oklab(0.1 0.2 0.3), oklab(0.5 0.6 0.7))", 0.0004);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklab, oklab(0.1 0.2 0.3) 25%, oklab(0.5 0.6 0.7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3) 25%, oklab(0.5 0.6 0.7))", {"format":"specifiedValue"}), "color-mix(oklab(0.1 0.2 0.3) 25%, oklab(0.5 0.6 0.7) 75%)", 0.0004);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklab, 25% oklab(0.1 0.2 0.3), oklab(0.5 0.6 0.7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, 25% oklab(0.1 0.2 0.3), oklab(0.5 0.6 0.7))", {"format":"specifiedValue"}), "color-mix(oklab(0.1 0.2 0.3) 25%, oklab(0.5 0.6 0.7) 75%)", 0.0004);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklab, oklab(0.1 0.2 0.3), 25% oklab(0.5 0.6 0.7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3), 25% oklab(0.5 0.6 0.7))", {"format":"specifiedValue"}), "color-mix(oklab(0.1 0.2 0.3) 75%, oklab(0.5 0.6 0.7) 25%)", 0.0004);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklab, oklab(0.1 0.2 0.3), oklab(0.5 0.6 0.7) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3), oklab(0.5 0.6 0.7) 25%)", {"format":"specifiedValue"}), "color-mix(oklab(0.1 0.2 0.3) 75%, oklab(0.5 0.6 0.7) 25%)", 0.0004);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklab, oklab(0.1 0.2 0.3) 25%, oklab(0.5 0.6 0.7) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3) 25%, oklab(0.5 0.6 0.7) 75%)", {"format":"specifiedValue"}), "color-mix(oklab(0.1 0.2 0.3) 25%, oklab(0.5 0.6 0.7) 75%)", 0.0004);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklab, oklab(0.1 0.2 0.3) 30%, oklab(0.5 0.6 0.7) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3) 30%, oklab(0.5 0.6 0.7) 90%)", {"format":"specifiedValue"}), "color-mix(oklab(0.1 0.2 0.3) 30%, oklab(0.5 0.6 0.7) 90%)", 0.0004);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklab, oklab(0.1 0.2 0.3) 12.5%, oklab(0.5 0.6 0.7) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3) 12.5%, oklab(0.5 0.6 0.7) 37.5%)", {"format":"specifiedValue"}), "color-mix(oklab(0.1 0.2 0.3) 12.5%, oklab(0.5 0.6 0.7) 37.5%)", 0.0004);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklab, oklab(0.1 0.2 0.3) 0%, oklab(0.5 0.6 0.7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3) 0%, oklab(0.5 0.6 0.7))", {"format":"specifiedValue"}), "color-mix(oklab(0.1 0.2 0.3) 0%, oklab(0.5 0.6 0.7) 100%)", 0.0004);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklab, oklab(0.1 0.2 0.3 / .4), oklab(0.5 0.6 0.7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3 / .4), oklab(0.5 0.6 0.7 / .8))", {"format":"specifiedValue"}), "color-mix(oklab(0.1 0.2 0.3 / 0.4), oklab(0.5 0.6 0.7 / 0.8))", 0.0004);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklab, oklab(0.1 0.2 0.3 / .4) 25%, oklab(0.5 0.6 0.7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3 / .4) 25%, oklab(0.5 0.6 0.7 / .8))", {"format":"specifiedValue"}), "color-mix(oklab(0.1 0.2 0.3 / 0.4) 25%, oklab(0.5 0.6 0.7 / 0.8) 75%)", 0.0004);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklab, 25% oklab(0.1 0.2 0.3 / .4), oklab(0.5 0.6 0.7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, 25% oklab(0.1 0.2 0.3 / .4), oklab(0.5 0.6 0.7 / .8))", {"format":"specifiedValue"}), "color-mix(oklab(0.1 0.2 0.3 / 0.4) 25%, oklab(0.5 0.6 0.7 / 0.8) 75%)", 0.0004);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklab, oklab(0.1 0.2 0.3 / .4), 25% oklab(0.5 0.6 0.7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3 / .4), 25% oklab(0.5 0.6 0.7 / .8))", {"format":"specifiedValue"}), "color-mix(oklab(0.1 0.2 0.3 / 0.4) 75%, oklab(0.5 0.6 0.7 / 0.8) 25%)", 0.0004);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklab, oklab(0.1 0.2 0.3 / .4), oklab(0.5 0.6 0.7 / .8) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3 / .4), oklab(0.5 0.6 0.7 / .8) 25%)", {"format":"specifiedValue"}), "color-mix(oklab(0.1 0.2 0.3 / 0.4) 75%, oklab(0.5 0.6 0.7 / 0.8) 25%)", 0.0004);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklab, oklab(0.1 0.2 0.3 / .4) 25%, oklab(0.5 0.6 0.7 / .8) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3 / .4) 25%, oklab(0.5 0.6 0.7 / .8) 75%)", {"format":"specifiedValue"}), "color-mix(oklab(0.1 0.2 0.3 / 0.4) 25%, oklab(0.5 0.6 0.7 / 0.8) 75%)", 0.0004);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklab, oklab(0.1 0.2 0.3 / .4) 30%, oklab(0.5 0.6 0.7 / .8) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3 / .4) 30%, oklab(0.5 0.6 0.7 / .8) 90%)", {"format":"specifiedValue"}), "color-mix(oklab(0.1 0.2 0.3 / 0.4) 30%, oklab(0.5 0.6 0.7 / 0.8) 90%)", 0.0004);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklab, oklab(0.1 0.2 0.3 / .4) 12.5%, oklab(0.5 0.6 0.7 / .8) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3 / .4) 12.5%, oklab(0.5 0.6 0.7 / .8) 37.5%)", {"format":"specifiedValue"}), "color-mix(oklab(0.1 0.2 0.3 / 0.4) 12.5%, oklab(0.5 0.6 0.7 / 0.8) 37.5%)", 0.0004);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklab, oklab(0.1 0.2 0.3 / .4) 0%, oklab(0.5 0.6 0.7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3 / .4) 0%, oklab(0.5 0.6 0.7 / .8))", {"format":"specifiedValue"}), "color-mix(oklab(0.1 0.2 0.3 / 0.4) 0%, oklab(0.5 0.6 0.7 / 0.8) 100%)", 0.0004);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklab, oklab(none none none), oklab(none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(none none none), oklab(none none none))", {"format":"specifiedValue"}), "color-mix(oklab(none none none), oklab(none none none))", 0.0004);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklab, oklab(none none none), oklab(0.5 0.6 0.7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(none none none), oklab(0.5 0.6 0.7))", {"format":"specifiedValue"}), "color-mix(oklab(none none none), oklab(0.5 0.6 0.7))", 0.0004);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklab, oklab(0.1 0.2 0.3), oklab(none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3), oklab(none none none))", {"format":"specifiedValue"}), "color-mix(oklab(0.1 0.2 0.3), oklab(none none none))", 0.0004);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklab, oklab(0.1 0.2 none), oklab(0.5 0.6 0.7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 none), oklab(0.5 0.6 0.7))", {"format":"specifiedValue"}), "color-mix(oklab(0.1 0.2 none), oklab(0.5 0.6 0.7))", 0.0004);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklab, oklab(0.1 0.2 0.3), oklab(0.5 0.6 none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3), oklab(0.5 0.6 none))", {"format":"specifiedValue"}), "color-mix(oklab(0.1 0.2 0.3), oklab(0.5 0.6 none))", 0.0004);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklab, oklab(none 0.2 0.3), oklab(0.5 none 0.7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(none 0.2 0.3), oklab(0.5 none 0.7))", {"format":"specifiedValue"}), "color-mix(oklab(none 0.2 0.3), oklab(0.5 none 0.7))", 0.0004);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklab, oklab(0.1 0.2 0.3 / none), oklab(0.5 0.6 0.7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3 / none), oklab(0.5 0.6 0.7))", {"format":"specifiedValue"}), "color-mix(oklab(0.1 0.2 0.3 / none), oklab(0.5 0.6 0.7))", 0.0004);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklab, oklab(0.1 0.2 0.3 / none), oklab(0.5 0.6 0.7 / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3 / none), oklab(0.5 0.6 0.7 / 0.5))", {"format":"specifiedValue"}), "color-mix(oklab(0.1 0.2 0.3 / none), oklab(0.5 0.6 0.7 / 0.5))", 0.0004);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklab, oklab(0.1 0.2 0.3 / none), oklab(0.5 0.6 0.7 / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3 / none), oklab(0.5 0.6 0.7 / none))", {"format":"specifiedValue"}), "color-mix(oklab(0.1 0.2 0.3 / none), oklab(0.5 0.6 0.7 / none))", 0.0004);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklab, oklab(10% 20 30) 0%, oklab(50% 60 70) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(10% 20 30) 0%, oklab(50% 60 70) 0%)", {"format":"specifiedValue"}), "color-mix(oklab(0.1 20 30) 0%, oklab(0.5 60 70) 0%)", 0.0004);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklab, oklab(10% 20 30 / .4) 0%, oklab(50% 60 70 / .8) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(10% 20 30 / .4) 0%, oklab(50% 60 70 / .8) 0%)", {"format":"specifiedValue"}), "color-mix(oklab(0.1 20 30 / 0.4) 0%, oklab(0.5 60 70 / 0.8) 0%)", 0.0004);
  });
  it("[fuzzy_test_valid_color] color-mix(oklab(0.1 0.2 0.3), oklab(0.5 0.6 0.7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(oklab(0.1 0.2 0.3), oklab(0.5 0.6 0.7))", {"format":"specifiedValue"}), "color-mix(oklab(0.1 0.2 0.3), oklab(0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, color(srgb .1 .2 .3), color(srgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3), color(srgb .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in srgb, color(srgb 0.1 0.2 0.3), color(srgb 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, 50% color(srgb .1 .2 .3), color(srgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, 50% color(srgb .1 .2 .3), color(srgb .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in srgb, color(srgb 0.1 0.2 0.3), color(srgb 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, color(srgb .1 .2 .3), 50% color(srgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3), 50% color(srgb .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in srgb, color(srgb 0.1 0.2 0.3), color(srgb 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, color(srgb .1 .2 .3) 25%, color(srgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3) 25%, color(srgb .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in srgb, color(srgb 0.1 0.2 0.3) 25%, color(srgb 0.5 0.6 0.7) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, color(srgb .1 .2 .3), color(srgb .5 .6 .7) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3), color(srgb .5 .6 .7) 25%)", {"format":"specifiedValue"}), "color-mix(in srgb, color(srgb 0.1 0.2 0.3) 75%, color(srgb 0.5 0.6 0.7) 25%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, color(srgb .1 .2 .3) 25%, color(srgb .5 .6 .7) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3) 25%, color(srgb .5 .6 .7) 75%)", {"format":"specifiedValue"}), "color-mix(in srgb, color(srgb 0.1 0.2 0.3) 25%, color(srgb 0.5 0.6 0.7) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, color(srgb .1 .2 .3) 30%, color(srgb .5 .6 .7) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3) 30%, color(srgb .5 .6 .7) 90%)", {"format":"specifiedValue"}), "color-mix(in srgb, color(srgb 0.1 0.2 0.3) 30%, color(srgb 0.5 0.6 0.7) 90%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, color(srgb .1 .2 .3) 12.5%, color(srgb .5 .6 .7) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3) 12.5%, color(srgb .5 .6 .7) 37.5%)", {"format":"specifiedValue"}), "color-mix(in srgb, color(srgb 0.1 0.2 0.3) 12.5%, color(srgb 0.5 0.6 0.7) 37.5%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, color(srgb .1 .2 .3) 0%, color(srgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3) 0%, color(srgb .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in srgb, color(srgb 0.1 0.2 0.3) 0%, color(srgb 0.5 0.6 0.7) 100%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, color(srgb .1 .2 .3 / .5), color(srgb .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3 / .5), color(srgb .5 .6 .7 / .8))", {"format":"specifiedValue"}), "color-mix(in srgb, color(srgb 0.1 0.2 0.3 / 0.5), color(srgb 0.5 0.6 0.7 / 0.8))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, color(srgb .1 .2 .3 / .4) 25%, color(srgb .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3 / .4) 25%, color(srgb .5 .6 .7 / .8))", {"format":"specifiedValue"}), "color-mix(in srgb, color(srgb 0.1 0.2 0.3 / 0.4) 25%, color(srgb 0.5 0.6 0.7 / 0.8) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, color(srgb .1 .2 .3 / .4), color(srgb .5 .6 .7 / .8) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3 / .4), color(srgb .5 .6 .7 / .8) 25%)", {"format":"specifiedValue"}), "color-mix(in srgb, color(srgb 0.1 0.2 0.3 / 0.4) 75%, color(srgb 0.5 0.6 0.7 / 0.8) 25%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, color(srgb .1 .2 .3 / .4) 25%, color(srgb .5 .6 .7 / .8) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3 / .4) 25%, color(srgb .5 .6 .7 / .8) 75%)", {"format":"specifiedValue"}), "color-mix(in srgb, color(srgb 0.1 0.2 0.3 / 0.4) 25%, color(srgb 0.5 0.6 0.7 / 0.8) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, color(srgb .1 .2 .3 / .4) 30%, color(srgb .5 .6 .7 / .8) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3 / .4) 30%, color(srgb .5 .6 .7 / .8) 90%)", {"format":"specifiedValue"}), "color-mix(in srgb, color(srgb 0.1 0.2 0.3 / 0.4) 30%, color(srgb 0.5 0.6 0.7 / 0.8) 90%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, color(srgb .1 .2 .3 / .4) 12.5%, color(srgb .5 .6 .7 / .8) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3 / .4) 12.5%, color(srgb .5 .6 .7 / .8) 37.5%)", {"format":"specifiedValue"}), "color-mix(in srgb, color(srgb 0.1 0.2 0.3 / 0.4) 12.5%, color(srgb 0.5 0.6 0.7 / 0.8) 37.5%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, color(srgb .1 .2 .3 / .4) 0%, color(srgb .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3 / .4) 0%, color(srgb .5 .6 .7 / .8))", {"format":"specifiedValue"}), "color-mix(in srgb, color(srgb 0.1 0.2 0.3 / 0.4) 0%, color(srgb 0.5 0.6 0.7 / 0.8) 100%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, color(srgb 2 3 4 / 5), color(srgb 4 6 8 / 10))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb 2 3 4 / 5), color(srgb 4 6 8 / 10))", {"format":"specifiedValue"}), "color-mix(in srgb, color(srgb 2 3 4), color(srgb 4 6 8))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, color(srgb -2 -3 -4), color(srgb -4 -6 -8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb -2 -3 -4), color(srgb -4 -6 -8))", {"format":"specifiedValue"}), "color-mix(in srgb, color(srgb -2 -3 -4), color(srgb -4 -6 -8))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, color(srgb -2 -3 -4 / -5), color(srgb -4 -6 -8 / -10))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb -2 -3 -4 / -5), color(srgb -4 -6 -8 / -10))", {"format":"specifiedValue"}), "color-mix(in srgb, color(srgb -2 -3 -4 / 0), color(srgb -4 -6 -8 / 0))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, color(srgb none none none), color(srgb none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb none none none), color(srgb none none none))", {"format":"specifiedValue"}), "color-mix(in srgb, color(srgb none none none), color(srgb none none none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, color(srgb none none none), color(srgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb none none none), color(srgb .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in srgb, color(srgb none none none), color(srgb 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, color(srgb .1 .2 .3), color(srgb none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3), color(srgb none none none))", {"format":"specifiedValue"}), "color-mix(in srgb, color(srgb 0.1 0.2 0.3), color(srgb none none none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, color(srgb .1 .2 none), color(srgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 none), color(srgb .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in srgb, color(srgb 0.1 0.2 none), color(srgb 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, color(srgb .1 .2 .3), color(srgb .5 .6 none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3), color(srgb .5 .6 none))", {"format":"specifiedValue"}), "color-mix(in srgb, color(srgb 0.1 0.2 0.3), color(srgb 0.5 0.6 none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, color(srgb none .2 .3), color(srgb .5 none .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb none .2 .3), color(srgb .5 none .7))", {"format":"specifiedValue"}), "color-mix(in srgb, color(srgb none 0.2 0.3), color(srgb 0.5 none 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, color(srgb .1 .2 .3 / none), color(srgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3 / none), color(srgb .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in srgb, color(srgb 0.1 0.2 0.3 / none), color(srgb 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, color(srgb .1 .2 .3 / none), color(srgb .5 .6 .7 / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3 / none), color(srgb .5 .6 .7 / 0.5))", {"format":"specifiedValue"}), "color-mix(in srgb, color(srgb 0.1 0.2 0.3 / none), color(srgb 0.5 0.6 0.7 / 0.5))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, color(srgb .1 .2 .3 / none), color(srgb .5 .6 .7 / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3 / none), color(srgb .5 .6 .7 / none))", {"format":"specifiedValue"}), "color-mix(in srgb, color(srgb 0.1 0.2 0.3 / none), color(srgb 0.5 0.6 0.7 / none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, color(srgb .1 .2 .3) 0%, color(srgb .5 .6 .7) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3) 0%, color(srgb .5 .6 .7) 0%)", {"format":"specifiedValue"}), "color-mix(in srgb, color(srgb 0.1 0.2 0.3) 0%, color(srgb 0.5 0.6 0.7) 0%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, color(srgb .1 .2 .3 / .4) 0%, color(srgb .5 .6 .7 / .8) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3 / .4) 0%, color(srgb .5 .6 .7 / .8) 0%)", {"format":"specifiedValue"}), "color-mix(in srgb, color(srgb 0.1 0.2 0.3 / 0.4) 0%, color(srgb 0.5 0.6 0.7 / 0.8) 0%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(color(srgb .1 .2 .3), color(srgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(color(srgb .1 .2 .3), color(srgb .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(color(srgb .1 .2 .3), color(srgb .5 .6 .7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3), color(srgb-linear .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3), color(srgb-linear .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in srgb-linear, color(srgb-linear 0.1 0.2 0.3), color(srgb-linear 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb-linear, 50% color(srgb-linear .1 .2 .3), color(srgb-linear .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, 50% color(srgb-linear .1 .2 .3), color(srgb-linear .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in srgb-linear, color(srgb-linear 0.1 0.2 0.3), color(srgb-linear 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3), 50% color(srgb-linear .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3), 50% color(srgb-linear .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in srgb-linear, color(srgb-linear 0.1 0.2 0.3), color(srgb-linear 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3) 25%, color(srgb-linear .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3) 25%, color(srgb-linear .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in srgb-linear, color(srgb-linear 0.1 0.2 0.3) 25%, color(srgb-linear 0.5 0.6 0.7) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3), color(srgb-linear .5 .6 .7) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3), color(srgb-linear .5 .6 .7) 25%)", {"format":"specifiedValue"}), "color-mix(in srgb-linear, color(srgb-linear 0.1 0.2 0.3) 75%, color(srgb-linear 0.5 0.6 0.7) 25%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3) 25%, color(srgb-linear .5 .6 .7) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3) 25%, color(srgb-linear .5 .6 .7) 75%)", {"format":"specifiedValue"}), "color-mix(in srgb-linear, color(srgb-linear 0.1 0.2 0.3) 25%, color(srgb-linear 0.5 0.6 0.7) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3) 30%, color(srgb-linear .5 .6 .7) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3) 30%, color(srgb-linear .5 .6 .7) 90%)", {"format":"specifiedValue"}), "color-mix(in srgb-linear, color(srgb-linear 0.1 0.2 0.3) 30%, color(srgb-linear 0.5 0.6 0.7) 90%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3) 12.5%, color(srgb-linear .5 .6 .7) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3) 12.5%, color(srgb-linear .5 .6 .7) 37.5%)", {"format":"specifiedValue"}), "color-mix(in srgb-linear, color(srgb-linear 0.1 0.2 0.3) 12.5%, color(srgb-linear 0.5 0.6 0.7) 37.5%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3) 0%, color(srgb-linear .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3) 0%, color(srgb-linear .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in srgb-linear, color(srgb-linear 0.1 0.2 0.3) 0%, color(srgb-linear 0.5 0.6 0.7) 100%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / .5), color(srgb-linear .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / .5), color(srgb-linear .5 .6 .7 / .8))", {"format":"specifiedValue"}), "color-mix(in srgb-linear, color(srgb-linear 0.1 0.2 0.3 / 0.5), color(srgb-linear 0.5 0.6 0.7 / 0.8))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / .4) 25%, color(srgb-linear .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / .4) 25%, color(srgb-linear .5 .6 .7 / .8))", {"format":"specifiedValue"}), "color-mix(in srgb-linear, color(srgb-linear 0.1 0.2 0.3 / 0.4) 25%, color(srgb-linear 0.5 0.6 0.7 / 0.8) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / .4), color(srgb-linear .5 .6 .7 / .8) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / .4), color(srgb-linear .5 .6 .7 / .8) 25%)", {"format":"specifiedValue"}), "color-mix(in srgb-linear, color(srgb-linear 0.1 0.2 0.3 / 0.4) 75%, color(srgb-linear 0.5 0.6 0.7 / 0.8) 25%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / .4) 25%, color(srgb-linear .5 .6 .7 / .8) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / .4) 25%, color(srgb-linear .5 .6 .7 / .8) 75%)", {"format":"specifiedValue"}), "color-mix(in srgb-linear, color(srgb-linear 0.1 0.2 0.3 / 0.4) 25%, color(srgb-linear 0.5 0.6 0.7 / 0.8) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / .4) 30%, color(srgb-linear .5 .6 .7 / .8) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / .4) 30%, color(srgb-linear .5 .6 .7 / .8) 90%)", {"format":"specifiedValue"}), "color-mix(in srgb-linear, color(srgb-linear 0.1 0.2 0.3 / 0.4) 30%, color(srgb-linear 0.5 0.6 0.7 / 0.8) 90%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / .4) 12.5%, color(srgb-linear .5 .6 .7 / .8) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / .4) 12.5%, color(srgb-linear .5 .6 .7 / .8) 37.5%)", {"format":"specifiedValue"}), "color-mix(in srgb-linear, color(srgb-linear 0.1 0.2 0.3 / 0.4) 12.5%, color(srgb-linear 0.5 0.6 0.7 / 0.8) 37.5%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / .4) 0%, color(srgb-linear .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / .4) 0%, color(srgb-linear .5 .6 .7 / .8))", {"format":"specifiedValue"}), "color-mix(in srgb-linear, color(srgb-linear 0.1 0.2 0.3 / 0.4) 0%, color(srgb-linear 0.5 0.6 0.7 / 0.8) 100%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb-linear, color(srgb-linear 2 3 4 / 5), color(srgb-linear 4 6 8 / 10))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear 2 3 4 / 5), color(srgb-linear 4 6 8 / 10))", {"format":"specifiedValue"}), "color-mix(in srgb-linear, color(srgb-linear 2 3 4), color(srgb-linear 4 6 8))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb-linear, color(srgb-linear -2 -3 -4), color(srgb-linear -4 -6 -8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear -2 -3 -4), color(srgb-linear -4 -6 -8))", {"format":"specifiedValue"}), "color-mix(in srgb-linear, color(srgb-linear -2 -3 -4), color(srgb-linear -4 -6 -8))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb-linear, color(srgb-linear -2 -3 -4 / -5), color(srgb-linear -4 -6 -8 / -10))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear -2 -3 -4 / -5), color(srgb-linear -4 -6 -8 / -10))", {"format":"specifiedValue"}), "color-mix(in srgb-linear, color(srgb-linear -2 -3 -4 / 0), color(srgb-linear -4 -6 -8 / 0))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb-linear, color(srgb-linear none none none), color(srgb-linear none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear none none none), color(srgb-linear none none none))", {"format":"specifiedValue"}), "color-mix(in srgb-linear, color(srgb-linear none none none), color(srgb-linear none none none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb-linear, color(srgb-linear none none none), color(srgb-linear .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear none none none), color(srgb-linear .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in srgb-linear, color(srgb-linear none none none), color(srgb-linear 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3), color(srgb-linear none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3), color(srgb-linear none none none))", {"format":"specifiedValue"}), "color-mix(in srgb-linear, color(srgb-linear 0.1 0.2 0.3), color(srgb-linear none none none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 none), color(srgb-linear .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 none), color(srgb-linear .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in srgb-linear, color(srgb-linear 0.1 0.2 none), color(srgb-linear 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3), color(srgb-linear .5 .6 none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3), color(srgb-linear .5 .6 none))", {"format":"specifiedValue"}), "color-mix(in srgb-linear, color(srgb-linear 0.1 0.2 0.3), color(srgb-linear 0.5 0.6 none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb-linear, color(srgb-linear none .2 .3), color(srgb-linear .5 none .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear none .2 .3), color(srgb-linear .5 none .7))", {"format":"specifiedValue"}), "color-mix(in srgb-linear, color(srgb-linear none 0.2 0.3), color(srgb-linear 0.5 none 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / none), color(srgb-linear .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / none), color(srgb-linear .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in srgb-linear, color(srgb-linear 0.1 0.2 0.3 / none), color(srgb-linear 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / none), color(srgb-linear .5 .6 .7 / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / none), color(srgb-linear .5 .6 .7 / 0.5))", {"format":"specifiedValue"}), "color-mix(in srgb-linear, color(srgb-linear 0.1 0.2 0.3 / none), color(srgb-linear 0.5 0.6 0.7 / 0.5))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / none), color(srgb-linear .5 .6 .7 / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / none), color(srgb-linear .5 .6 .7 / none))", {"format":"specifiedValue"}), "color-mix(in srgb-linear, color(srgb-linear 0.1 0.2 0.3 / none), color(srgb-linear 0.5 0.6 0.7 / none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3) 0%, color(srgb-linear .5 .6 .7) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3) 0%, color(srgb-linear .5 .6 .7) 0%)", {"format":"specifiedValue"}), "color-mix(in srgb-linear, color(srgb-linear 0.1 0.2 0.3) 0%, color(srgb-linear 0.5 0.6 0.7) 0%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / .4) 0%, color(srgb-linear .5 .6 .7 / .8) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / .4) 0%, color(srgb-linear .5 .6 .7 / .8) 0%)", {"format":"specifiedValue"}), "color-mix(in srgb-linear, color(srgb-linear 0.1 0.2 0.3 / 0.4) 0%, color(srgb-linear 0.5 0.6 0.7 / 0.8) 0%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(color(srgb-linear .1 .2 .3), color(srgb-linear .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(color(srgb-linear .1 .2 .3), color(srgb-linear .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(color(srgb-linear .1 .2 .3), color(srgb-linear .5 .6 .7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3, color(display-p3 .1 .2 .3), color(display-p3 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3), color(display-p3 .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in display-p3, color(display-p3 0.1 0.2 0.3), color(display-p3 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3, 50% color(display-p3 .1 .2 .3), color(display-p3 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, 50% color(display-p3 .1 .2 .3), color(display-p3 .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in display-p3, color(display-p3 0.1 0.2 0.3), color(display-p3 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3, color(display-p3 .1 .2 .3), 50% color(display-p3 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3), 50% color(display-p3 .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in display-p3, color(display-p3 0.1 0.2 0.3), color(display-p3 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3, color(display-p3 .1 .2 .3) 25%, color(display-p3 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3) 25%, color(display-p3 .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in display-p3, color(display-p3 0.1 0.2 0.3) 25%, color(display-p3 0.5 0.6 0.7) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3, color(display-p3 .1 .2 .3), color(display-p3 .5 .6 .7) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3), color(display-p3 .5 .6 .7) 25%)", {"format":"specifiedValue"}), "color-mix(in display-p3, color(display-p3 0.1 0.2 0.3) 75%, color(display-p3 0.5 0.6 0.7) 25%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3, color(display-p3 .1 .2 .3) 25%, color(display-p3 .5 .6 .7) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3) 25%, color(display-p3 .5 .6 .7) 75%)", {"format":"specifiedValue"}), "color-mix(in display-p3, color(display-p3 0.1 0.2 0.3) 25%, color(display-p3 0.5 0.6 0.7) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3, color(display-p3 .1 .2 .3) 30%, color(display-p3 .5 .6 .7) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3) 30%, color(display-p3 .5 .6 .7) 90%)", {"format":"specifiedValue"}), "color-mix(in display-p3, color(display-p3 0.1 0.2 0.3) 30%, color(display-p3 0.5 0.6 0.7) 90%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3, color(display-p3 .1 .2 .3) 12.5%, color(display-p3 .5 .6 .7) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3) 12.5%, color(display-p3 .5 .6 .7) 37.5%)", {"format":"specifiedValue"}), "color-mix(in display-p3, color(display-p3 0.1 0.2 0.3) 12.5%, color(display-p3 0.5 0.6 0.7) 37.5%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3, color(display-p3 .1 .2 .3) 0%, color(display-p3 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3) 0%, color(display-p3 .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in display-p3, color(display-p3 0.1 0.2 0.3) 0%, color(display-p3 0.5 0.6 0.7) 100%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3, color(display-p3 .1 .2 .3 / .5), color(display-p3 .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3 / .5), color(display-p3 .5 .6 .7 / .8))", {"format":"specifiedValue"}), "color-mix(in display-p3, color(display-p3 0.1 0.2 0.3 / 0.5), color(display-p3 0.5 0.6 0.7 / 0.8))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3, color(display-p3 .1 .2 .3 / .4) 25%, color(display-p3 .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3 / .4) 25%, color(display-p3 .5 .6 .7 / .8))", {"format":"specifiedValue"}), "color-mix(in display-p3, color(display-p3 0.1 0.2 0.3 / 0.4) 25%, color(display-p3 0.5 0.6 0.7 / 0.8) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3, color(display-p3 .1 .2 .3 / .4), color(display-p3 .5 .6 .7 / .8) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3 / .4), color(display-p3 .5 .6 .7 / .8) 25%)", {"format":"specifiedValue"}), "color-mix(in display-p3, color(display-p3 0.1 0.2 0.3 / 0.4) 75%, color(display-p3 0.5 0.6 0.7 / 0.8) 25%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3, color(display-p3 .1 .2 .3 / .4) 25%, color(display-p3 .5 .6 .7 / .8) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3 / .4) 25%, color(display-p3 .5 .6 .7 / .8) 75%)", {"format":"specifiedValue"}), "color-mix(in display-p3, color(display-p3 0.1 0.2 0.3 / 0.4) 25%, color(display-p3 0.5 0.6 0.7 / 0.8) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3, color(display-p3 .1 .2 .3 / .4) 30%, color(display-p3 .5 .6 .7 / .8) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3 / .4) 30%, color(display-p3 .5 .6 .7 / .8) 90%)", {"format":"specifiedValue"}), "color-mix(in display-p3, color(display-p3 0.1 0.2 0.3 / 0.4) 30%, color(display-p3 0.5 0.6 0.7 / 0.8) 90%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3, color(display-p3 .1 .2 .3 / .4) 12.5%, color(display-p3 .5 .6 .7 / .8) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3 / .4) 12.5%, color(display-p3 .5 .6 .7 / .8) 37.5%)", {"format":"specifiedValue"}), "color-mix(in display-p3, color(display-p3 0.1 0.2 0.3 / 0.4) 12.5%, color(display-p3 0.5 0.6 0.7 / 0.8) 37.5%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3, color(display-p3 .1 .2 .3 / .4) 0%, color(display-p3 .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3 / .4) 0%, color(display-p3 .5 .6 .7 / .8))", {"format":"specifiedValue"}), "color-mix(in display-p3, color(display-p3 0.1 0.2 0.3 / 0.4) 0%, color(display-p3 0.5 0.6 0.7 / 0.8) 100%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3, color(display-p3 2 3 4 / 5), color(display-p3 4 6 8 / 10))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 2 3 4 / 5), color(display-p3 4 6 8 / 10))", {"format":"specifiedValue"}), "color-mix(in display-p3, color(display-p3 2 3 4), color(display-p3 4 6 8))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3, color(display-p3 -2 -3 -4), color(display-p3 -4 -6 -8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 -2 -3 -4), color(display-p3 -4 -6 -8))", {"format":"specifiedValue"}), "color-mix(in display-p3, color(display-p3 -2 -3 -4), color(display-p3 -4 -6 -8))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3, color(display-p3 -2 -3 -4 / -5), color(display-p3 -4 -6 -8 / -10))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 -2 -3 -4 / -5), color(display-p3 -4 -6 -8 / -10))", {"format":"specifiedValue"}), "color-mix(in display-p3, color(display-p3 -2 -3 -4 / 0), color(display-p3 -4 -6 -8 / 0))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3, color(display-p3 none none none), color(display-p3 none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 none none none), color(display-p3 none none none))", {"format":"specifiedValue"}), "color-mix(in display-p3, color(display-p3 none none none), color(display-p3 none none none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3, color(display-p3 none none none), color(display-p3 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 none none none), color(display-p3 .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in display-p3, color(display-p3 none none none), color(display-p3 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3, color(display-p3 .1 .2 .3), color(display-p3 none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3), color(display-p3 none none none))", {"format":"specifiedValue"}), "color-mix(in display-p3, color(display-p3 0.1 0.2 0.3), color(display-p3 none none none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3, color(display-p3 .1 .2 none), color(display-p3 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 none), color(display-p3 .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in display-p3, color(display-p3 0.1 0.2 none), color(display-p3 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3, color(display-p3 .1 .2 .3), color(display-p3 .5 .6 none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3), color(display-p3 .5 .6 none))", {"format":"specifiedValue"}), "color-mix(in display-p3, color(display-p3 0.1 0.2 0.3), color(display-p3 0.5 0.6 none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3, color(display-p3 none .2 .3), color(display-p3 .5 none .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 none .2 .3), color(display-p3 .5 none .7))", {"format":"specifiedValue"}), "color-mix(in display-p3, color(display-p3 none 0.2 0.3), color(display-p3 0.5 none 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3, color(display-p3 .1 .2 .3 / none), color(display-p3 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3 / none), color(display-p3 .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in display-p3, color(display-p3 0.1 0.2 0.3 / none), color(display-p3 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3, color(display-p3 .1 .2 .3 / none), color(display-p3 .5 .6 .7 / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3 / none), color(display-p3 .5 .6 .7 / 0.5))", {"format":"specifiedValue"}), "color-mix(in display-p3, color(display-p3 0.1 0.2 0.3 / none), color(display-p3 0.5 0.6 0.7 / 0.5))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3, color(display-p3 .1 .2 .3 / none), color(display-p3 .5 .6 .7 / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3 / none), color(display-p3 .5 .6 .7 / none))", {"format":"specifiedValue"}), "color-mix(in display-p3, color(display-p3 0.1 0.2 0.3 / none), color(display-p3 0.5 0.6 0.7 / none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3, color(display-p3 .1 .2 .3) 0%, color(display-p3 .5 .6 .7) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3) 0%, color(display-p3 .5 .6 .7) 0%)", {"format":"specifiedValue"}), "color-mix(in display-p3, color(display-p3 0.1 0.2 0.3) 0%, color(display-p3 0.5 0.6 0.7) 0%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3, color(display-p3 .1 .2 .3 / .4) 0%, color(display-p3 .5 .6 .7 / .8) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3 / .4) 0%, color(display-p3 .5 .6 .7 / .8) 0%)", {"format":"specifiedValue"}), "color-mix(in display-p3, color(display-p3 0.1 0.2 0.3 / 0.4) 0%, color(display-p3 0.5 0.6 0.7 / 0.8) 0%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(color(display-p3 .1 .2 .3), color(display-p3 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(color(display-p3 .1 .2 .3), color(display-p3 .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(color(display-p3 .1 .2 .3), color(display-p3 .5 .6 .7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3), color(display-p3-linear .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3), color(display-p3-linear .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in display-p3-linear, color(display-p3-linear 0.1 0.2 0.3), color(display-p3-linear 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3-linear, 50% color(display-p3-linear .1 .2 .3), color(display-p3-linear .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, 50% color(display-p3-linear .1 .2 .3), color(display-p3-linear .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in display-p3-linear, color(display-p3-linear 0.1 0.2 0.3), color(display-p3-linear 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3), 50% color(display-p3-linear .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3), 50% color(display-p3-linear .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in display-p3-linear, color(display-p3-linear 0.1 0.2 0.3), color(display-p3-linear 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3) 25%, color(display-p3-linear .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3) 25%, color(display-p3-linear .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in display-p3-linear, color(display-p3-linear 0.1 0.2 0.3) 25%, color(display-p3-linear 0.5 0.6 0.7) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3), color(display-p3-linear .5 .6 .7) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3), color(display-p3-linear .5 .6 .7) 25%)", {"format":"specifiedValue"}), "color-mix(in display-p3-linear, color(display-p3-linear 0.1 0.2 0.3) 75%, color(display-p3-linear 0.5 0.6 0.7) 25%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3) 25%, color(display-p3-linear .5 .6 .7) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3) 25%, color(display-p3-linear .5 .6 .7) 75%)", {"format":"specifiedValue"}), "color-mix(in display-p3-linear, color(display-p3-linear 0.1 0.2 0.3) 25%, color(display-p3-linear 0.5 0.6 0.7) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3) 30%, color(display-p3-linear .5 .6 .7) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3) 30%, color(display-p3-linear .5 .6 .7) 90%)", {"format":"specifiedValue"}), "color-mix(in display-p3-linear, color(display-p3-linear 0.1 0.2 0.3) 30%, color(display-p3-linear 0.5 0.6 0.7) 90%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3) 12.5%, color(display-p3-linear .5 .6 .7) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3) 12.5%, color(display-p3-linear .5 .6 .7) 37.5%)", {"format":"specifiedValue"}), "color-mix(in display-p3-linear, color(display-p3-linear 0.1 0.2 0.3) 12.5%, color(display-p3-linear 0.5 0.6 0.7) 37.5%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3) 0%, color(display-p3-linear .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3) 0%, color(display-p3-linear .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in display-p3-linear, color(display-p3-linear 0.1 0.2 0.3) 0%, color(display-p3-linear 0.5 0.6 0.7) 100%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / .5), color(display-p3-linear .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / .5), color(display-p3-linear .5 .6 .7 / .8))", {"format":"specifiedValue"}), "color-mix(in display-p3-linear, color(display-p3-linear 0.1 0.2 0.3 / 0.5), color(display-p3-linear 0.5 0.6 0.7 / 0.8))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / .4) 25%, color(display-p3-linear .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / .4) 25%, color(display-p3-linear .5 .6 .7 / .8))", {"format":"specifiedValue"}), "color-mix(in display-p3-linear, color(display-p3-linear 0.1 0.2 0.3 / 0.4) 25%, color(display-p3-linear 0.5 0.6 0.7 / 0.8) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / .4), color(display-p3-linear .5 .6 .7 / .8) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / .4), color(display-p3-linear .5 .6 .7 / .8) 25%)", {"format":"specifiedValue"}), "color-mix(in display-p3-linear, color(display-p3-linear 0.1 0.2 0.3 / 0.4) 75%, color(display-p3-linear 0.5 0.6 0.7 / 0.8) 25%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / .4) 25%, color(display-p3-linear .5 .6 .7 / .8) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / .4) 25%, color(display-p3-linear .5 .6 .7 / .8) 75%)", {"format":"specifiedValue"}), "color-mix(in display-p3-linear, color(display-p3-linear 0.1 0.2 0.3 / 0.4) 25%, color(display-p3-linear 0.5 0.6 0.7 / 0.8) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / .4) 30%, color(display-p3-linear .5 .6 .7 / .8) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / .4) 30%, color(display-p3-linear .5 .6 .7 / .8) 90%)", {"format":"specifiedValue"}), "color-mix(in display-p3-linear, color(display-p3-linear 0.1 0.2 0.3 / 0.4) 30%, color(display-p3-linear 0.5 0.6 0.7 / 0.8) 90%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / .4) 12.5%, color(display-p3-linear .5 .6 .7 / .8) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / .4) 12.5%, color(display-p3-linear .5 .6 .7 / .8) 37.5%)", {"format":"specifiedValue"}), "color-mix(in display-p3-linear, color(display-p3-linear 0.1 0.2 0.3 / 0.4) 12.5%, color(display-p3-linear 0.5 0.6 0.7 / 0.8) 37.5%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / .4) 0%, color(display-p3-linear .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / .4) 0%, color(display-p3-linear .5 .6 .7 / .8))", {"format":"specifiedValue"}), "color-mix(in display-p3-linear, color(display-p3-linear 0.1 0.2 0.3 / 0.4) 0%, color(display-p3-linear 0.5 0.6 0.7 / 0.8) 100%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3-linear, color(display-p3-linear 2 3 4 / 5), color(display-p3-linear 4 6 8 / 10))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear 2 3 4 / 5), color(display-p3-linear 4 6 8 / 10))", {"format":"specifiedValue"}), "color-mix(in display-p3-linear, color(display-p3-linear 2 3 4), color(display-p3-linear 4 6 8))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3-linear, color(display-p3-linear -2 -3 -4), color(display-p3-linear -4 -6 -8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear -2 -3 -4), color(display-p3-linear -4 -6 -8))", {"format":"specifiedValue"}), "color-mix(in display-p3-linear, color(display-p3-linear -2 -3 -4), color(display-p3-linear -4 -6 -8))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3-linear, color(display-p3-linear -2 -3 -4 / -5), color(display-p3-linear -4 -6 -8 / -10))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear -2 -3 -4 / -5), color(display-p3-linear -4 -6 -8 / -10))", {"format":"specifiedValue"}), "color-mix(in display-p3-linear, color(display-p3-linear -2 -3 -4 / 0), color(display-p3-linear -4 -6 -8 / 0))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3-linear, color(display-p3-linear none none none), color(display-p3-linear none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear none none none), color(display-p3-linear none none none))", {"format":"specifiedValue"}), "color-mix(in display-p3-linear, color(display-p3-linear none none none), color(display-p3-linear none none none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3-linear, color(display-p3-linear none none none), color(display-p3-linear .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear none none none), color(display-p3-linear .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in display-p3-linear, color(display-p3-linear none none none), color(display-p3-linear 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3), color(display-p3-linear none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3), color(display-p3-linear none none none))", {"format":"specifiedValue"}), "color-mix(in display-p3-linear, color(display-p3-linear 0.1 0.2 0.3), color(display-p3-linear none none none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 none), color(display-p3-linear .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 none), color(display-p3-linear .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in display-p3-linear, color(display-p3-linear 0.1 0.2 none), color(display-p3-linear 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3), color(display-p3-linear .5 .6 none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3), color(display-p3-linear .5 .6 none))", {"format":"specifiedValue"}), "color-mix(in display-p3-linear, color(display-p3-linear 0.1 0.2 0.3), color(display-p3-linear 0.5 0.6 none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3-linear, color(display-p3-linear none .2 .3), color(display-p3-linear .5 none .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear none .2 .3), color(display-p3-linear .5 none .7))", {"format":"specifiedValue"}), "color-mix(in display-p3-linear, color(display-p3-linear none 0.2 0.3), color(display-p3-linear 0.5 none 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / none), color(display-p3-linear .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / none), color(display-p3-linear .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in display-p3-linear, color(display-p3-linear 0.1 0.2 0.3 / none), color(display-p3-linear 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / none), color(display-p3-linear .5 .6 .7 / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / none), color(display-p3-linear .5 .6 .7 / 0.5))", {"format":"specifiedValue"}), "color-mix(in display-p3-linear, color(display-p3-linear 0.1 0.2 0.3 / none), color(display-p3-linear 0.5 0.6 0.7 / 0.5))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / none), color(display-p3-linear .5 .6 .7 / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / none), color(display-p3-linear .5 .6 .7 / none))", {"format":"specifiedValue"}), "color-mix(in display-p3-linear, color(display-p3-linear 0.1 0.2 0.3 / none), color(display-p3-linear 0.5 0.6 0.7 / none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3) 0%, color(display-p3-linear .5 .6 .7) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3) 0%, color(display-p3-linear .5 .6 .7) 0%)", {"format":"specifiedValue"}), "color-mix(in display-p3-linear, color(display-p3-linear 0.1 0.2 0.3) 0%, color(display-p3-linear 0.5 0.6 0.7) 0%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / .4) 0%, color(display-p3-linear .5 .6 .7 / .8) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / .4) 0%, color(display-p3-linear .5 .6 .7 / .8) 0%)", {"format":"specifiedValue"}), "color-mix(in display-p3-linear, color(display-p3-linear 0.1 0.2 0.3 / 0.4) 0%, color(display-p3-linear 0.5 0.6 0.7 / 0.8) 0%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(color(display-p3-linear .1 .2 .3), color(display-p3-linear .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(color(display-p3-linear .1 .2 .3), color(display-p3-linear .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(color(display-p3-linear .1 .2 .3), color(display-p3-linear .5 .6 .7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3), color(a98-rgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3), color(a98-rgb .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in a98-rgb, color(a98-rgb 0.1 0.2 0.3), color(a98-rgb 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in a98-rgb, 50% color(a98-rgb .1 .2 .3), color(a98-rgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, 50% color(a98-rgb .1 .2 .3), color(a98-rgb .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in a98-rgb, color(a98-rgb 0.1 0.2 0.3), color(a98-rgb 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3), 50% color(a98-rgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3), 50% color(a98-rgb .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in a98-rgb, color(a98-rgb 0.1 0.2 0.3), color(a98-rgb 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3) 25%, color(a98-rgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3) 25%, color(a98-rgb .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in a98-rgb, color(a98-rgb 0.1 0.2 0.3) 25%, color(a98-rgb 0.5 0.6 0.7) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3), color(a98-rgb .5 .6 .7) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3), color(a98-rgb .5 .6 .7) 25%)", {"format":"specifiedValue"}), "color-mix(in a98-rgb, color(a98-rgb 0.1 0.2 0.3) 75%, color(a98-rgb 0.5 0.6 0.7) 25%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3) 25%, color(a98-rgb .5 .6 .7) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3) 25%, color(a98-rgb .5 .6 .7) 75%)", {"format":"specifiedValue"}), "color-mix(in a98-rgb, color(a98-rgb 0.1 0.2 0.3) 25%, color(a98-rgb 0.5 0.6 0.7) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3) 30%, color(a98-rgb .5 .6 .7) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3) 30%, color(a98-rgb .5 .6 .7) 90%)", {"format":"specifiedValue"}), "color-mix(in a98-rgb, color(a98-rgb 0.1 0.2 0.3) 30%, color(a98-rgb 0.5 0.6 0.7) 90%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3) 12.5%, color(a98-rgb .5 .6 .7) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3) 12.5%, color(a98-rgb .5 .6 .7) 37.5%)", {"format":"specifiedValue"}), "color-mix(in a98-rgb, color(a98-rgb 0.1 0.2 0.3) 12.5%, color(a98-rgb 0.5 0.6 0.7) 37.5%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3) 0%, color(a98-rgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3) 0%, color(a98-rgb .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in a98-rgb, color(a98-rgb 0.1 0.2 0.3) 0%, color(a98-rgb 0.5 0.6 0.7) 100%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / .5), color(a98-rgb .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / .5), color(a98-rgb .5 .6 .7 / .8))", {"format":"specifiedValue"}), "color-mix(in a98-rgb, color(a98-rgb 0.1 0.2 0.3 / 0.5), color(a98-rgb 0.5 0.6 0.7 / 0.8))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / .4) 25%, color(a98-rgb .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / .4) 25%, color(a98-rgb .5 .6 .7 / .8))", {"format":"specifiedValue"}), "color-mix(in a98-rgb, color(a98-rgb 0.1 0.2 0.3 / 0.4) 25%, color(a98-rgb 0.5 0.6 0.7 / 0.8) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / .4), color(a98-rgb .5 .6 .7 / .8) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / .4), color(a98-rgb .5 .6 .7 / .8) 25%)", {"format":"specifiedValue"}), "color-mix(in a98-rgb, color(a98-rgb 0.1 0.2 0.3 / 0.4) 75%, color(a98-rgb 0.5 0.6 0.7 / 0.8) 25%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / .4) 25%, color(a98-rgb .5 .6 .7 / .8) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / .4) 25%, color(a98-rgb .5 .6 .7 / .8) 75%)", {"format":"specifiedValue"}), "color-mix(in a98-rgb, color(a98-rgb 0.1 0.2 0.3 / 0.4) 25%, color(a98-rgb 0.5 0.6 0.7 / 0.8) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / .4) 30%, color(a98-rgb .5 .6 .7 / .8) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / .4) 30%, color(a98-rgb .5 .6 .7 / .8) 90%)", {"format":"specifiedValue"}), "color-mix(in a98-rgb, color(a98-rgb 0.1 0.2 0.3 / 0.4) 30%, color(a98-rgb 0.5 0.6 0.7 / 0.8) 90%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / .4) 12.5%, color(a98-rgb .5 .6 .7 / .8) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / .4) 12.5%, color(a98-rgb .5 .6 .7 / .8) 37.5%)", {"format":"specifiedValue"}), "color-mix(in a98-rgb, color(a98-rgb 0.1 0.2 0.3 / 0.4) 12.5%, color(a98-rgb 0.5 0.6 0.7 / 0.8) 37.5%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / .4) 0%, color(a98-rgb .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / .4) 0%, color(a98-rgb .5 .6 .7 / .8))", {"format":"specifiedValue"}), "color-mix(in a98-rgb, color(a98-rgb 0.1 0.2 0.3 / 0.4) 0%, color(a98-rgb 0.5 0.6 0.7 / 0.8) 100%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in a98-rgb, color(a98-rgb 2 3 4 / 5), color(a98-rgb 4 6 8 / 10))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb 2 3 4 / 5), color(a98-rgb 4 6 8 / 10))", {"format":"specifiedValue"}), "color-mix(in a98-rgb, color(a98-rgb 2 3 4), color(a98-rgb 4 6 8))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in a98-rgb, color(a98-rgb -2 -3 -4), color(a98-rgb -4 -6 -8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb -2 -3 -4), color(a98-rgb -4 -6 -8))", {"format":"specifiedValue"}), "color-mix(in a98-rgb, color(a98-rgb -2 -3 -4), color(a98-rgb -4 -6 -8))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in a98-rgb, color(a98-rgb -2 -3 -4 / -5), color(a98-rgb -4 -6 -8 / -10))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb -2 -3 -4 / -5), color(a98-rgb -4 -6 -8 / -10))", {"format":"specifiedValue"}), "color-mix(in a98-rgb, color(a98-rgb -2 -3 -4 / 0), color(a98-rgb -4 -6 -8 / 0))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in a98-rgb, color(a98-rgb none none none), color(a98-rgb none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb none none none), color(a98-rgb none none none))", {"format":"specifiedValue"}), "color-mix(in a98-rgb, color(a98-rgb none none none), color(a98-rgb none none none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in a98-rgb, color(a98-rgb none none none), color(a98-rgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb none none none), color(a98-rgb .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in a98-rgb, color(a98-rgb none none none), color(a98-rgb 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3), color(a98-rgb none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3), color(a98-rgb none none none))", {"format":"specifiedValue"}), "color-mix(in a98-rgb, color(a98-rgb 0.1 0.2 0.3), color(a98-rgb none none none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 none), color(a98-rgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 none), color(a98-rgb .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in a98-rgb, color(a98-rgb 0.1 0.2 none), color(a98-rgb 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3), color(a98-rgb .5 .6 none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3), color(a98-rgb .5 .6 none))", {"format":"specifiedValue"}), "color-mix(in a98-rgb, color(a98-rgb 0.1 0.2 0.3), color(a98-rgb 0.5 0.6 none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in a98-rgb, color(a98-rgb none .2 .3), color(a98-rgb .5 none .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb none .2 .3), color(a98-rgb .5 none .7))", {"format":"specifiedValue"}), "color-mix(in a98-rgb, color(a98-rgb none 0.2 0.3), color(a98-rgb 0.5 none 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / none), color(a98-rgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / none), color(a98-rgb .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in a98-rgb, color(a98-rgb 0.1 0.2 0.3 / none), color(a98-rgb 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / none), color(a98-rgb .5 .6 .7 / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / none), color(a98-rgb .5 .6 .7 / 0.5))", {"format":"specifiedValue"}), "color-mix(in a98-rgb, color(a98-rgb 0.1 0.2 0.3 / none), color(a98-rgb 0.5 0.6 0.7 / 0.5))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / none), color(a98-rgb .5 .6 .7 / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / none), color(a98-rgb .5 .6 .7 / none))", {"format":"specifiedValue"}), "color-mix(in a98-rgb, color(a98-rgb 0.1 0.2 0.3 / none), color(a98-rgb 0.5 0.6 0.7 / none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3) 0%, color(a98-rgb .5 .6 .7) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3) 0%, color(a98-rgb .5 .6 .7) 0%)", {"format":"specifiedValue"}), "color-mix(in a98-rgb, color(a98-rgb 0.1 0.2 0.3) 0%, color(a98-rgb 0.5 0.6 0.7) 0%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / .4) 0%, color(a98-rgb .5 .6 .7 / .8) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / .4) 0%, color(a98-rgb .5 .6 .7 / .8) 0%)", {"format":"specifiedValue"}), "color-mix(in a98-rgb, color(a98-rgb 0.1 0.2 0.3 / 0.4) 0%, color(a98-rgb 0.5 0.6 0.7 / 0.8) 0%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(color(a98-rgb .1 .2 .3), color(a98-rgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(color(a98-rgb .1 .2 .3), color(a98-rgb .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(color(a98-rgb .1 .2 .3), color(a98-rgb .5 .6 .7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3), color(prophoto-rgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3), color(prophoto-rgb .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in prophoto-rgb, color(prophoto-rgb 0.1 0.2 0.3), color(prophoto-rgb 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in prophoto-rgb, 50% color(prophoto-rgb .1 .2 .3), color(prophoto-rgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, 50% color(prophoto-rgb .1 .2 .3), color(prophoto-rgb .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in prophoto-rgb, color(prophoto-rgb 0.1 0.2 0.3), color(prophoto-rgb 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3), 50% color(prophoto-rgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3), 50% color(prophoto-rgb .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in prophoto-rgb, color(prophoto-rgb 0.1 0.2 0.3), color(prophoto-rgb 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3) 25%, color(prophoto-rgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3) 25%, color(prophoto-rgb .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in prophoto-rgb, color(prophoto-rgb 0.1 0.2 0.3) 25%, color(prophoto-rgb 0.5 0.6 0.7) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3), color(prophoto-rgb .5 .6 .7) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3), color(prophoto-rgb .5 .6 .7) 25%)", {"format":"specifiedValue"}), "color-mix(in prophoto-rgb, color(prophoto-rgb 0.1 0.2 0.3) 75%, color(prophoto-rgb 0.5 0.6 0.7) 25%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3) 25%, color(prophoto-rgb .5 .6 .7) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3) 25%, color(prophoto-rgb .5 .6 .7) 75%)", {"format":"specifiedValue"}), "color-mix(in prophoto-rgb, color(prophoto-rgb 0.1 0.2 0.3) 25%, color(prophoto-rgb 0.5 0.6 0.7) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3) 30%, color(prophoto-rgb .5 .6 .7) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3) 30%, color(prophoto-rgb .5 .6 .7) 90%)", {"format":"specifiedValue"}), "color-mix(in prophoto-rgb, color(prophoto-rgb 0.1 0.2 0.3) 30%, color(prophoto-rgb 0.5 0.6 0.7) 90%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3) 12.5%, color(prophoto-rgb .5 .6 .7) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3) 12.5%, color(prophoto-rgb .5 .6 .7) 37.5%)", {"format":"specifiedValue"}), "color-mix(in prophoto-rgb, color(prophoto-rgb 0.1 0.2 0.3) 12.5%, color(prophoto-rgb 0.5 0.6 0.7) 37.5%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3) 0%, color(prophoto-rgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3) 0%, color(prophoto-rgb .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in prophoto-rgb, color(prophoto-rgb 0.1 0.2 0.3) 0%, color(prophoto-rgb 0.5 0.6 0.7) 100%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / .5), color(prophoto-rgb .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / .5), color(prophoto-rgb .5 .6 .7 / .8))", {"format":"specifiedValue"}), "color-mix(in prophoto-rgb, color(prophoto-rgb 0.1 0.2 0.3 / 0.5), color(prophoto-rgb 0.5 0.6 0.7 / 0.8))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / .4) 25%, color(prophoto-rgb .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / .4) 25%, color(prophoto-rgb .5 .6 .7 / .8))", {"format":"specifiedValue"}), "color-mix(in prophoto-rgb, color(prophoto-rgb 0.1 0.2 0.3 / 0.4) 25%, color(prophoto-rgb 0.5 0.6 0.7 / 0.8) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / .4), color(prophoto-rgb .5 .6 .7 / .8) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / .4), color(prophoto-rgb .5 .6 .7 / .8) 25%)", {"format":"specifiedValue"}), "color-mix(in prophoto-rgb, color(prophoto-rgb 0.1 0.2 0.3 / 0.4) 75%, color(prophoto-rgb 0.5 0.6 0.7 / 0.8) 25%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / .4) 25%, color(prophoto-rgb .5 .6 .7 / .8) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / .4) 25%, color(prophoto-rgb .5 .6 .7 / .8) 75%)", {"format":"specifiedValue"}), "color-mix(in prophoto-rgb, color(prophoto-rgb 0.1 0.2 0.3 / 0.4) 25%, color(prophoto-rgb 0.5 0.6 0.7 / 0.8) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / .4) 30%, color(prophoto-rgb .5 .6 .7 / .8) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / .4) 30%, color(prophoto-rgb .5 .6 .7 / .8) 90%)", {"format":"specifiedValue"}), "color-mix(in prophoto-rgb, color(prophoto-rgb 0.1 0.2 0.3 / 0.4) 30%, color(prophoto-rgb 0.5 0.6 0.7 / 0.8) 90%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / .4) 12.5%, color(prophoto-rgb .5 .6 .7 / .8) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / .4) 12.5%, color(prophoto-rgb .5 .6 .7 / .8) 37.5%)", {"format":"specifiedValue"}), "color-mix(in prophoto-rgb, color(prophoto-rgb 0.1 0.2 0.3 / 0.4) 12.5%, color(prophoto-rgb 0.5 0.6 0.7 / 0.8) 37.5%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / .4) 0%, color(prophoto-rgb .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / .4) 0%, color(prophoto-rgb .5 .6 .7 / .8))", {"format":"specifiedValue"}), "color-mix(in prophoto-rgb, color(prophoto-rgb 0.1 0.2 0.3 / 0.4) 0%, color(prophoto-rgb 0.5 0.6 0.7 / 0.8) 100%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in prophoto-rgb, color(prophoto-rgb 2 3 4 / 5), color(prophoto-rgb 4 6 8 / 10))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb 2 3 4 / 5), color(prophoto-rgb 4 6 8 / 10))", {"format":"specifiedValue"}), "color-mix(in prophoto-rgb, color(prophoto-rgb 2 3 4), color(prophoto-rgb 4 6 8))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in prophoto-rgb, color(prophoto-rgb -2 -3 -4), color(prophoto-rgb -4 -6 -8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb -2 -3 -4), color(prophoto-rgb -4 -6 -8))", {"format":"specifiedValue"}), "color-mix(in prophoto-rgb, color(prophoto-rgb -2 -3 -4), color(prophoto-rgb -4 -6 -8))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in prophoto-rgb, color(prophoto-rgb -2 -3 -4 / -5), color(prophoto-rgb -4 -6 -8 / -10))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb -2 -3 -4 / -5), color(prophoto-rgb -4 -6 -8 / -10))", {"format":"specifiedValue"}), "color-mix(in prophoto-rgb, color(prophoto-rgb -2 -3 -4 / 0), color(prophoto-rgb -4 -6 -8 / 0))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in prophoto-rgb, color(prophoto-rgb none none none), color(prophoto-rgb none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb none none none), color(prophoto-rgb none none none))", {"format":"specifiedValue"}), "color-mix(in prophoto-rgb, color(prophoto-rgb none none none), color(prophoto-rgb none none none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in prophoto-rgb, color(prophoto-rgb none none none), color(prophoto-rgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb none none none), color(prophoto-rgb .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in prophoto-rgb, color(prophoto-rgb none none none), color(prophoto-rgb 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3), color(prophoto-rgb none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3), color(prophoto-rgb none none none))", {"format":"specifiedValue"}), "color-mix(in prophoto-rgb, color(prophoto-rgb 0.1 0.2 0.3), color(prophoto-rgb none none none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 none), color(prophoto-rgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 none), color(prophoto-rgb .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in prophoto-rgb, color(prophoto-rgb 0.1 0.2 none), color(prophoto-rgb 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3), color(prophoto-rgb .5 .6 none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3), color(prophoto-rgb .5 .6 none))", {"format":"specifiedValue"}), "color-mix(in prophoto-rgb, color(prophoto-rgb 0.1 0.2 0.3), color(prophoto-rgb 0.5 0.6 none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in prophoto-rgb, color(prophoto-rgb none .2 .3), color(prophoto-rgb .5 none .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb none .2 .3), color(prophoto-rgb .5 none .7))", {"format":"specifiedValue"}), "color-mix(in prophoto-rgb, color(prophoto-rgb none 0.2 0.3), color(prophoto-rgb 0.5 none 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / none), color(prophoto-rgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / none), color(prophoto-rgb .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in prophoto-rgb, color(prophoto-rgb 0.1 0.2 0.3 / none), color(prophoto-rgb 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / none), color(prophoto-rgb .5 .6 .7 / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / none), color(prophoto-rgb .5 .6 .7 / 0.5))", {"format":"specifiedValue"}), "color-mix(in prophoto-rgb, color(prophoto-rgb 0.1 0.2 0.3 / none), color(prophoto-rgb 0.5 0.6 0.7 / 0.5))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / none), color(prophoto-rgb .5 .6 .7 / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / none), color(prophoto-rgb .5 .6 .7 / none))", {"format":"specifiedValue"}), "color-mix(in prophoto-rgb, color(prophoto-rgb 0.1 0.2 0.3 / none), color(prophoto-rgb 0.5 0.6 0.7 / none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3) 0%, color(prophoto-rgb .5 .6 .7) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3) 0%, color(prophoto-rgb .5 .6 .7) 0%)", {"format":"specifiedValue"}), "color-mix(in prophoto-rgb, color(prophoto-rgb 0.1 0.2 0.3) 0%, color(prophoto-rgb 0.5 0.6 0.7) 0%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / .4) 0%, color(prophoto-rgb .5 .6 .7 / .8) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / .4) 0%, color(prophoto-rgb .5 .6 .7 / .8) 0%)", {"format":"specifiedValue"}), "color-mix(in prophoto-rgb, color(prophoto-rgb 0.1 0.2 0.3 / 0.4) 0%, color(prophoto-rgb 0.5 0.6 0.7 / 0.8) 0%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(color(prophoto-rgb .1 .2 .3), color(prophoto-rgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(color(prophoto-rgb .1 .2 .3), color(prophoto-rgb .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(color(prophoto-rgb .1 .2 .3), color(prophoto-rgb .5 .6 .7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in rec2020, color(rec2020 .1 .2 .3), color(rec2020 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3), color(rec2020 .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in rec2020, color(rec2020 0.1 0.2 0.3), color(rec2020 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in rec2020, 50% color(rec2020 .1 .2 .3), color(rec2020 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, 50% color(rec2020 .1 .2 .3), color(rec2020 .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in rec2020, color(rec2020 0.1 0.2 0.3), color(rec2020 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in rec2020, color(rec2020 .1 .2 .3), 50% color(rec2020 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3), 50% color(rec2020 .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in rec2020, color(rec2020 0.1 0.2 0.3), color(rec2020 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in rec2020, color(rec2020 .1 .2 .3) 25%, color(rec2020 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3) 25%, color(rec2020 .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in rec2020, color(rec2020 0.1 0.2 0.3) 25%, color(rec2020 0.5 0.6 0.7) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in rec2020, color(rec2020 .1 .2 .3), color(rec2020 .5 .6 .7) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3), color(rec2020 .5 .6 .7) 25%)", {"format":"specifiedValue"}), "color-mix(in rec2020, color(rec2020 0.1 0.2 0.3) 75%, color(rec2020 0.5 0.6 0.7) 25%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in rec2020, color(rec2020 .1 .2 .3) 25%, color(rec2020 .5 .6 .7) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3) 25%, color(rec2020 .5 .6 .7) 75%)", {"format":"specifiedValue"}), "color-mix(in rec2020, color(rec2020 0.1 0.2 0.3) 25%, color(rec2020 0.5 0.6 0.7) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in rec2020, color(rec2020 .1 .2 .3) 30%, color(rec2020 .5 .6 .7) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3) 30%, color(rec2020 .5 .6 .7) 90%)", {"format":"specifiedValue"}), "color-mix(in rec2020, color(rec2020 0.1 0.2 0.3) 30%, color(rec2020 0.5 0.6 0.7) 90%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in rec2020, color(rec2020 .1 .2 .3) 12.5%, color(rec2020 .5 .6 .7) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3) 12.5%, color(rec2020 .5 .6 .7) 37.5%)", {"format":"specifiedValue"}), "color-mix(in rec2020, color(rec2020 0.1 0.2 0.3) 12.5%, color(rec2020 0.5 0.6 0.7) 37.5%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in rec2020, color(rec2020 .1 .2 .3) 0%, color(rec2020 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3) 0%, color(rec2020 .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in rec2020, color(rec2020 0.1 0.2 0.3) 0%, color(rec2020 0.5 0.6 0.7) 100%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in rec2020, color(rec2020 .1 .2 .3 / .5), color(rec2020 .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3 / .5), color(rec2020 .5 .6 .7 / .8))", {"format":"specifiedValue"}), "color-mix(in rec2020, color(rec2020 0.1 0.2 0.3 / 0.5), color(rec2020 0.5 0.6 0.7 / 0.8))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in rec2020, color(rec2020 .1 .2 .3 / .4) 25%, color(rec2020 .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3 / .4) 25%, color(rec2020 .5 .6 .7 / .8))", {"format":"specifiedValue"}), "color-mix(in rec2020, color(rec2020 0.1 0.2 0.3 / 0.4) 25%, color(rec2020 0.5 0.6 0.7 / 0.8) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in rec2020, color(rec2020 .1 .2 .3 / .4), color(rec2020 .5 .6 .7 / .8) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3 / .4), color(rec2020 .5 .6 .7 / .8) 25%)", {"format":"specifiedValue"}), "color-mix(in rec2020, color(rec2020 0.1 0.2 0.3 / 0.4) 75%, color(rec2020 0.5 0.6 0.7 / 0.8) 25%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in rec2020, color(rec2020 .1 .2 .3 / .4) 25%, color(rec2020 .5 .6 .7 / .8) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3 / .4) 25%, color(rec2020 .5 .6 .7 / .8) 75%)", {"format":"specifiedValue"}), "color-mix(in rec2020, color(rec2020 0.1 0.2 0.3 / 0.4) 25%, color(rec2020 0.5 0.6 0.7 / 0.8) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in rec2020, color(rec2020 .1 .2 .3 / .4) 30%, color(rec2020 .5 .6 .7 / .8) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3 / .4) 30%, color(rec2020 .5 .6 .7 / .8) 90%)", {"format":"specifiedValue"}), "color-mix(in rec2020, color(rec2020 0.1 0.2 0.3 / 0.4) 30%, color(rec2020 0.5 0.6 0.7 / 0.8) 90%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in rec2020, color(rec2020 .1 .2 .3 / .4) 12.5%, color(rec2020 .5 .6 .7 / .8) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3 / .4) 12.5%, color(rec2020 .5 .6 .7 / .8) 37.5%)", {"format":"specifiedValue"}), "color-mix(in rec2020, color(rec2020 0.1 0.2 0.3 / 0.4) 12.5%, color(rec2020 0.5 0.6 0.7 / 0.8) 37.5%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in rec2020, color(rec2020 .1 .2 .3 / .4) 0%, color(rec2020 .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3 / .4) 0%, color(rec2020 .5 .6 .7 / .8))", {"format":"specifiedValue"}), "color-mix(in rec2020, color(rec2020 0.1 0.2 0.3 / 0.4) 0%, color(rec2020 0.5 0.6 0.7 / 0.8) 100%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in rec2020, color(rec2020 2 3 4 / 5), color(rec2020 4 6 8 / 10))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 2 3 4 / 5), color(rec2020 4 6 8 / 10))", {"format":"specifiedValue"}), "color-mix(in rec2020, color(rec2020 2 3 4), color(rec2020 4 6 8))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in rec2020, color(rec2020 -2 -3 -4), color(rec2020 -4 -6 -8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 -2 -3 -4), color(rec2020 -4 -6 -8))", {"format":"specifiedValue"}), "color-mix(in rec2020, color(rec2020 -2 -3 -4), color(rec2020 -4 -6 -8))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in rec2020, color(rec2020 -2 -3 -4 / -5), color(rec2020 -4 -6 -8 / -10))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 -2 -3 -4 / -5), color(rec2020 -4 -6 -8 / -10))", {"format":"specifiedValue"}), "color-mix(in rec2020, color(rec2020 -2 -3 -4 / 0), color(rec2020 -4 -6 -8 / 0))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in rec2020, color(rec2020 none none none), color(rec2020 none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 none none none), color(rec2020 none none none))", {"format":"specifiedValue"}), "color-mix(in rec2020, color(rec2020 none none none), color(rec2020 none none none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in rec2020, color(rec2020 none none none), color(rec2020 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 none none none), color(rec2020 .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in rec2020, color(rec2020 none none none), color(rec2020 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in rec2020, color(rec2020 .1 .2 .3), color(rec2020 none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3), color(rec2020 none none none))", {"format":"specifiedValue"}), "color-mix(in rec2020, color(rec2020 0.1 0.2 0.3), color(rec2020 none none none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in rec2020, color(rec2020 .1 .2 none), color(rec2020 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 none), color(rec2020 .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in rec2020, color(rec2020 0.1 0.2 none), color(rec2020 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in rec2020, color(rec2020 .1 .2 .3), color(rec2020 .5 .6 none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3), color(rec2020 .5 .6 none))", {"format":"specifiedValue"}), "color-mix(in rec2020, color(rec2020 0.1 0.2 0.3), color(rec2020 0.5 0.6 none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in rec2020, color(rec2020 none .2 .3), color(rec2020 .5 none .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 none .2 .3), color(rec2020 .5 none .7))", {"format":"specifiedValue"}), "color-mix(in rec2020, color(rec2020 none 0.2 0.3), color(rec2020 0.5 none 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in rec2020, color(rec2020 .1 .2 .3 / none), color(rec2020 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3 / none), color(rec2020 .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in rec2020, color(rec2020 0.1 0.2 0.3 / none), color(rec2020 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in rec2020, color(rec2020 .1 .2 .3 / none), color(rec2020 .5 .6 .7 / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3 / none), color(rec2020 .5 .6 .7 / 0.5))", {"format":"specifiedValue"}), "color-mix(in rec2020, color(rec2020 0.1 0.2 0.3 / none), color(rec2020 0.5 0.6 0.7 / 0.5))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in rec2020, color(rec2020 .1 .2 .3 / none), color(rec2020 .5 .6 .7 / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3 / none), color(rec2020 .5 .6 .7 / none))", {"format":"specifiedValue"}), "color-mix(in rec2020, color(rec2020 0.1 0.2 0.3 / none), color(rec2020 0.5 0.6 0.7 / none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in rec2020, color(rec2020 .1 .2 .3) 0%, color(rec2020 .5 .6 .7) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3) 0%, color(rec2020 .5 .6 .7) 0%)", {"format":"specifiedValue"}), "color-mix(in rec2020, color(rec2020 0.1 0.2 0.3) 0%, color(rec2020 0.5 0.6 0.7) 0%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in rec2020, color(rec2020 .1 .2 .3 / .4) 0%, color(rec2020 .5 .6 .7 / .8) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3 / .4) 0%, color(rec2020 .5 .6 .7 / .8) 0%)", {"format":"specifiedValue"}), "color-mix(in rec2020, color(rec2020 0.1 0.2 0.3 / 0.4) 0%, color(rec2020 0.5 0.6 0.7 / 0.8) 0%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(color(rec2020 .1 .2 .3), color(rec2020 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(color(rec2020 .1 .2 .3), color(rec2020 .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(color(rec2020 .1 .2 .3), color(rec2020 .5 .6 .7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz, color(xyz .1 .2 .3), color(xyz .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3), color(xyz .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3), color(xyz-d65 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz, 50% color(xyz .1 .2 .3), color(xyz .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, 50% color(xyz .1 .2 .3), color(xyz .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3), color(xyz-d65 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz, color(xyz .1 .2 .3), 50% color(xyz .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3), 50% color(xyz .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3), color(xyz-d65 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz, color(xyz .1 .2 .3) 25%, color(xyz .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3) 25%, color(xyz .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3) 25%, color(xyz-d65 0.5 0.6 0.7) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz, color(xyz .1 .2 .3), color(xyz .5 .6 .7) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3), color(xyz .5 .6 .7) 25%)", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3) 75%, color(xyz-d65 0.5 0.6 0.7) 25%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz, color(xyz .1 .2 .3) 25%, color(xyz .5 .6 .7) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3) 25%, color(xyz .5 .6 .7) 75%)", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3) 25%, color(xyz-d65 0.5 0.6 0.7) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz, color(xyz .1 .2 .3) 30%, color(xyz .5 .6 .7) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3) 30%, color(xyz .5 .6 .7) 90%)", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3) 30%, color(xyz-d65 0.5 0.6 0.7) 90%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz, color(xyz .1 .2 .3) 12.5%, color(xyz .5 .6 .7) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3) 12.5%, color(xyz .5 .6 .7) 37.5%)", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3) 12.5%, color(xyz-d65 0.5 0.6 0.7) 37.5%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz, color(xyz .1 .2 .3) 0%, color(xyz .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3) 0%, color(xyz .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3) 0%, color(xyz-d65 0.5 0.6 0.7) 100%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz, color(xyz .1 .2 .3 / .5), color(xyz .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3 / .5), color(xyz .5 .6 .7 / .8))", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3 / 0.5), color(xyz-d65 0.5 0.6 0.7 / 0.8))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz, color(xyz .1 .2 .3 / .4) 25%, color(xyz .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3 / .4) 25%, color(xyz .5 .6 .7 / .8))", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3 / 0.4) 25%, color(xyz-d65 0.5 0.6 0.7 / 0.8) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz, color(xyz .1 .2 .3 / .4), color(xyz .5 .6 .7 / .8) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3 / .4), color(xyz .5 .6 .7 / .8) 25%)", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3 / 0.4) 75%, color(xyz-d65 0.5 0.6 0.7 / 0.8) 25%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz, color(xyz .1 .2 .3 / .4) 25%, color(xyz .5 .6 .7 / .8) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3 / .4) 25%, color(xyz .5 .6 .7 / .8) 75%)", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3 / 0.4) 25%, color(xyz-d65 0.5 0.6 0.7 / 0.8) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz, color(xyz .1 .2 .3 / .4) 30%, color(xyz .5 .6 .7 / .8) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3 / .4) 30%, color(xyz .5 .6 .7 / .8) 90%)", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3 / 0.4) 30%, color(xyz-d65 0.5 0.6 0.7 / 0.8) 90%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz, color(xyz .1 .2 .3 / .4) 12.5%, color(xyz .5 .6 .7 / .8) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3 / .4) 12.5%, color(xyz .5 .6 .7 / .8) 37.5%)", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3 / 0.4) 12.5%, color(xyz-d65 0.5 0.6 0.7 / 0.8) 37.5%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz, color(xyz .1 .2 .3 / .4) 0%, color(xyz .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3 / .4) 0%, color(xyz .5 .6 .7 / .8))", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3 / 0.4) 0%, color(xyz-d65 0.5 0.6 0.7 / 0.8) 100%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz, color(xyz 2 3 4 / 5), color(xyz 4 6 8 / 10))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz 2 3 4 / 5), color(xyz 4 6 8 / 10))", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 2 3 4), color(xyz-d65 4 6 8))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz, color(xyz -2 -3 -4), color(xyz -4 -6 -8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz -2 -3 -4), color(xyz -4 -6 -8))", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 -2 -3 -4), color(xyz-d65 -4 -6 -8))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz, color(xyz -2 -3 -4 / -5), color(xyz -4 -6 -8 / -10))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz -2 -3 -4 / -5), color(xyz -4 -6 -8 / -10))", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 -2 -3 -4 / 0), color(xyz-d65 -4 -6 -8 / 0))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz, color(xyz none none none), color(xyz none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz none none none), color(xyz none none none))", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 none none none), color(xyz-d65 none none none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz, color(xyz none none none), color(xyz .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz none none none), color(xyz .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 none none none), color(xyz-d65 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz, color(xyz .1 .2 .3), color(xyz none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3), color(xyz none none none))", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3), color(xyz-d65 none none none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz, color(xyz .1 .2 none), color(xyz .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 none), color(xyz .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 none), color(xyz-d65 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz, color(xyz .1 .2 .3), color(xyz .5 .6 none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3), color(xyz .5 .6 none))", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3), color(xyz-d65 0.5 0.6 none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz, color(xyz none .2 .3), color(xyz .5 none .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz none .2 .3), color(xyz .5 none .7))", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 none 0.2 0.3), color(xyz-d65 0.5 none 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz, color(xyz .1 .2 .3 / none), color(xyz .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3 / none), color(xyz .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3 / none), color(xyz-d65 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz, color(xyz .1 .2 .3 / none), color(xyz .5 .6 .7 / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3 / none), color(xyz .5 .6 .7 / 0.5))", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3 / none), color(xyz-d65 0.5 0.6 0.7 / 0.5))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz, color(xyz .1 .2 .3 / none), color(xyz .5 .6 .7 / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3 / none), color(xyz .5 .6 .7 / none))", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3 / none), color(xyz-d65 0.5 0.6 0.7 / none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz, color(xyz .1 .2 .3) 0%, color(xyz .5 .6 .7) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3) 0%, color(xyz .5 .6 .7) 0%)", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3) 0%, color(xyz-d65 0.5 0.6 0.7) 0%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz, color(xyz .1 .2 .3 / .4) 0%, color(xyz .5 .6 .7 / .8) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3 / .4) 0%, color(xyz .5 .6 .7 / .8) 0%)", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3 / 0.4) 0%, color(xyz-d65 0.5 0.6 0.7 / 0.8) 0%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(color(xyz .1 .2 .3), color(xyz .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(color(xyz .1 .2 .3), color(xyz .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(color(xyz-d65 .1 .2 .3), color(xyz-d65 .5 .6 .7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3), color(xyz-d50 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3), color(xyz-d50 .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in xyz-d50, color(xyz-d50 0.1 0.2 0.3), color(xyz-d50 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d50, 50% color(xyz-d50 .1 .2 .3), color(xyz-d50 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, 50% color(xyz-d50 .1 .2 .3), color(xyz-d50 .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in xyz-d50, color(xyz-d50 0.1 0.2 0.3), color(xyz-d50 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3), 50% color(xyz-d50 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3), 50% color(xyz-d50 .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in xyz-d50, color(xyz-d50 0.1 0.2 0.3), color(xyz-d50 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3) 25%, color(xyz-d50 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3) 25%, color(xyz-d50 .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in xyz-d50, color(xyz-d50 0.1 0.2 0.3) 25%, color(xyz-d50 0.5 0.6 0.7) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3), color(xyz-d50 .5 .6 .7) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3), color(xyz-d50 .5 .6 .7) 25%)", {"format":"specifiedValue"}), "color-mix(in xyz-d50, color(xyz-d50 0.1 0.2 0.3) 75%, color(xyz-d50 0.5 0.6 0.7) 25%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3) 25%, color(xyz-d50 .5 .6 .7) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3) 25%, color(xyz-d50 .5 .6 .7) 75%)", {"format":"specifiedValue"}), "color-mix(in xyz-d50, color(xyz-d50 0.1 0.2 0.3) 25%, color(xyz-d50 0.5 0.6 0.7) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3) 30%, color(xyz-d50 .5 .6 .7) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3) 30%, color(xyz-d50 .5 .6 .7) 90%)", {"format":"specifiedValue"}), "color-mix(in xyz-d50, color(xyz-d50 0.1 0.2 0.3) 30%, color(xyz-d50 0.5 0.6 0.7) 90%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3) 12.5%, color(xyz-d50 .5 .6 .7) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3) 12.5%, color(xyz-d50 .5 .6 .7) 37.5%)", {"format":"specifiedValue"}), "color-mix(in xyz-d50, color(xyz-d50 0.1 0.2 0.3) 12.5%, color(xyz-d50 0.5 0.6 0.7) 37.5%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3) 0%, color(xyz-d50 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3) 0%, color(xyz-d50 .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in xyz-d50, color(xyz-d50 0.1 0.2 0.3) 0%, color(xyz-d50 0.5 0.6 0.7) 100%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / .5), color(xyz-d50 .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / .5), color(xyz-d50 .5 .6 .7 / .8))", {"format":"specifiedValue"}), "color-mix(in xyz-d50, color(xyz-d50 0.1 0.2 0.3 / 0.5), color(xyz-d50 0.5 0.6 0.7 / 0.8))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / .4) 25%, color(xyz-d50 .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / .4) 25%, color(xyz-d50 .5 .6 .7 / .8))", {"format":"specifiedValue"}), "color-mix(in xyz-d50, color(xyz-d50 0.1 0.2 0.3 / 0.4) 25%, color(xyz-d50 0.5 0.6 0.7 / 0.8) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / .4), color(xyz-d50 .5 .6 .7 / .8) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / .4), color(xyz-d50 .5 .6 .7 / .8) 25%)", {"format":"specifiedValue"}), "color-mix(in xyz-d50, color(xyz-d50 0.1 0.2 0.3 / 0.4) 75%, color(xyz-d50 0.5 0.6 0.7 / 0.8) 25%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / .4) 25%, color(xyz-d50 .5 .6 .7 / .8) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / .4) 25%, color(xyz-d50 .5 .6 .7 / .8) 75%)", {"format":"specifiedValue"}), "color-mix(in xyz-d50, color(xyz-d50 0.1 0.2 0.3 / 0.4) 25%, color(xyz-d50 0.5 0.6 0.7 / 0.8) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / .4) 30%, color(xyz-d50 .5 .6 .7 / .8) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / .4) 30%, color(xyz-d50 .5 .6 .7 / .8) 90%)", {"format":"specifiedValue"}), "color-mix(in xyz-d50, color(xyz-d50 0.1 0.2 0.3 / 0.4) 30%, color(xyz-d50 0.5 0.6 0.7 / 0.8) 90%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / .4) 12.5%, color(xyz-d50 .5 .6 .7 / .8) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / .4) 12.5%, color(xyz-d50 .5 .6 .7 / .8) 37.5%)", {"format":"specifiedValue"}), "color-mix(in xyz-d50, color(xyz-d50 0.1 0.2 0.3 / 0.4) 12.5%, color(xyz-d50 0.5 0.6 0.7 / 0.8) 37.5%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / .4) 0%, color(xyz-d50 .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / .4) 0%, color(xyz-d50 .5 .6 .7 / .8))", {"format":"specifiedValue"}), "color-mix(in xyz-d50, color(xyz-d50 0.1 0.2 0.3 / 0.4) 0%, color(xyz-d50 0.5 0.6 0.7 / 0.8) 100%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d50, color(xyz-d50 2 3 4 / 5), color(xyz-d50 4 6 8 / 10))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 2 3 4 / 5), color(xyz-d50 4 6 8 / 10))", {"format":"specifiedValue"}), "color-mix(in xyz-d50, color(xyz-d50 2 3 4), color(xyz-d50 4 6 8))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d50, color(xyz-d50 -2 -3 -4), color(xyz-d50 -4 -6 -8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 -2 -3 -4), color(xyz-d50 -4 -6 -8))", {"format":"specifiedValue"}), "color-mix(in xyz-d50, color(xyz-d50 -2 -3 -4), color(xyz-d50 -4 -6 -8))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d50, color(xyz-d50 -2 -3 -4 / -5), color(xyz-d50 -4 -6 -8 / -10))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 -2 -3 -4 / -5), color(xyz-d50 -4 -6 -8 / -10))", {"format":"specifiedValue"}), "color-mix(in xyz-d50, color(xyz-d50 -2 -3 -4 / 0), color(xyz-d50 -4 -6 -8 / 0))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d50, color(xyz-d50 none none none), color(xyz-d50 none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 none none none), color(xyz-d50 none none none))", {"format":"specifiedValue"}), "color-mix(in xyz-d50, color(xyz-d50 none none none), color(xyz-d50 none none none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d50, color(xyz-d50 none none none), color(xyz-d50 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 none none none), color(xyz-d50 .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in xyz-d50, color(xyz-d50 none none none), color(xyz-d50 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3), color(xyz-d50 none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3), color(xyz-d50 none none none))", {"format":"specifiedValue"}), "color-mix(in xyz-d50, color(xyz-d50 0.1 0.2 0.3), color(xyz-d50 none none none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 none), color(xyz-d50 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 none), color(xyz-d50 .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in xyz-d50, color(xyz-d50 0.1 0.2 none), color(xyz-d50 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3), color(xyz-d50 .5 .6 none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3), color(xyz-d50 .5 .6 none))", {"format":"specifiedValue"}), "color-mix(in xyz-d50, color(xyz-d50 0.1 0.2 0.3), color(xyz-d50 0.5 0.6 none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d50, color(xyz-d50 none .2 .3), color(xyz-d50 .5 none .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 none .2 .3), color(xyz-d50 .5 none .7))", {"format":"specifiedValue"}), "color-mix(in xyz-d50, color(xyz-d50 none 0.2 0.3), color(xyz-d50 0.5 none 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / none), color(xyz-d50 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / none), color(xyz-d50 .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in xyz-d50, color(xyz-d50 0.1 0.2 0.3 / none), color(xyz-d50 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / none), color(xyz-d50 .5 .6 .7 / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / none), color(xyz-d50 .5 .6 .7 / 0.5))", {"format":"specifiedValue"}), "color-mix(in xyz-d50, color(xyz-d50 0.1 0.2 0.3 / none), color(xyz-d50 0.5 0.6 0.7 / 0.5))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / none), color(xyz-d50 .5 .6 .7 / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / none), color(xyz-d50 .5 .6 .7 / none))", {"format":"specifiedValue"}), "color-mix(in xyz-d50, color(xyz-d50 0.1 0.2 0.3 / none), color(xyz-d50 0.5 0.6 0.7 / none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3) 0%, color(xyz-d50 .5 .6 .7) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3) 0%, color(xyz-d50 .5 .6 .7) 0%)", {"format":"specifiedValue"}), "color-mix(in xyz-d50, color(xyz-d50 0.1 0.2 0.3) 0%, color(xyz-d50 0.5 0.6 0.7) 0%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / .4) 0%, color(xyz-d50 .5 .6 .7 / .8) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / .4) 0%, color(xyz-d50 .5 .6 .7 / .8) 0%)", {"format":"specifiedValue"}), "color-mix(in xyz-d50, color(xyz-d50 0.1 0.2 0.3 / 0.4) 0%, color(xyz-d50 0.5 0.6 0.7 / 0.8) 0%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(color(xyz-d50 .1 .2 .3), color(xyz-d50 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(color(xyz-d50 .1 .2 .3), color(xyz-d50 .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(color(xyz-d50 .1 .2 .3), color(xyz-d50 .5 .6 .7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3), color(xyz-d65 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3), color(xyz-d65 .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3), color(xyz-d65 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d65, 50% color(xyz-d65 .1 .2 .3), color(xyz-d65 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, 50% color(xyz-d65 .1 .2 .3), color(xyz-d65 .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3), color(xyz-d65 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3), 50% color(xyz-d65 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3), 50% color(xyz-d65 .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3), color(xyz-d65 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3) 25%, color(xyz-d65 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3) 25%, color(xyz-d65 .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3) 25%, color(xyz-d65 0.5 0.6 0.7) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3), color(xyz-d65 .5 .6 .7) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3), color(xyz-d65 .5 .6 .7) 25%)", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3) 75%, color(xyz-d65 0.5 0.6 0.7) 25%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3) 25%, color(xyz-d65 .5 .6 .7) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3) 25%, color(xyz-d65 .5 .6 .7) 75%)", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3) 25%, color(xyz-d65 0.5 0.6 0.7) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3) 30%, color(xyz-d65 .5 .6 .7) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3) 30%, color(xyz-d65 .5 .6 .7) 90%)", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3) 30%, color(xyz-d65 0.5 0.6 0.7) 90%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3) 12.5%, color(xyz-d65 .5 .6 .7) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3) 12.5%, color(xyz-d65 .5 .6 .7) 37.5%)", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3) 12.5%, color(xyz-d65 0.5 0.6 0.7) 37.5%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3) 0%, color(xyz-d65 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3) 0%, color(xyz-d65 .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3) 0%, color(xyz-d65 0.5 0.6 0.7) 100%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / .5), color(xyz-d65 .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / .5), color(xyz-d65 .5 .6 .7 / .8))", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3 / 0.5), color(xyz-d65 0.5 0.6 0.7 / 0.8))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / .4) 25%, color(xyz-d65 .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / .4) 25%, color(xyz-d65 .5 .6 .7 / .8))", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3 / 0.4) 25%, color(xyz-d65 0.5 0.6 0.7 / 0.8) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / .4), color(xyz-d65 .5 .6 .7 / .8) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / .4), color(xyz-d65 .5 .6 .7 / .8) 25%)", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3 / 0.4) 75%, color(xyz-d65 0.5 0.6 0.7 / 0.8) 25%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / .4) 25%, color(xyz-d65 .5 .6 .7 / .8) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / .4) 25%, color(xyz-d65 .5 .6 .7 / .8) 75%)", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3 / 0.4) 25%, color(xyz-d65 0.5 0.6 0.7 / 0.8) 75%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / .4) 30%, color(xyz-d65 .5 .6 .7 / .8) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / .4) 30%, color(xyz-d65 .5 .6 .7 / .8) 90%)", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3 / 0.4) 30%, color(xyz-d65 0.5 0.6 0.7 / 0.8) 90%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / .4) 12.5%, color(xyz-d65 .5 .6 .7 / .8) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / .4) 12.5%, color(xyz-d65 .5 .6 .7 / .8) 37.5%)", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3 / 0.4) 12.5%, color(xyz-d65 0.5 0.6 0.7 / 0.8) 37.5%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / .4) 0%, color(xyz-d65 .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / .4) 0%, color(xyz-d65 .5 .6 .7 / .8))", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3 / 0.4) 0%, color(xyz-d65 0.5 0.6 0.7 / 0.8) 100%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d65, color(xyz-d65 2 3 4 / 5), color(xyz-d65 4 6 8 / 10))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 2 3 4 / 5), color(xyz-d65 4 6 8 / 10))", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 2 3 4), color(xyz-d65 4 6 8))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d65, color(xyz-d65 -2 -3 -4), color(xyz-d65 -4 -6 -8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 -2 -3 -4), color(xyz-d65 -4 -6 -8))", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 -2 -3 -4), color(xyz-d65 -4 -6 -8))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d65, color(xyz-d65 -2 -3 -4 / -5), color(xyz-d65 -4 -6 -8 / -10))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 -2 -3 -4 / -5), color(xyz-d65 -4 -6 -8 / -10))", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 -2 -3 -4 / 0), color(xyz-d65 -4 -6 -8 / 0))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d65, color(xyz-d65 none none none), color(xyz-d65 none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 none none none), color(xyz-d65 none none none))", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 none none none), color(xyz-d65 none none none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d65, color(xyz-d65 none none none), color(xyz-d65 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 none none none), color(xyz-d65 .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 none none none), color(xyz-d65 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3), color(xyz-d65 none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3), color(xyz-d65 none none none))", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3), color(xyz-d65 none none none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 none), color(xyz-d65 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 none), color(xyz-d65 .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 none), color(xyz-d65 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3), color(xyz-d65 .5 .6 none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3), color(xyz-d65 .5 .6 none))", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3), color(xyz-d65 0.5 0.6 none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d65, color(xyz-d65 none .2 .3), color(xyz-d65 .5 none .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 none .2 .3), color(xyz-d65 .5 none .7))", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 none 0.2 0.3), color(xyz-d65 0.5 none 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / none), color(xyz-d65 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / none), color(xyz-d65 .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3 / none), color(xyz-d65 0.5 0.6 0.7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / none), color(xyz-d65 .5 .6 .7 / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / none), color(xyz-d65 .5 .6 .7 / 0.5))", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3 / none), color(xyz-d65 0.5 0.6 0.7 / 0.5))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / none), color(xyz-d65 .5 .6 .7 / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / none), color(xyz-d65 .5 .6 .7 / none))", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3 / none), color(xyz-d65 0.5 0.6 0.7 / none))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3) 0%, color(xyz-d65 .5 .6 .7) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3) 0%, color(xyz-d65 .5 .6 .7) 0%)", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3) 0%, color(xyz-d65 0.5 0.6 0.7) 0%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / .4) 0%, color(xyz-d65 .5 .6 .7 / .8) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / .4) 0%, color(xyz-d65 .5 .6 .7 / .8) 0%)", {"format":"specifiedValue"}), "color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3 / 0.4) 0%, color(xyz-d65 0.5 0.6 0.7 / 0.8) 0%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(color(xyz-d65 .1 .2 .3), color(xyz-d65 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(color(xyz-d65 .1 .2 .3), color(xyz-d65 .5 .6 .7))", {"format":"specifiedValue"}), "color-mix(color(xyz-d65 .1 .2 .3), color(xyz-d65 .5 .6 .7))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, red 50%,       blue 50%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 50%,       blue 50%)", {"format":"specifiedValue"}), "color-mix(in srgb, red, blue)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, red 10%,       blue 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 10%,       blue 90%)", {"format":"specifiedValue"}), "color-mix(in srgb, red 10%, blue 90%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, red 50%,       blue 40%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 50%,       blue 40%)", {"format":"specifiedValue"}), "color-mix(in srgb, red 50%, blue 40%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, red 40%,       blue 50%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 40%,       blue 50%)", {"format":"specifiedValue"}), "color-mix(in srgb, red 40%, blue 50%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, red 30%,       blue 40%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 30%,       blue 40%)", {"format":"specifiedValue"}), "color-mix(in srgb, red 30%, blue 40%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, red 75%,       blue 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 75%,       blue 75%)", {"format":"specifiedValue"}), "color-mix(in srgb, red, blue)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, red 0% ,       blue 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 0% ,       blue 0%)", {"format":"specifiedValue"}), "color-mix(in srgb, red 0%, blue 0%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, red calc(10%), blue 50%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red calc(10%), blue 50%)", {"format":"specifiedValue"}), "color-mix(in srgb, red calc(10%), blue 50%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, red 50%,       blue calc(10%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 50%,       blue calc(10%))", {"format":"specifiedValue"}), "color-mix(in srgb, red 50%, blue calc(10%))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, red calc(10%), blue calc(90%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red calc(10%), blue calc(90%))", {"format":"specifiedValue"}), "color-mix(in srgb, red calc(10%), blue calc(90%))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, red 50%,       blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 50%,       blue)", {"format":"specifiedValue"}), "color-mix(in srgb, red, blue)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, red 10%,       blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 10%,       blue)", {"format":"specifiedValue"}), "color-mix(in srgb, red 10%, blue 90%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, red calc(50%), blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red calc(50%), blue)", {"format":"specifiedValue"}), "color-mix(in srgb, red calc(50%), blue)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, red,           blue 50%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red,           blue 50%)", {"format":"specifiedValue"}), "color-mix(in srgb, red, blue)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, red,           blue 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red,           blue 90%)", {"format":"specifiedValue"}), "color-mix(in srgb, red 10%, blue 90%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, red,           blue calc(50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red,           blue calc(50%))", {"format":"specifiedValue"}), "color-mix(in srgb, red, blue calc(50%))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, red,           blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red,           blue)", {"format":"specifiedValue"}), "color-mix(in srgb, red, blue)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, red)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red)", {"format":"specifiedValue"}), "color-mix(in srgb, red)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, red 100%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 100%)", {"format":"specifiedValue"}), "color-mix(in srgb, red)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, red 50%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 50%)", {"format":"specifiedValue"}), "color-mix(in srgb, red 50%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, red, green, blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red, green, blue)", {"format":"specifiedValue"}), "color-mix(in srgb, red, green, blue)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in hsl, red, green, blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, red, green, blue)", {"format":"specifiedValue"}), "color-mix(in hsl, red, green, blue)", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, red 50%, green 30%, blue 20%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 50%, green 30%, blue 20%)", {"format":"specifiedValue"}), "color-mix(in srgb, red 50%, green 30%, blue 20%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, red 30%, green 60%, blue 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 30%, green 60%, blue 90%)", {"format":"specifiedValue"}), "color-mix(in srgb, red 30%, green 60%, blue 90%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(red 60%, green, blue 50%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(red 60%, green, blue 50%)", {"format":"specifiedValue"}), "color-mix(red 60%, green 0%, blue 50%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, red 60%, green, blue 50%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 60%, green, blue 50%)", {"format":"specifiedValue"}), "color-mix(in srgb, red 60%, green 0%, blue 50%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, red 60%, green, white, blue 50%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 60%, green, white, blue 50%)", {"format":"specifiedValue"}), "color-mix(in srgb, red 60%, green 0%, white 0%, blue 50%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, red calc(60%), green, blue 50%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red calc(60%), green, blue 50%)", {"format":"specifiedValue"}), "color-mix(in srgb, red calc(60%), green, blue 50%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, red calc(60%), green, white, blue 50%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red calc(60%), green, white, blue 50%)", {"format":"specifiedValue"}), "color-mix(in srgb, red calc(60%), green, white, blue 50%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, red 60%, green, blue 40%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 60%, green, blue 40%)", {"format":"specifiedValue"}), "color-mix(in srgb, red 60%, green 0%, blue 40%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, red 50%, green, blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 50%, green, blue)", {"format":"specifiedValue"}), "color-mix(in srgb, red 50%, green 25%, blue 25%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, red, green 25%, blue 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red, green 25%, blue 25%)", {"format":"specifiedValue"}), "color-mix(in srgb, red 50%, green 25%, blue 25%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, red, green, blue, white)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red, green, blue, white)", {"format":"specifiedValue"}), "color-mix(in srgb, red, green, blue, white)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, currentcolor, red, blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, currentcolor, red, blue)", {"format":"specifiedValue"}), "color-mix(in srgb, currentcolor, red, blue)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, red 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 0%)", {"format":"specifiedValue"}), "color-mix(in srgb, red 0%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, red 0%, green 0%, blue 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 0%, green 0%, blue 0%)", {"format":"specifiedValue"}), "color-mix(in srgb, red 0%, green 0%, blue 0%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(red)", () => {
    assertFuzzyColor(assert, resolve("color-mix(red)", {"format":"specifiedValue"}), "color-mix(red)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in oklch longer hue, red, green, blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch longer hue, red, green, blue)", {"format":"specifiedValue"}), "color-mix(in oklch longer hue, red, green, blue)", 0.0005);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, color-mix(in srgb, red), blue, green)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color-mix(in srgb, red), blue, green)", {"format":"specifiedValue"}), "color-mix(in srgb, color-mix(in srgb, red), blue, green)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, red 70%, blue 70%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 70%, blue 70%)", {"format":"specifiedValue"}), "color-mix(in srgb, red, blue)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, red 100%, blue 100%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 100%, blue 100%)", {"format":"specifiedValue"}), "color-mix(in srgb, red, blue)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, red 40%, green 40%, blue 40%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 40%, green 40%, blue 40%)", {"format":"specifiedValue"}), "color-mix(in srgb, red, green, blue)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, red 30%, blue 30%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 30%, blue 30%)", {"format":"specifiedValue"}), "color-mix(in srgb, red 30%, blue 30%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, red 20%, green 20%, blue 20%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 20%, green 20%, blue 20%)", {"format":"specifiedValue"}), "color-mix(in srgb, red 20%, green 20%, blue 20%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, red 80%, green 80%, blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 80%, green 80%, blue)", {"format":"specifiedValue"}), "color-mix(in srgb, red 80%, green 80%, blue 0%)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, red calc(50%), blue calc(50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red calc(50%), blue calc(50%))", {"format":"specifiedValue"}), "color-mix(in srgb, red calc(50%), blue calc(50%))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, red 50%, blue min(50%, 60%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 50%, blue min(50%, 60%))", {"format":"specifiedValue"}), "color-mix(in srgb, red 50%, blue calc(50%))", FUZZY_EPSILON);
  });
  it("[fuzzy_test_valid_color] color-mix(in srgb, green, green)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, green, green)", {"format":"specifiedValue"}), "color-mix(in srgb, green, green)", FUZZY_EPSILON);
  });
});
