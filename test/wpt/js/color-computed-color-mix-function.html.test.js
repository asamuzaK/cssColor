/**
 * Auto-generated from WPT css-color/parsing
 */
import { assert, describe, it } from 'vitest';
import { resolve } from '../../../src/index.js';
import { assertFuzzyColor, FUZZY_EPSILON } from '../../resource/helper.mjs';

describe('WPT: color-computed-color-mix-function.html', () => {
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(120deg 10% 20%), hsl(30deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 10% 20%), hsl(30deg 30% 40%))"), "color(srgb 0.33 0.36 0.24)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(120deg 10% 20%) 25%, hsl(30deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 10% 20%) 25%, hsl(30deg 30% 40%))"), "color(srgb 0.4375 0.415625 0.2625)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, 25% hsl(120deg 10% 20%), hsl(30deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, 25% hsl(120deg 10% 20%), hsl(30deg 30% 40%))"), "color(srgb 0.4375 0.415625 0.2625)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(120deg 10% 20%), 25% hsl(30deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 10% 20%), 25% hsl(30deg 30% 40%))"), "color(srgb 0.240625 0.2875 0.2125)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(120deg 10% 20%), hsl(30deg 30% 40%) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 10% 20%), hsl(30deg 30% 40%) 25%)"), "color(srgb 0.240625 0.2875 0.2125)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(120deg 10% 20%) 25%, hsl(30deg 30% 40%) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 10% 20%) 25%, hsl(30deg 30% 40%) 75%)"), "color(srgb 0.4375 0.415625 0.2625)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(120deg 10% 20%) 30%, hsl(30deg 30% 40%) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 10% 20%) 30%, hsl(30deg 30% 40%) 90%)"), "color(srgb 0.4375 0.415625 0.2625)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(120deg 10% 20%) 12.5%, hsl(30deg 30% 40%) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 10% 20%) 12.5%, hsl(30deg 30% 40%) 37.5%)"), "color(srgb 0.4375 0.415625 0.2625 / 0.5)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(120deg 10% 20%) 0%, hsl(30deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 10% 20%) 0%, hsl(30deg 30% 40%))"), "color(srgb 0.52 0.4 0.28)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(120deg 10% 20% / .4), hsl(30deg 30% 40% / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 10% 20% / .4), hsl(30deg 30% 40% / .8))"), "color(srgb 0.372222 0.411111 0.255556 / 0.6)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(120deg 10% 20%) 25%, hsl(30deg 30% 40% / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 10% 20%) 25%, hsl(30deg 30% 40% / .8))"), "color(srgb 0.42346 0.402889 0.258893 / 0.85)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, 25% hsl(120deg 10% 20% / .4), hsl(30deg 30% 40% / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, 25% hsl(120deg 10% 20% / .4), hsl(30deg 30% 40% / .8))"), "color(srgb 0.472245 0.447041 0.270612 / 0.7)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(120deg 10% 20% / .4), 25% hsl(30deg 30% 40% / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 10% 20% / .4), 25% hsl(30deg 30% 40% / .8))"), "color(srgb 0.2674 0.3304 0.2296 / 0.5)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(120deg 10% 20% / .4), hsl(30deg 30% 40% / .8) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 10% 20% / .4), hsl(30deg 30% 40% / .8) 25%)"), "color(srgb 0.2674 0.3304 0.2296 / 0.5)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(120deg 10% 20% / .4) 25%, hsl(30deg 30% 40% / .8) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 10% 20% / .4) 25%, hsl(30deg 30% 40% / .8) 75%)"), "color(srgb 0.472245 0.447041 0.270612 / 0.7)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(120deg 10% 20% / .4) 30%, hsl(30deg 30% 40% / .8) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 10% 20% / .4) 30%, hsl(30deg 30% 40% / .8) 90%)"), "color(srgb 0.472245 0.447041 0.270612 / 0.7)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(120deg 10% 20% / .4) 12.5%, hsl(30deg 30% 40% / .8) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 10% 20% / .4) 12.5%, hsl(30deg 30% 40% / .8) 37.5%)"), "color(srgb 0.472245 0.447041 0.270612 / 0.35)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(120deg 10% 20% / .4) 0%, hsl(30deg 30% 40% / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 10% 20% / .4) 0%, hsl(30deg 30% 40% / .8))"), "color(srgb 0.52 0.4 0.28 / 0.8)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, transparent, hsl(30deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, transparent, hsl(30deg 30% 40%))"), "color(srgb 0.52 0.4 0.28 / 0.5)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, transparent 10%, hsl(30deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, transparent 10%, hsl(30deg 30% 40%))"), "color(srgb 0.52 0.4 0.28 / 0.9)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(120deg 10% 20% / 0), hsl(30deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 10% 20% / 0), hsl(30deg 30% 40%))"), "color(srgb 0.46 0.52 0.28 / 0.5)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(120deg 10% 20% / 0) 10%, hsl(30deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 10% 20% / 0) 10%, hsl(30deg 30% 40%))"), "color(srgb 0.52 0.436 0.28 / 0.9)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, white, blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, white, blue)"), "color(srgb 0.625 0.625 0.875)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, white 10%, blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, white 10%, blue)"), "color(srgb 0.145 0.145 0.955)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(40deg 50% 50%), hsl(60deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(40deg 50% 50%), hsl(60deg 50% 50%))"), "color(srgb 0.75 0.666667 0.25)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(60deg 50% 50%), hsl(40deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(60deg 50% 50%), hsl(40deg 50% 50%))"), "color(srgb 0.75 0.666667 0.25)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(50deg 50% 50%), hsl(330deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(50deg 50% 50%), hsl(330deg 50% 50%))"), "color(srgb 0.75 0.333333 0.25)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(330deg 50% 50%), hsl(50deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(330deg 50% 50%), hsl(50deg 50% 50%))"), "color(srgb 0.75 0.333333 0.25)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(20deg 50% 50%), hsl(320deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(20deg 50% 50%), hsl(320deg 50% 50%))"), "color(srgb 0.75 0.25 0.333333)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(320deg 50% 50%), hsl(20deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(320deg 50% 50%), hsl(20deg 50% 50%))"), "color(srgb 0.75 0.25 0.333333)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl shorter hue, hsl(40deg 50% 50%), hsl(60deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl shorter hue, hsl(40deg 50% 50%), hsl(60deg 50% 50%))"), "color(srgb 0.75 0.666667 0.25)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl shorter hue, hsl(60deg 50% 50%), hsl(40deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl shorter hue, hsl(60deg 50% 50%), hsl(40deg 50% 50%))"), "color(srgb 0.75 0.666667 0.25)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl shorter hue, hsl(50deg 50% 50%), hsl(330deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl shorter hue, hsl(50deg 50% 50%), hsl(330deg 50% 50%))"), "color(srgb 0.75 0.333333 0.25)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl shorter hue, hsl(330deg 50% 50%), hsl(50deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl shorter hue, hsl(330deg 50% 50%), hsl(50deg 50% 50%))"), "color(srgb 0.75 0.333333 0.25)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl shorter hue, hsl(20deg 50% 50%), hsl(320deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl shorter hue, hsl(20deg 50% 50%), hsl(320deg 50% 50%))"), "color(srgb 0.75 0.25 0.333333)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl shorter hue, hsl(320deg 50% 50%), hsl(20deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl shorter hue, hsl(320deg 50% 50%), hsl(20deg 50% 50%))"), "color(srgb 0.75 0.25 0.333333)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl shorter hue, hsl(60deg 50% 50%), hsl(60deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl shorter hue, hsl(60deg 50% 50%), hsl(60deg 50% 50%))"), "color(srgb 0.75 0.75 0.25)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl shorter hue, red, white)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl shorter hue, red, white)"), "color(srgb 0.875 0.625 0.625)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl shorter hue, red, black)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl shorter hue, red, black)"), "color(srgb 0.375 0.125 0.125)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl shorter hue, red, transparent)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl shorter hue, red, transparent)"), "color(srgb 1 0 0 / 0.5)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl longer hue, hsl(40deg 50% 50%), hsl(60deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl longer hue, hsl(40deg 50% 50%), hsl(60deg 50% 50%))"), "color(srgb 0.25 0.333333 0.75)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl longer hue, hsl(60deg 50% 50%), hsl(40deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl longer hue, hsl(60deg 50% 50%), hsl(40deg 50% 50%))"), "color(srgb 0.25 0.333333 0.75)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl longer hue, hsl(50deg 50% 50%), hsl(330deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl longer hue, hsl(50deg 50% 50%), hsl(330deg 50% 50%))"), "color(srgb 0.25 0.666667 0.75)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl longer hue, hsl(330deg 50% 50%), hsl(50deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl longer hue, hsl(330deg 50% 50%), hsl(50deg 50% 50%))"), "color(srgb 0.25 0.666667 0.75)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl longer hue, hsl(20deg 50% 50%), hsl(320deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl longer hue, hsl(20deg 50% 50%), hsl(320deg 50% 50%))"), "color(srgb 0.25 0.75 0.666667)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl longer hue, hsl(320deg 50% 50%), hsl(20deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl longer hue, hsl(320deg 50% 50%), hsl(20deg 50% 50%))"), "color(srgb 0.25 0.75 0.666667)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl longer hue, hsl(60deg 50% 50%), hsl(60deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl longer hue, hsl(60deg 50% 50%), hsl(60deg 50% 50%))"), "color(srgb 0.25 0.25 0.75)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl longer hue, red, white)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl longer hue, red, white)"), "color(srgb 0.625 0.875 0.875)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl longer hue, red, black)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl longer hue, red, black)"), "color(srgb 0.125 0.375 0.375)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl longer hue, red, transparent)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl longer hue, red, transparent)"), "color(srgb 0 1 1 / 0.5)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl increasing hue, hsl(40deg 50% 50%), hsl(60deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl increasing hue, hsl(40deg 50% 50%), hsl(60deg 50% 50%))"), "color(srgb 0.75 0.666667 0.25)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl increasing hue, hsl(60deg 50% 50%), hsl(40deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl increasing hue, hsl(60deg 50% 50%), hsl(40deg 50% 50%))"), "color(srgb 0.25 0.333333 0.75)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl increasing hue, hsl(50deg 50% 50%), hsl(330deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl increasing hue, hsl(50deg 50% 50%), hsl(330deg 50% 50%))"), "color(srgb 0.25 0.666667 0.75)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl increasing hue, hsl(330deg 50% 50%), hsl(50deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl increasing hue, hsl(330deg 50% 50%), hsl(50deg 50% 50%))"), "color(srgb 0.75 0.333333 0.25)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl increasing hue, hsl(20deg 50% 50%), hsl(320deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl increasing hue, hsl(20deg 50% 50%), hsl(320deg 50% 50%))"), "color(srgb 0.25 0.75 0.666667)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl increasing hue, hsl(320deg 50% 50%), hsl(20deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl increasing hue, hsl(320deg 50% 50%), hsl(20deg 50% 50%))"), "color(srgb 0.75 0.25 0.333333)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl increasing hue, hsl(60deg 50% 50%), hsl(60deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl increasing hue, hsl(60deg 50% 50%), hsl(60deg 50% 50%))"), "color(srgb 0.75 0.75 0.25)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl increasing hue, red, white)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl increasing hue, red, white)"), "color(srgb 0.875 0.625 0.625)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl increasing hue, red, black)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl increasing hue, red, black)"), "color(srgb 0.375 0.125 0.125)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl increasing hue, red, transparent)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl increasing hue, red, transparent)"), "color(srgb 1 0 0 / 0.5)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl decreasing hue, hsl(40deg 50% 50%), hsl(60deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl decreasing hue, hsl(40deg 50% 50%), hsl(60deg 50% 50%))"), "color(srgb 0.25 0.333333 0.75)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl decreasing hue, hsl(60deg 50% 50%), hsl(40deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl decreasing hue, hsl(60deg 50% 50%), hsl(40deg 50% 50%))"), "color(srgb 0.75 0.666667 0.25)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl decreasing hue, hsl(50deg 50% 50%), hsl(330deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl decreasing hue, hsl(50deg 50% 50%), hsl(330deg 50% 50%))"), "color(srgb 0.75 0.333333 0.25)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl decreasing hue, hsl(330deg 50% 50%), hsl(50deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl decreasing hue, hsl(330deg 50% 50%), hsl(50deg 50% 50%))"), "color(srgb 0.25 0.666667 0.75)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl decreasing hue, hsl(20deg 50% 50%), hsl(320deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl decreasing hue, hsl(20deg 50% 50%), hsl(320deg 50% 50%))"), "color(srgb 0.75 0.25 0.333333)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl decreasing hue, hsl(320deg 50% 50%), hsl(20deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl decreasing hue, hsl(320deg 50% 50%), hsl(20deg 50% 50%))"), "color(srgb 0.25 0.75 0.666667)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl decreasing hue, hsl(60deg 50% 50%), hsl(60deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl decreasing hue, hsl(60deg 50% 50%), hsl(60deg 50% 50%))"), "color(srgb 0.75 0.75 0.25)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl decreasing hue, red, white)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl decreasing hue, red, white)"), "color(srgb 0.875 0.625 0.625)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl decreasing hue, red, black)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl decreasing hue, red, black)"), "color(srgb 0.375 0.125 0.125)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl decreasing hue, red, transparent)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl decreasing hue, red, transparent)"), "color(srgb 1 0 0 / 0.5)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hsl, hsl(none none none), hsl(none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(none none none), hsl(none none none))"), "hsl(none none none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hsl, hsl(none none none), hsl(30deg 40% 80%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(none none none), hsl(30deg 40% 80%))"), "color(srgb 0.88 0.8 0.72)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hsl, hsl(120deg 20% 40%), hsl(none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 20% 40%), hsl(none none none))"), "color(srgb 0.32 0.48 0.32)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hsl, hsl(120deg 20% none), hsl(30deg 40% 60%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 20% none), hsl(30deg 40% 60%))"), "color(srgb 0.66 0.72 0.48)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hsl, hsl(120deg 20% 40%), hsl(30deg 20% none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 20% 40%), hsl(30deg 20% none))"), "color(srgb 0.44 0.48 0.32)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hsl, hsl(none 20% 40%), hsl(30deg none 80%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(none 20% 40%), hsl(30deg none 80%))"), "color(srgb 0.68 0.6 0.52)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hsl, hsl(120deg 40% 40% / none), hsl(0deg 40% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 40% 40% / none), hsl(0deg 40% 40%))"), "color(srgb 0.56 0.56 0.24)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hsl, hsl(120deg 40% 40% / none), hsl(0deg 40% 40% / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 40% 40% / none), hsl(0deg 40% 40% / 0.5))"), "color(srgb 0.56 0.56 0.24 / 0.5)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hsl, hsl(120deg 40% 40% / none), hsl(0deg 40% 40% / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 40% 40% / none), hsl(0deg 40% 40% / none))"), "hsl(60 40% 40% / none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hsl, hsl(30deg 40% 80% / 25%) 0%, hsl(90deg none none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(30deg 40% 80% / 25%) 0%, hsl(90deg none none / none))"), "color(srgb 0.8 0.88 0.72 / 0.25)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hsl, hsl(30deg 40% 80% / 25%) 0%, hsl(none 50% none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(30deg 40% 80% / 25%) 0%, hsl(none 50% none / none))"), "color(srgb 0.9 0.8 0.7 / 0.25)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hsl, hsl(30deg 40% 80% / 25%) 0%, hsl(none none 50% / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(30deg 40% 80% / 25%) 0%, hsl(none none 50% / none))"), "color(srgb 0.7 0.5 0.3 / 0.25)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hsl, hsl(30deg 40% 80% / 25%) 0%, hsl(90deg 50% none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(30deg 40% 80% / 25%) 0%, hsl(90deg 50% none / none))"), "color(srgb 0.8 0.9 0.7 / 0.25)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hsl, hsl(30deg 40% 80% / 25%) 0%, hsl(none none none / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(30deg 40% 80% / 25%) 0%, hsl(none none none / 0.5))"), "color(srgb 0.88 0.8 0.72 / 0.5)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hsl, hsl(30deg 40% 80% / 25%) 0%, hsl(90deg none none / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(30deg 40% 80% / 25%) 0%, hsl(90deg none none / 0.5))"), "color(srgb 0.8 0.88 0.72 / 0.5)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(120deg 10% 20%) 0%, hsl(30deg 30% 40%) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 10% 20%) 0%, hsl(30deg 30% 40%) 0%)"), "color(srgb 0.33 0.36 0.24 / 0)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(120deg 10% 20% / .4) 0%, hsl(30deg 30% 40% / .8) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(120deg 10% 20% / .4) 0%, hsl(30deg 30% 40% / .8) 0%)"), "color(srgb 0.372222 0.411111 0.255556 / 0)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, lch(0.1 0 0), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, lch(0.1 0 0), hsl(11 33 44))"), "color(srgb 0.25713316 0.19765042 0.18429716)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(120deg 10% 20%), hwb(30deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20%), hwb(30deg 30% 40%))"), "color(srgb 0.575 0.7 0.2)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(120deg 10% 20%) 25%, hwb(30deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20%) 25%, hwb(30deg 30% 40%))"), "color(srgb 0.65 0.6 0.25)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, 25% hwb(120deg 10% 20%), hwb(30deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, 25% hwb(120deg 10% 20%), hwb(30deg 30% 40%))"), "color(srgb 0.65 0.6 0.25)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(120deg 10% 20%), 25% hwb(30deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20%), 25% hwb(30deg 30% 40%))"), "color(srgb 0.375 0.75 0.15)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(120deg 10% 20%), hwb(30deg 30% 40%) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20%), hwb(30deg 30% 40%) 25%)"), "color(srgb 0.375 0.75 0.15)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(120deg 10% 20%) 25%, hwb(30deg 30% 40%) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20%) 25%, hwb(30deg 30% 40%) 75%)"), "color(srgb 0.65 0.6 0.25)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(120deg 10% 20%) 30%, hwb(30deg 30% 40%) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20%) 30%, hwb(30deg 30% 40%) 90%)"), "color(srgb 0.65 0.6 0.25)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(120deg 10% 20%) 12.5%, hwb(30deg 30% 40%) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20%) 12.5%, hwb(30deg 30% 40%) 37.5%)"), "color(srgb 0.65 0.6 0.25 / 0.5)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(120deg 10% 20%) 0%, hwb(30deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20%) 0%, hwb(30deg 30% 40%))"), "color(srgb 0.6 0.45 0.3)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(120deg 10% 20% / .4), hwb(30deg 30% 40% / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20% / .4), hwb(30deg 30% 40% / .8))"), "color(srgb 0.558333 0.666667 0.233333 / 0.6)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(120deg 10% 20% / .4) 25%, hwb(30deg 30% 40% / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20% / .4) 25%, hwb(30deg 30% 40% / .8))"), "color(srgb 0.628571 0.583929 0.271429 / 0.7)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, 25% hwb(120deg 10% 20% / .4), hwb(30deg 30% 40% / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, 25% hwb(120deg 10% 20% / .4), hwb(30deg 30% 40% / .8))"), "color(srgb 0.628571 0.583929 0.271429 / 0.7)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(120deg 10% 20%), 25% hwb(30deg 30% 40% / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20%), 25% hwb(30deg 30% 40% / .8))"), "color(srgb 0.373026 0.757895 0.142105 / 0.95)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(120deg 10% 20% / .4), hwb(30deg 30% 40% / .8) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20% / .4), hwb(30deg 30% 40% / .8) 25%)"), "color(srgb 0.3825 0.72 0.18 / 0.5)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(120deg 10% 20% / .4) 25%, hwb(30deg 30% 40% / .8) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20% / .4) 25%, hwb(30deg 30% 40% / .8) 75%)"), "color(srgb 0.628571 0.583929 0.271429 / 0.7)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(120deg 10% 20% / .4) 30%, hwb(30deg 30% 40% / .8) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20% / .4) 30%, hwb(30deg 30% 40% / .8) 90%)"), "color(srgb 0.628571 0.583929 0.271429 / 0.7)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(120deg 10% 20% / .4) 12.5%, hwb(30deg 30% 40% / .8) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20% / .4) 12.5%, hwb(30deg 30% 40% / .8) 37.5%)"), "color(srgb 0.628571 0.583929 0.271429 / 0.35)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(120deg 10% 20% / .4) 0%, hwb(30deg 30% 40% / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20% / .4) 0%, hwb(30deg 30% 40% / .8))"), "color(srgb 0.6 0.45 0.3 / 0.8)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, transparent, hwb(30deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, transparent, hwb(30deg 30% 40%))"), "color(srgb 0.6 0.45 0.3 / 0.5)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, transparent 10%, hwb(30deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, transparent 10%, hwb(30deg 30% 40%))"), "color(srgb 0.6 0.45 0.3 / 0.9)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(120deg 10% 20% / 0), hwb(30deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20% / 0), hwb(30deg 30% 40%))"), "color(srgb 0.525 0.6 0.3 / 0.5)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(120deg 10% 20% / 0) 10%, hwb(30deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20% / 0) 10%, hwb(30deg 30% 40%))"), "color(srgb 0.6 0.495 0.3 / 0.9)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, white, blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, white, blue)"), "color(srgb 0.5 0.5 1)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, white 10%, blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, white 10%, blue)"), "color(srgb 0.1 0.1 1)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(40deg 30% 40%), hwb(60deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(40deg 30% 40%), hwb(60deg 30% 40%))"), "color(srgb 0.6 0.55 0.3)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(60deg 30% 40%), hwb(40deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(60deg 30% 40%), hwb(40deg 30% 40%))"), "color(srgb 0.6 0.55 0.3)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(50deg 30% 40%), hwb(330deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(50deg 30% 40%), hwb(330deg 30% 40%))"), "color(srgb 0.6 0.35 0.3)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(330deg 30% 40%), hwb(50deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(330deg 30% 40%), hwb(50deg 30% 40%))"), "color(srgb 0.6 0.35 0.3)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(20deg 30% 40%), hwb(320deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(20deg 30% 40%), hwb(320deg 30% 40%))"), "color(srgb 0.6 0.3 0.35)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(320deg 30% 40%), hwb(20deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(320deg 30% 40%), hwb(20deg 30% 40%))"), "color(srgb 0.6 0.3 0.35)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb shorter hue, hwb(40deg 30% 40%), hwb(60deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb shorter hue, hwb(40deg 30% 40%), hwb(60deg 30% 40%))"), "color(srgb 0.6 0.55 0.3)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb shorter hue, hwb(60deg 30% 40%), hwb(40deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb shorter hue, hwb(60deg 30% 40%), hwb(40deg 30% 40%))"), "color(srgb 0.6 0.55 0.3)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb shorter hue, hwb(50deg 30% 40%), hwb(330deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb shorter hue, hwb(50deg 30% 40%), hwb(330deg 30% 40%))"), "color(srgb 0.6 0.35 0.3)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb shorter hue, hwb(330deg 30% 40%), hwb(50deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb shorter hue, hwb(330deg 30% 40%), hwb(50deg 30% 40%))"), "color(srgb 0.6 0.35 0.3)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb shorter hue, hwb(20deg 30% 40%), hwb(320deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb shorter hue, hwb(20deg 30% 40%), hwb(320deg 30% 40%))"), "color(srgb 0.6 0.3 0.35)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb shorter hue, hwb(320deg 30% 40%), hwb(20deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb shorter hue, hwb(320deg 30% 40%), hwb(20deg 30% 40%))"), "color(srgb 0.6 0.3 0.35)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb shorter hue, red, white)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb shorter hue, red, white)"), "color(srgb 1 0.5 0.5)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb shorter hue, red, black)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb shorter hue, red, black)"), "color(srgb 0.5 0 0)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb shorter hue, red, transparent)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb shorter hue, red, transparent)"), "color(srgb 1 0 0 / 0.5)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb longer hue, hwb(40deg 30% 40%), hwb(60deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb longer hue, hwb(40deg 30% 40%), hwb(60deg 30% 40%))"), "color(srgb 0.3 0.35 0.6)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb longer hue, hwb(60deg 30% 40%), hwb(40deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb longer hue, hwb(60deg 30% 40%), hwb(40deg 30% 40%))"), "color(srgb 0.3 0.35 0.6)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb longer hue, hwb(50deg 30% 40%), hwb(330deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb longer hue, hwb(50deg 30% 40%), hwb(330deg 30% 40%))"), "color(srgb 0.3 0.55 0.6)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb longer hue, hwb(330deg 30% 40%), hwb(50deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb longer hue, hwb(330deg 30% 40%), hwb(50deg 30% 40%))"), "color(srgb 0.3 0.55 0.6)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb longer hue, hwb(20deg 30% 40%), hwb(320deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb longer hue, hwb(20deg 30% 40%), hwb(320deg 30% 40%))"), "color(srgb 0.3 0.6 0.55)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb longer hue, hwb(320deg 30% 40%), hwb(20deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb longer hue, hwb(320deg 30% 40%), hwb(20deg 30% 40%))"), "color(srgb 0.3 0.6 0.55)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb longer hue, red, white)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb longer hue, red, white)"), "color(srgb 0.5 1 1)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb longer hue, red, black)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb longer hue, red, black)"), "color(srgb 0 0.5 0.5)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb longer hue, red, transparent)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb longer hue, red, transparent)"), "color(srgb 0 1 1 / 0.5)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb increasing hue, hwb(40deg 30% 40%), hwb(60deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb increasing hue, hwb(40deg 30% 40%), hwb(60deg 30% 40%))"), "color(srgb 0.6 0.55 0.3)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb increasing hue, hwb(60deg 30% 40%), hwb(40deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb increasing hue, hwb(60deg 30% 40%), hwb(40deg 30% 40%))"), "color(srgb 0.3 0.35 0.6)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb increasing hue, hwb(50deg 30% 40%), hwb(330deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb increasing hue, hwb(50deg 30% 40%), hwb(330deg 30% 40%))"), "color(srgb 0.3 0.55 0.6)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb increasing hue, hwb(330deg 30% 40%), hwb(50deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb increasing hue, hwb(330deg 30% 40%), hwb(50deg 30% 40%))"), "color(srgb 0.6 0.35 0.3)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb increasing hue, hwb(20deg 30% 40%), hwb(320deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb increasing hue, hwb(20deg 30% 40%), hwb(320deg 30% 40%))"), "color(srgb 0.3 0.6 0.55)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb increasing hue, hwb(320deg 30% 40%), hwb(20deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb increasing hue, hwb(320deg 30% 40%), hwb(20deg 30% 40%))"), "color(srgb 0.6 0.3 0.35)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb increasing hue, red, white)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb increasing hue, red, white)"), "color(srgb 1 0.5 0.5)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb increasing hue, red, black)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb increasing hue, red, black)"), "color(srgb 0.5 0 0)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb increasing hue, red, transparent)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb increasing hue, red, transparent)"), "color(srgb 1 0 0 / 0.5)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb decreasing hue, hwb(40deg 30% 40%), hwb(60deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb decreasing hue, hwb(40deg 30% 40%), hwb(60deg 30% 40%))"), "color(srgb 0.3 0.35 0.6)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb decreasing hue, hwb(60deg 30% 40%), hwb(40deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb decreasing hue, hwb(60deg 30% 40%), hwb(40deg 30% 40%))"), "color(srgb 0.6 0.55 0.3)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb decreasing hue, hwb(50deg 30% 40%), hwb(330deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb decreasing hue, hwb(50deg 30% 40%), hwb(330deg 30% 40%))"), "color(srgb 0.6 0.35 0.3)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb decreasing hue, hwb(330deg 30% 40%), hwb(50deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb decreasing hue, hwb(330deg 30% 40%), hwb(50deg 30% 40%))"), "color(srgb 0.3 0.55 0.6)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb decreasing hue, hwb(20deg 30% 40%), hwb(320deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb decreasing hue, hwb(20deg 30% 40%), hwb(320deg 30% 40%))"), "color(srgb 0.6 0.3 0.35)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb decreasing hue, hwb(320deg 30% 40%), hwb(20deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb decreasing hue, hwb(320deg 30% 40%), hwb(20deg 30% 40%))"), "color(srgb 0.3 0.6 0.55)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb decreasing hue, red, white)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb decreasing hue, red, white)"), "color(srgb 1 0.5 0.5)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb decreasing hue, red, black)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb decreasing hue, red, black)"), "color(srgb 0.5 0 0)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb decreasing hue, red, transparent)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb decreasing hue, red, transparent)"), "color(srgb 1 0 0 / 0.5)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, hwb(none none none), hwb(none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(none none none), hwb(none none none))"), "hwb(none none none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, hwb(none none none), hwb(30deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(none none none), hwb(30deg 30% 40%))"), "color(srgb 0.6 0.45 0.3)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, hwb(120deg 10% 20%), hwb(none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20%), hwb(none none none))"), "color(srgb 0.1 0.8 0.1)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, hwb(120deg 10% none), hwb(30deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% none), hwb(30deg 30% 40%))"), "color(srgb 0.5 0.6 0.2)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, hwb(120deg 10% 20%), hwb(30deg 30% none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20%), hwb(30deg 30% none))"), "color(srgb 0.65 0.8 0.2)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, hwb(none 10% 20%), hwb(30deg none 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(none 10% 20%), hwb(30deg none 40%))"), "color(srgb 0.7 0.4 0.1)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, hwb(120deg 10% 20% / none), hwb(30deg 30% 40%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20% / none), hwb(30deg 30% 40%))"), "color(srgb 0.575 0.7 0.2)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, hwb(120deg 10% 20% / none), hwb(30deg 30% 40% / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20% / none), hwb(30deg 30% 40% / 0.5))"), "color(srgb 0.575 0.7 0.2 / 0.5)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, hwb(120deg 10% 20% / none), hwb(30deg 30% 40% / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20% / none), hwb(30deg 30% 40% / none))"), "hwb(75 20% 30% / none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, hwb(30deg 30% 40% / 25%) 0%, hwb(90deg none none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(30deg 30% 40% / 25%) 0%, hwb(90deg none none / none))"), "color(srgb 0.45 0.6 0.3 / 0.25)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, hwb(30deg 30% 40% / 25%) 0%, hwb(none 50% none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(30deg 30% 40% / 25%) 0%, hwb(none 50% none / none))"), "color(srgb 0.6 0.55 0.5 / 0.25)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, hwb(30deg 30% 40% / 25%) 0%, hwb(none none 50% / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(30deg 30% 40% / 25%) 0%, hwb(none none 50% / none))"), "color(srgb 0.5 0.4 0.3 / 0.25)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, hwb(30deg 30% 40% / 25%) 0%, hwb(90deg 50% none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(30deg 30% 40% / 25%) 0%, hwb(90deg 50% none / none))"), "color(srgb 0.55 0.6 0.5 / 0.25)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, hwb(30deg 30% 40% / 25%) 0%, hwb(none none none / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(30deg 30% 40% / 25%) 0%, hwb(none none none / 0.5))"), "color(srgb 0.6 0.45 0.3 / 0.5)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, hwb(30deg 30% 40% / 25%) 0%, hwb(90deg none none / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(30deg 30% 40% / 25%) 0%, hwb(90deg none none / 0.5))"), "color(srgb 0.45 0.6 0.3 / 0.5)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(120deg 10% 20%) 0%, hwb(30deg 30% 40%) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20%) 0%, hwb(30deg 30% 40%) 0%)"), "color(srgb 0.575 0.7 0.2 / 0)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(120deg 10% 20% / .4) 0%, hwb(30deg 30% 40% / .8) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(120deg 10% 20% / .4) 0%, hwb(30deg 30% 40% / .8) 0%)"), "color(srgb 0.558333 0.666667 0.233333 / 0)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(10 20 30deg), lch(50 60 70deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 30deg), lch(50 60 70deg))"), "lch(30 40 50)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(10 20 30deg) 25%, lch(50 60 70deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 30deg) 25%, lch(50 60 70deg))"), "lch(40 50 60)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, 25% lch(10 20 30deg), lch(50 60 70deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, 25% lch(10 20 30deg), lch(50 60 70deg))"), "lch(40 50 60)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(10 20 30deg), 25% lch(50 60 70deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 30deg), 25% lch(50 60 70deg))"), "lch(20 30 40)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(10 20 30deg), lch(50 60 70deg) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 30deg), lch(50 60 70deg) 25%)"), "lch(20 30 40)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(10 20 30deg) 25%, lch(50 60 70deg) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 30deg) 25%, lch(50 60 70deg) 75%)"), "lch(40 50 60)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(10 20 30deg) 30%, lch(50 60 70deg) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 30deg) 30%, lch(50 60 70deg) 90%)"), "lch(40 50 60)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(10 20 30deg) 12.5%, lch(50 60 70deg) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 30deg) 12.5%, lch(50 60 70deg) 37.5%)"), "lch(40 50 60 / 0.5)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(10 20 30deg) 0%, lch(50 60 70deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 30deg) 0%, lch(50 60 70deg))"), "lch(50 60 70)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(10 20 30deg / .4), lch(50 60 70deg / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 30deg / .4), lch(50 60 70deg / .8))"), "lch(36.666667 46.666667 50 / 0.6)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(10 20 30deg / .4) 25%, lch(50 60 70deg / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 30deg / .4) 25%, lch(50 60 70deg / .8))"), "lch(44.285714 54.285714 60 / 0.7)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, 25% lch(10 20 30deg / .4), lch(50 60 70deg / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, 25% lch(10 20 30deg / .4), lch(50 60 70deg / .8))"), "lch(44.285714 54.285714 60 / 0.7)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(10 20 30deg / .4), 25% lch(50 60 70deg / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 30deg / .4), 25% lch(50 60 70deg / .8))"), "lch(26 36 40 / 0.5)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(10 20 30deg / .4), lch(50 60 70deg / .8) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 30deg / .4), lch(50 60 70deg / .8) 25%)"), "lch(26 36 40 / 0.5)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(10 20 30deg / .4) 25%, lch(50 60 70deg / .8) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 30deg / .4) 25%, lch(50 60 70deg / .8) 75%)"), "lch(44.285714 54.285714 60 / 0.7)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(10 20 30deg / .4) 30%, lch(50 60 70deg / .8) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 30deg / .4) 30%, lch(50 60 70deg / .8) 90%)"), "lch(44.285714 54.285714 60 / 0.7)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(10 20 30deg / .4) 12.5%, lch(50 60 70deg / .8) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 30deg / .4) 12.5%, lch(50 60 70deg / .8) 37.5%)"), "lch(44.285714 54.285714 60 / 0.35)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(10 20 30deg / .4) 0%, lch(50 60 70deg / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 30deg / .4) 0%, lch(50 60 70deg / .8))"), "lch(50 60 70 / 0.8)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, transparent, lch(0.3 0.4 30deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, transparent, lch(0.3 0.4 30deg))"), "lch(0.3 0.4 30 / 0.5)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, transparent 10%, lch(0.3 0.4 30deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, transparent 10%, lch(0.3 0.4 30deg))"), "lch(0.3 0.4 30 / 0.9)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(0.1 0.2 120deg / 0), lch(0.3 0.4 30deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(0.1 0.2 120deg / 0), lch(0.3 0.4 30deg))"), "lch(0.3 0.4 75 / 0.5)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(0.1 0.2 120deg / 0) 10%, lch(0.3 0.4 30deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(0.1 0.2 120deg / 0) 10%, lch(0.3 0.4 30deg))"), "lch(0.3 0.4 39 / 0.9)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, white, blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, white, blue)"), "lch(64.78 65.6 301.36)", 0.1);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, white 10%, blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, white 10%, blue)"), "lch(36.61 118.08 301.36)", 0.1);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(100 0 40deg), lch(100 0 60deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(100 0 40deg), lch(100 0 60deg))"), "lch(100 0 50)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(100 0 60deg), lch(100 0 40deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(100 0 60deg), lch(100 0 40deg))"), "lch(100 0 50)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(100 0 50deg), lch(100 0 330deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(100 0 50deg), lch(100 0 330deg))"), "lch(100 0 10)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(100 0 330deg), lch(100 0 50deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(100 0 330deg), lch(100 0 50deg))"), "lch(100 0 10)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(100 0 20deg), lch(100 0 320deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(100 0 20deg), lch(100 0 320deg))"), "lch(100 0 350)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(100 0 320deg), lch(100 0 20deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(100 0 320deg), lch(100 0 20deg))"), "lch(100 0 350)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch shorter hue, lch(100 0 40deg), lch(100 0 60deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch shorter hue, lch(100 0 40deg), lch(100 0 60deg))"), "lch(100 0 50)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch shorter hue, lch(100 0 60deg), lch(100 0 40deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch shorter hue, lch(100 0 60deg), lch(100 0 40deg))"), "lch(100 0 50)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch shorter hue, lch(100 0 50deg), lch(100 0 330deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch shorter hue, lch(100 0 50deg), lch(100 0 330deg))"), "lch(100 0 10)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch shorter hue, lch(100 0 330deg), lch(100 0 50deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch shorter hue, lch(100 0 330deg), lch(100 0 50deg))"), "lch(100 0 10)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch shorter hue, lch(100 0 20deg), lch(100 0 320deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch shorter hue, lch(100 0 20deg), lch(100 0 320deg))"), "lch(100 0 350)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch shorter hue, lch(100 0 320deg), lch(100 0 20deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch shorter hue, lch(100 0 320deg), lch(100 0 20deg))"), "lch(100 0 350)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch shorter hue, red, white)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch shorter hue, red, white)"), "lch(77.145 53.4186 40.858)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch shorter hue, red, black)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch shorter hue, red, black)"), "lch(27.145 53.4186 40.858)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch shorter hue, red, transparent)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch shorter hue, red, transparent)"), "lch(54.29 106.837 40.858 / 0.5)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch longer hue, lch(100 0 40deg), lch(100 0 60deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch longer hue, lch(100 0 40deg), lch(100 0 60deg))"), "lch(100 0 230)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch longer hue, lch(100 0 60deg), lch(100 0 40deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch longer hue, lch(100 0 60deg), lch(100 0 40deg))"), "lch(100 0 230)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch longer hue, lch(100 0 50deg), lch(100 0 330deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch longer hue, lch(100 0 50deg), lch(100 0 330deg))"), "lch(100 0 190)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch longer hue, lch(100 0 330deg), lch(100 0 50deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch longer hue, lch(100 0 330deg), lch(100 0 50deg))"), "lch(100 0 190)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch longer hue, lch(100 0 20deg), lch(100 0 320deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch longer hue, lch(100 0 20deg), lch(100 0 320deg))"), "lch(100 0 170)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch longer hue, lch(100 0 320deg), lch(100 0 20deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch longer hue, lch(100 0 320deg), lch(100 0 20deg))"), "lch(100 0 170)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch longer hue, red, white)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch longer hue, red, white)"), "lch(77.145 53.4186 220.858)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch longer hue, red, black)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch longer hue, red, black)"), "lch(27.145 53.4186 220.858)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch longer hue, red, transparent)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch longer hue, red, transparent)"), "lch(54.29 106.837 220.858 / 0.5)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch increasing hue, lch(100 0 40deg), lch(100 0 60deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch increasing hue, lch(100 0 40deg), lch(100 0 60deg))"), "lch(100 0 50)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch increasing hue, lch(100 0 60deg), lch(100 0 40deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch increasing hue, lch(100 0 60deg), lch(100 0 40deg))"), "lch(100 0 230)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch increasing hue, lch(100 0 50deg), lch(100 0 330deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch increasing hue, lch(100 0 50deg), lch(100 0 330deg))"), "lch(100 0 190)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch increasing hue, lch(100 0 330deg), lch(100 0 50deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch increasing hue, lch(100 0 330deg), lch(100 0 50deg))"), "lch(100 0 10)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch increasing hue, lch(100 0 20deg), lch(100 0 320deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch increasing hue, lch(100 0 20deg), lch(100 0 320deg))"), "lch(100 0 170)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch increasing hue, lch(100 0 320deg), lch(100 0 20deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch increasing hue, lch(100 0 320deg), lch(100 0 20deg))"), "lch(100 0 350)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch increasing hue, red, white)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch increasing hue, red, white)"), "lch(77.145 53.4186 40.858)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch increasing hue, red, black)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch increasing hue, red, black)"), "lch(27.145 53.4186 40.858)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch increasing hue, red, transparent)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch increasing hue, red, transparent)"), "lch(54.29 106.837 40.858 / 0.5)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch decreasing hue, lch(100 0 40deg), lch(100 0 60deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch decreasing hue, lch(100 0 40deg), lch(100 0 60deg))"), "lch(100 0 230)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch decreasing hue, lch(100 0 60deg), lch(100 0 40deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch decreasing hue, lch(100 0 60deg), lch(100 0 40deg))"), "lch(100 0 50)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch decreasing hue, lch(100 0 50deg), lch(100 0 330deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch decreasing hue, lch(100 0 50deg), lch(100 0 330deg))"), "lch(100 0 10)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch decreasing hue, lch(100 0 330deg), lch(100 0 50deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch decreasing hue, lch(100 0 330deg), lch(100 0 50deg))"), "lch(100 0 190)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch decreasing hue, lch(100 0 20deg), lch(100 0 320deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch decreasing hue, lch(100 0 20deg), lch(100 0 320deg))"), "lch(100 0 350)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch decreasing hue, lch(100 0 320deg), lch(100 0 20deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch decreasing hue, lch(100 0 320deg), lch(100 0 20deg))"), "lch(100 0 170)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch decreasing hue, red, white)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch decreasing hue, red, white)"), "lch(77.145 53.4186 40.858)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch decreasing hue, red, black)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch decreasing hue, red, black)"), "lch(27.145 53.4186 40.858)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch decreasing hue, red, transparent)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch decreasing hue, red, transparent)"), "lch(54.29 106.837 40.858 / 0.5)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, lch(none none none), lch(none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(none none none), lch(none none none))"), "lch(none none none)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, lch(none none none), lch(50 60 70deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(none none none), lch(50 60 70deg))"), "lch(50 60 70)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, lch(10 20 30deg), lch(none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 30deg), lch(none none none))"), "lch(10 20 30)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, lch(10 20 none), lch(50 60 70deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 none), lch(50 60 70deg))"), "lch(30 40 70)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, lch(10 20 30deg), lch(50 60 none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 30deg), lch(50 60 none))"), "lch(30 40 30)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, lch(none 20 30deg), lch(50 none 70deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(none 20 30deg), lch(50 none 70deg))"), "lch(50 20 50)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, lch(10 20 30deg / none), lch(50 60 70deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 30deg / none), lch(50 60 70deg))"), "lch(30 40 50)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, lch(10 20 30deg / none), lch(50 60 70deg / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 30deg / none), lch(50 60 70deg / 0.5))"), "lch(30 40 50 / 0.5)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, lch(10 20 30deg / none), lch(50 60 70deg / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10 20 30deg / none), lch(50 60 70deg / none))"), "lch(30 40 50 / none)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, lch(0.1 0.2 30deg / 25%) 0%, lch(0.5 none none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(0.1 0.2 30deg / 25%) 0%, lch(0.5 none none / none))"), "lch(0.5 0.2 30 / 0.25)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, lch(0.1 0.2 30deg / 25%) 0%, lch(none 0.5 none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(0.1 0.2 30deg / 25%) 0%, lch(none 0.5 none / none))"), "lch(0.1 0.5 30 / 0.25)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, lch(0.1 0.2 30deg / 25%) 0%, lch(none none 90deg / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(0.1 0.2 30deg / 25%) 0%, lch(none none 90deg / none))"), "lch(0.1 0.2 90 / 0.25)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, lch(0.1 0.2 30deg / 25%) 0%, lch(0.5 0.5 none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(0.1 0.2 30deg / 25%) 0%, lch(0.5 0.5 none / none))"), "lch(0.5 0.5 30 / 0.25)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, lch(0.1 0.2 30deg / 25%) 0%, lch(none none none / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(0.1 0.2 30deg / 25%) 0%, lch(none none none / 0.5))"), "lch(0.1 0.2 30 / 0.5)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, lch(0.1 0.2 30deg / 25%) 0%, lch(0.5 none none / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(0.1 0.2 30deg / 25%) 0%, lch(0.5 none none / 0.5))"), "lch(0.5 0.2 30 / 0.5)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, lab(50 0 0), black)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lab(50 0 0), black)"), "lch(25 0 none)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(10% 20 30deg) 0%, lch(50% 60 70deg) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10% 20 30deg) 0%, lch(50% 60 70deg) 0%)"), "lch(30 40 50 / 0)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(10% 20 30deg / .4) 0%, lch(50% 60 70deg / .8) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(10% 20 30deg / .4) 0%, lch(50% 60 70deg / .8) 0%)"), "lch(36.666667 46.666667 50 / 0)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, lch(none 20 30deg) 0%, lch(none 60 70deg) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(none 20 30deg) 0%, lch(none 60 70deg) 0%)"), "lch(none 40 50 / 0)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0.1 0.2 30deg), oklch(0.5 0.6 70deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg), oklch(0.5 0.6 70deg))"), "oklch(0.3 0.4 50)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0.1 0.2 30deg) 25%, oklch(0.5 0.6 70deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg) 25%, oklch(0.5 0.6 70deg))"), "oklch(0.4 0.5 60)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, 25% oklch(0.1 0.2 30deg), oklch(0.5 0.6 70deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, 25% oklch(0.1 0.2 30deg), oklch(0.5 0.6 70deg))"), "oklch(0.4 0.5 60)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0.1 0.2 30deg), 25% oklch(0.5 0.6 70deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg), 25% oklch(0.5 0.6 70deg))"), "oklch(0.2 0.3 40)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0.1 0.2 30deg), oklch(0.5 0.6 70deg) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg), oklch(0.5 0.6 70deg) 25%)"), "oklch(0.2 0.3 40)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0.1 0.2 30deg) 25%, oklch(0.5 0.6 70deg) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg) 25%, oklch(0.5 0.6 70deg) 75%)"), "oklch(0.4 0.5 60)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0.1 0.2 30deg) 30%, oklch(0.5 0.6 70deg) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg) 30%, oklch(0.5 0.6 70deg) 90%)"), "oklch(0.4 0.5 60)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0.1 0.2 30deg) 12.5%, oklch(0.5 0.6 70deg) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg) 12.5%, oklch(0.5 0.6 70deg) 37.5%)"), "oklch(0.4 0.5 60 / 0.5)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0.1 0.2 30deg) 0%, oklch(0.5 0.6 70deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg) 0%, oklch(0.5 0.6 70deg))"), "oklch(0.5 0.6 70)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0.1 0.2 30deg / .4), oklch(0.5 0.6 70deg / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg / .4), oklch(0.5 0.6 70deg / .8))"), "oklch(0.36666667 0.46666667 50 / 0.6)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0.1 0.2 30deg / .4) 25%, oklch(0.5 0.6 70deg / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg / .4) 25%, oklch(0.5 0.6 70deg / .8))"), "oklch(0.44285714 0.54285714 60 / 0.7)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, 25% oklch(0.1 0.2 30deg / .4), oklch(0.5 0.6 70deg / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, 25% oklch(0.1 0.2 30deg / .4), oklch(0.5 0.6 70deg / .8))"), "oklch(0.44285714 0.54285714 60 / 0.7)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0.1 0.2 30deg / .4), 25% oklch(0.5 0.6 70deg / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg / .4), 25% oklch(0.5 0.6 70deg / .8))"), "oklch(0.26 0.36 40 / 0.5)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0.1 0.2 30deg / .4), oklch(0.5 0.6 70deg / .8) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg / .4), oklch(0.5 0.6 70deg / .8) 25%)"), "oklch(0.26 0.36 40 / 0.5)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0.1 0.2 30deg / .4) 25%, oklch(0.5 0.6 70deg / .8) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg / .4) 25%, oklch(0.5 0.6 70deg / .8) 75%)"), "oklch(0.44285714 0.54285714 60 / 0.7)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0.1 0.2 30deg / .4) 30%, oklch(0.5 0.6 70deg / .8) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg / .4) 30%, oklch(0.5 0.6 70deg / .8) 90%)"), "oklch(0.44285714 0.54285714 60 / 0.7)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0.1 0.2 30deg / .4) 12.5%, oklch(0.5 0.6 70deg / .8) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg / .4) 12.5%, oklch(0.5 0.6 70deg / .8) 37.5%)"), "oklch(0.44285714 0.54285714 60 / 0.35)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0.1 0.2 30deg / .4) 0%, oklch(0.5 0.6 70deg / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg / .4) 0%, oklch(0.5 0.6 70deg / .8))"), "oklch(0.5 0.6 70 / 0.8)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, transparent, oklch(0.3 40 30deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, transparent, oklch(0.3 40 30deg))"), "oklch(0.3 40 30 / 0.5)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, transparent 10%, oklch(0.3 40 30deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, transparent 10%, oklch(0.3 40 30deg))"), "oklch(0.3 40 30 / 0.9)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0.1 20 120deg / 0), oklch(0.3 40 30deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 20 120deg / 0), oklch(0.3 40 30deg))"), "oklch(0.3 40 75 / 0.5)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0.1 20 120deg / 0) 10%, oklch(0.3 40 30deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 20 120deg / 0) 10%, oklch(0.3 40 30deg))"), "oklch(0.3 40 39 / 0.9)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, white, blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, white, blue)"), "oklch(0.726 0.157 264.052)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, white 10%, blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, white 10%, blue)"), "oklch(0.507 0.282 264.052)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(1 0 40deg), oklch(1 0 60deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(1 0 40deg), oklch(1 0 60deg))"), "oklch(1 0 50)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(1 0 60deg), oklch(1 0 40deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(1 0 60deg), oklch(1 0 40deg))"), "oklch(1 0 50)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(1 0 50deg), oklch(1 0 330deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(1 0 50deg), oklch(1 0 330deg))"), "oklch(1 0 10)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(1 0 330deg), oklch(1 0 50deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(1 0 330deg), oklch(1 0 50deg))"), "oklch(1 0 10)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(1 0 20deg), oklch(1 0 320deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(1 0 20deg), oklch(1 0 320deg))"), "oklch(1 0 350)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(1 0 320deg), oklch(1 0 20deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(1 0 320deg), oklch(1 0 20deg))"), "oklch(1 0 350)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch shorter hue, oklch(1 0 40deg), oklch(1 0 60deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch shorter hue, oklch(1 0 40deg), oklch(1 0 60deg))"), "oklch(1 0 50)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch shorter hue, oklch(1 0 60deg), oklch(1 0 40deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch shorter hue, oklch(1 0 60deg), oklch(1 0 40deg))"), "oklch(1 0 50)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch shorter hue, oklch(1 0 50deg), oklch(1 0 330deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch shorter hue, oklch(1 0 50deg), oklch(1 0 330deg))"), "oklch(1 0 10)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch shorter hue, oklch(1 0 330deg), oklch(1 0 50deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch shorter hue, oklch(1 0 330deg), oklch(1 0 50deg))"), "oklch(1 0 10)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch shorter hue, oklch(1 0 20deg), oklch(1 0 320deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch shorter hue, oklch(1 0 20deg), oklch(1 0 320deg))"), "oklch(1 0 350)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch shorter hue, oklch(1 0 320deg), oklch(1 0 20deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch shorter hue, oklch(1 0 320deg), oklch(1 0 20deg))"), "oklch(1 0 350)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch shorter hue, red, white)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch shorter hue, red, white)"), "oklch(0.81398 0.128842 29.2339)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch shorter hue, red, black)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch shorter hue, red, black)"), "oklch(0.313978 0.128842 29.2339)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch shorter hue, red, transparent)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch shorter hue, red, transparent)"), "oklch(0.627955 0.257683 29.2339 / 0.5)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch longer hue, oklch(1 0 40deg), oklch(1 0 60deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch longer hue, oklch(1 0 40deg), oklch(1 0 60deg))"), "oklch(1 0 230)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch longer hue, oklch(1 0 60deg), oklch(1 0 40deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch longer hue, oklch(1 0 60deg), oklch(1 0 40deg))"), "oklch(1 0 230)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch longer hue, oklch(1 0 50deg), oklch(1 0 330deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch longer hue, oklch(1 0 50deg), oklch(1 0 330deg))"), "oklch(1 0 190)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch longer hue, oklch(1 0 330deg), oklch(1 0 50deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch longer hue, oklch(1 0 330deg), oklch(1 0 50deg))"), "oklch(1 0 190)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch longer hue, oklch(1 0 20deg), oklch(1 0 320deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch longer hue, oklch(1 0 20deg), oklch(1 0 320deg))"), "oklch(1 0 170)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch longer hue, oklch(1 0 320deg), oklch(1 0 20deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch longer hue, oklch(1 0 320deg), oklch(1 0 20deg))"), "oklch(1 0 170)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch longer hue, red, white)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch longer hue, red, white)"), "oklch(0.81398 0.128842 209.234)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch longer hue, red, black)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch longer hue, red, black)"), "oklch(0.313978 0.128842 209.2339)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch longer hue, red, transparent)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch longer hue, red, transparent)"), "oklch(0.627955 0.257683 209.2339 / 0.5)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch increasing hue, oklch(1 0 40deg), oklch(1 0 60deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch increasing hue, oklch(1 0 40deg), oklch(1 0 60deg))"), "oklch(1 0 50)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch increasing hue, oklch(1 0 60deg), oklch(1 0 40deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch increasing hue, oklch(1 0 60deg), oklch(1 0 40deg))"), "oklch(1 0 230)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch increasing hue, oklch(1 0 50deg), oklch(1 0 330deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch increasing hue, oklch(1 0 50deg), oklch(1 0 330deg))"), "oklch(1 0 190)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch increasing hue, oklch(1 0 330deg), oklch(1 0 50deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch increasing hue, oklch(1 0 330deg), oklch(1 0 50deg))"), "oklch(1 0 10)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch increasing hue, oklch(1 0 20deg), oklch(1 0 320deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch increasing hue, oklch(1 0 20deg), oklch(1 0 320deg))"), "oklch(1 0 170)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch increasing hue, oklch(1 0 320deg), oklch(1 0 20deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch increasing hue, oklch(1 0 320deg), oklch(1 0 20deg))"), "oklch(1 0 350)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch increasing hue, red, white)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch increasing hue, red, white)"), "oklch(0.81398 0.128842 29.2339)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch increasing hue, red, black)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch increasing hue, red, black)"), "oklch(0.313978 0.128842 29.2339)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch increasing hue, red, transparent)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch increasing hue, red, transparent)"), "oklch(0.627955 0.257683 29.2339 / 0.5)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch decreasing hue, oklch(1 0 40deg), oklch(1 0 60deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch decreasing hue, oklch(1 0 40deg), oklch(1 0 60deg))"), "oklch(1 0 230)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch decreasing hue, oklch(1 0 60deg), oklch(1 0 40deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch decreasing hue, oklch(1 0 60deg), oklch(1 0 40deg))"), "oklch(1 0 50)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch decreasing hue, oklch(1 0 50deg), oklch(1 0 330deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch decreasing hue, oklch(1 0 50deg), oklch(1 0 330deg))"), "oklch(1 0 10)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch decreasing hue, oklch(1 0 330deg), oklch(1 0 50deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch decreasing hue, oklch(1 0 330deg), oklch(1 0 50deg))"), "oklch(1 0 190)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch decreasing hue, oklch(1 0 20deg), oklch(1 0 320deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch decreasing hue, oklch(1 0 20deg), oklch(1 0 320deg))"), "oklch(1 0 350)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch decreasing hue, oklch(1 0 320deg), oklch(1 0 20deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch decreasing hue, oklch(1 0 320deg), oklch(1 0 20deg))"), "oklch(1 0 170)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch decreasing hue, red, white)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch decreasing hue, red, white)"), "oklch(0.81398 0.128842 29.2339)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch decreasing hue, red, black)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch decreasing hue, red, black)"), "oklch(0.313978 0.128842 29.2339)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch decreasing hue, red, transparent)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch decreasing hue, red, transparent)"), "oklch(0.627955 0.257683 29.2339 / 0.5)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, oklch(none none none), oklch(none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(none none none), oklch(none none none))"), "oklch(none none none)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, oklch(none none none), oklch(0.5 0.6 70deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(none none none), oklch(0.5 0.6 70deg))"), "oklch(0.5 0.6 70)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0.1 0.2 30deg), oklch(none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg), oklch(none none none))"), "oklch(0.1 0.2 30)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0.1 0.2 none), oklch(0.5 0.6 70deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 none), oklch(0.5 0.6 70deg))"), "oklch(0.3 0.4 70)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0.1 0.2 30deg), oklch(0.5 0.6 none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg), oklch(0.5 0.6 none))"), "oklch(0.3 0.4 30)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, oklch(none 0.2 30deg), oklch(0.5 none 70deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(none 0.2 30deg), oklch(0.5 none 70deg))"), "oklch(0.5 0.2 50)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0.1 0.2 30deg / none), oklch(0.5 0.6 70deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg / none), oklch(0.5 0.6 70deg))"), "oklch(0.3 0.4 50)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0.1 0.2 30deg / none), oklch(0.5 0.6 70deg / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg / none), oklch(0.5 0.6 70deg / 0.5))"), "oklch(0.3 0.4 50 / 0.5)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0.1 0.2 30deg / none), oklch(0.5 0.6 70deg / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg / none), oklch(0.5 0.6 70deg / none))"), "oklch(0.3 0.4 50 / none)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0.1 0.2 30deg / 25%) 0%, oklch(0.5 none none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg / 25%) 0%, oklch(0.5 none none / none))"), "oklch(0.5 0.2 30 / 0.25)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0.1 0.2 30deg / 25%) 0%, oklch(none 0.5 none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg / 25%) 0%, oklch(none 0.5 none / none))"), "oklch(0.1 0.5 30 / 0.25)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0.1 0.2 30deg / 25%) 0%, oklch(none none 90deg / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg / 25%) 0%, oklch(none none 90deg / none))"), "oklch(0.1 0.2 90 / 0.25)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0.1 0.2 30deg / 25%) 0%, oklch(0.5 0.5 none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg / 25%) 0%, oklch(0.5 0.5 none / none))"), "oklch(0.5 0.5 30 / 0.25)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0.1 0.2 30deg / 25%) 0%, oklch(none none none / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg / 25%) 0%, oklch(none none none / 0.5))"), "oklch(0.1 0.2 30 / 0.5)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0.1 0.2 30deg / 25%) 0%, oklch(0.5 none none / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.1 0.2 30deg / 25%) 0%, oklch(0.5 none none / 0.5))"), "oklch(0.5 0.2 30 / 0.5)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, oklab(0.5 0 0), black)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklab(0.5 0 0), black)"), "oklch(0.25 0 none)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(10% 20 30deg) 0%, oklch(50% 60 70deg) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(10% 20 30deg) 0%, oklch(50% 60 70deg) 0%)"), "oklch(0.3 40 50 / 0)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(10% 20 30deg / .4) 0%, oklch(50% 60 70deg / .8) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(10% 20 30deg / .4) 0%, oklch(50% 60 70deg / .8) 0%)"), "oklch(0.366667 46.666667 50 / 0)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, oklch(none 20 30deg) 0%, oklch(none 60 70deg) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(none 20 30deg) 0%, oklch(none 60 70deg) 0%)"), "oklch(none 40 50 / 0)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, teal 0%, olive 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, teal 0%, olive 0%)"), "oklch(0.561894 0.109643 152.2691 / 0)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, teal calc(-10%), olive 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, teal calc(-10%), olive 0%)"), "oklch(0.561894 0.109643 152.2691 / 0)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in lab, lab(10 20 30), lab(50 60 70))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30), lab(50 60 70))"), "lab(30 40 50)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in lab, lab(10 20 30) 25%, lab(50 60 70))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30) 25%, lab(50 60 70))"), "lab(40 50 60)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in lab, 25% lab(10 20 30), lab(50 60 70))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, 25% lab(10 20 30), lab(50 60 70))"), "lab(40 50 60)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in lab, lab(10 20 30), 25% lab(50 60 70))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30), 25% lab(50 60 70))"), "lab(20 30 40)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in lab, lab(10 20 30), lab(50 60 70) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30), lab(50 60 70) 25%)"), "lab(20 30 40)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in lab, lab(10 20 30) 25%, lab(50 60 70) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30) 25%, lab(50 60 70) 75%)"), "lab(40 50 60)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in lab, lab(10 20 30) 30%, lab(50 60 70) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30) 30%, lab(50 60 70) 90%)"), "lab(40 50 60)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in lab, lab(10 20 30) 12.5%, lab(50 60 70) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30) 12.5%, lab(50 60 70) 37.5%)"), "lab(40 50 60 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in lab, lab(10 20 30) 0%, lab(50 60 70))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30) 0%, lab(50 60 70))"), "lab(50 60 70)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in lab, lab(10 20 30 / .4), lab(50 60 70 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30 / .4), lab(50 60 70 / .8))"), "lab(36.666667 46.666667 56.666667 / 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in lab, lab(10 20 30 / .4) 25%, lab(50 60 70 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30 / .4) 25%, lab(50 60 70 / .8))"), "lab(44.285714 54.285714 64.28571 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in lab, 25% lab(10 20 30 / .4), lab(50 60 70 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, 25% lab(10 20 30 / .4), lab(50 60 70 / .8))"), "lab(44.285714 54.285714 64.28571 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in lab, lab(10 20 30 / .4), 25% lab(50 60 70 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30 / .4), 25% lab(50 60 70 / .8))"), "lab(26 36 46 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in lab, lab(10 20 30 / .4), lab(50 60 70 / .8) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30 / .4), lab(50 60 70 / .8) 25%)"), "lab(26 36 46 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in lab, lab(10 20 30 / .4) 25%, lab(50 60 70 / .8) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30 / .4) 25%, lab(50 60 70 / .8) 75%)"), "lab(44.285714 54.285714 64.28571 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in lab, lab(10 20 30 / .4) 30%, lab(50 60 70 / .8) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30 / .4) 30%, lab(50 60 70 / .8) 90%)"), "lab(44.285714 54.285714 64.28571 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in lab, lab(10 20 30 / .4) 12.5%, lab(50 60 70 / .8) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30 / .4) 12.5%, lab(50 60 70 / .8) 37.5%)"), "lab(44.285714 54.285714 64.28571 / 0.35)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in lab, lab(10 20 30 / .4) 0%, lab(50 60 70 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30 / .4) 0%, lab(50 60 70 / .8))"), "lab(50 60 70 / 0.8)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in lab, transparent, lab(30 40 50))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, transparent, lab(30 40 50))"), "lab(30 40 50 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in lab, transparent 10%, lab(30 40 50))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, transparent 10%, lab(30 40 50))"), "lab(30 40 50 / 0.9)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in lab, lab(10 20 30 / 0), lab(30 40 50))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30 / 0), lab(30 40 50))"), "lab(30 40 50 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in lab, lab(10 20 30 / 0) 10%, lab(30 40 50))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30 / 0) 10%, lab(30 40 50))"), "lab(30 40 50 / 0.9)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in lab, white, blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, white, blue)"), "lab(64.78 34.14 -56.01)", 0.1);
  });
  it("[fuzzy_test_computed_color] color-mix(in lab, white 10%, blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, white 10%, blue)"), "lab(36.61 61.46 -100.83)", 0.1);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lab, lab(none none none), lab(none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(none none none), lab(none none none))"), "lab(none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lab, lab(none none none), lab(50 60 70))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(none none none), lab(50 60 70))"), "lab(50 60 70)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lab, lab(10 20 30), lab(none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30), lab(none none none))"), "lab(10 20 30)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lab, lab(10 20 none), lab(50 60 70))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 none), lab(50 60 70))"), "lab(30 40 70)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lab, lab(10 20 30), lab(50 60 none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30), lab(50 60 none))"), "lab(30 40 30)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lab, lab(none 20 30), lab(50 none 70))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(none 20 30), lab(50 none 70))"), "lab(50 20 50)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lab, lab(10 20 30 / none), lab(50 60 70))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30 / none), lab(50 60 70))"), "lab(30 40 50)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lab, lab(10 20 30 / none), lab(50 60 70 / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30 / none), lab(50 60 70 / 0.5))"), "lab(30 40 50 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lab, lab(10 20 30 / none), lab(50 60 70 / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30 / none), lab(50 60 70 / none))"), "lab(30 40 50 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lab, lab(10 20 30 / 25%) 0%, lab(50 none none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30 / 25%) 0%, lab(50 none none / none))"), "lab(50 20 30 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lab, lab(10 20 30 / 25%) 0%, lab(none 50 none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30 / 25%) 0%, lab(none 50 none / none))"), "lab(10 50 30 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lab, lab(10 20 30 / 25%) 0%, lab(none none 90 / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30 / 25%) 0%, lab(none none 90 / none))"), "lab(10 20 90 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lab, lab(10 20 30 / 25%) 0%, lab(50 50 none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30 / 25%) 0%, lab(50 50 none / none))"), "lab(50 50 30 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lab, lab(10 20 30 / 25%) 0%, lab(none none none / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30 / 25%) 0%, lab(none none none / 0.5))"), "lab(10 20 30 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lab, lab(10 20 30 / 25%) 0%, lab(50 none none / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10 20 30 / 25%) 0%, lab(50 none none / 0.5))"), "lab(50 20 30 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in lab, lab(10% 20 30) 0%, lab(50% 60 70) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10% 20 30) 0%, lab(50% 60 70) 0%)"), "lab(30 40 50 / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in lab, lab(10% 20 30 / .4) 0%, lab(50% 60 70 / .8) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(10% 20 30 / .4) 0%, lab(50% 60 70 / .8) 0%)"), "lab(36.666667 46.666667 56.666667 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lab, lab(none 20 30) 0%, lab(none 60 70) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lab, lab(none 20 30) 0%, lab(none 60 70) 0%)"), "lab(none 40 50 / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(oklab(0.1 0.2 0.3), oklab(0.5 0.6 0.7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(oklab(0.1 0.2 0.3), oklab(0.5 0.6 0.7))"), "oklab(0.3 0.4 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(oklab(0.1 0.2 0.3) 25%, oklab(0.5 0.6 0.7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(oklab(0.1 0.2 0.3) 25%, oklab(0.5 0.6 0.7))"), "oklab(0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(25% oklab(0.1 0.2 0.3), oklab(0.5 0.6 0.7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(25% oklab(0.1 0.2 0.3), oklab(0.5 0.6 0.7))"), "oklab(0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(oklab(0.1 0.2 0.3), 25% oklab(0.5 0.6 0.7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(oklab(0.1 0.2 0.3), 25% oklab(0.5 0.6 0.7))"), "oklab(0.2 0.3 0.4)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(oklab(0.1 0.2 0.3), oklab(0.5 0.6 0.7) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(oklab(0.1 0.2 0.3), oklab(0.5 0.6 0.7) 25%)"), "oklab(0.2 0.3 0.4)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(oklab(0.1 0.2 0.3) 25%, oklab(0.5 0.6 0.7) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(oklab(0.1 0.2 0.3) 25%, oklab(0.5 0.6 0.7) 75%)"), "oklab(0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(oklab(0.1 0.2 0.3) 30%, oklab(0.5 0.6 0.7) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(oklab(0.1 0.2 0.3) 30%, oklab(0.5 0.6 0.7) 90%)"), "oklab(0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(oklab(0.1 0.2 0.3) 12.5%, oklab(0.5 0.6 0.7) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(oklab(0.1 0.2 0.3) 12.5%, oklab(0.5 0.6 0.7) 37.5%)"), "oklab(0.4 0.5 0.6 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(oklab(0.1 0.2 0.3) 0%, oklab(0.5 0.6 0.7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(oklab(0.1 0.2 0.3) 0%, oklab(0.5 0.6 0.7))"), "oklab(0.5 0.6 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(oklab(0.1 0.2 0.3 / .4), oklab(0.5 0.6 0.7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(oklab(0.1 0.2 0.3 / .4), oklab(0.5 0.6 0.7 / .8))"), "oklab(0.36666664 0.46666664 0.56666664 / 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(oklab(0.1 0.2 0.3 / .4) 25%, oklab(0.5 0.6 0.7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(oklab(0.1 0.2 0.3 / .4) 25%, oklab(0.5 0.6 0.7 / .8))"), "oklab(0.44285713 0.54285717 0.6428571 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(25% oklab(0.1 0.2 0.3 / .4), oklab(0.5 0.6 0.7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(25% oklab(0.1 0.2 0.3 / .4), oklab(0.5 0.6 0.7 / .8))"), "oklab(0.44285713 0.54285717 0.6428571 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(oklab(0.1 0.2 0.3 / .4), 25% oklab(0.5 0.6 0.7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(oklab(0.1 0.2 0.3 / .4), 25% oklab(0.5 0.6 0.7 / .8))"), "oklab(0.26 0.36 0.46 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(oklab(0.1 0.2 0.3 / .4), oklab(0.5 0.6 0.7 / .8) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(oklab(0.1 0.2 0.3 / .4), oklab(0.5 0.6 0.7 / .8) 25%)"), "oklab(0.26 0.36 0.46 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(oklab(0.1 0.2 0.3 / .4) 25%, oklab(0.5 0.6 0.7 / .8) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(oklab(0.1 0.2 0.3 / .4) 25%, oklab(0.5 0.6 0.7 / .8) 75%)"), "oklab(0.44285713 0.54285717 0.6428571 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(oklab(0.1 0.2 0.3 / .4) 30%, oklab(0.5 0.6 0.7 / .8) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(oklab(0.1 0.2 0.3 / .4) 30%, oklab(0.5 0.6 0.7 / .8) 90%)"), "oklab(0.44285713 0.54285717 0.6428571 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(oklab(0.1 0.2 0.3 / .4) 12.5%, oklab(0.5 0.6 0.7 / .8) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(oklab(0.1 0.2 0.3 / .4) 12.5%, oklab(0.5 0.6 0.7 / .8) 37.5%)"), "oklab(0.44285713 0.54285717 0.6428571 / 0.35)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(oklab(0.1 0.2 0.3 / .4) 0%, oklab(0.5 0.6 0.7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(oklab(0.1 0.2 0.3 / .4) 0%, oklab(0.5 0.6 0.7 / .8))"), "oklab(0.5 0.6 0.7 / 0.8)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(transparent, oklab(0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(transparent, oklab(0.3 0.4 0.5))"), "oklab(0.3 0.4 0.5 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(transparent 10%, oklab(0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(transparent 10%, oklab(0.3 0.4 0.5))"), "oklab(0.3 0.4 0.5 / 0.9)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(oklab(0.1 0.2 0.3 / 0), oklab(0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(oklab(0.1 0.2 0.3 / 0), oklab(0.3 0.4 0.5))"), "oklab(0.3 0.4 0.5 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(oklab(0.1 0.2 0.3 / 0) 10%, oklab(0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(oklab(0.1 0.2 0.3 / 0) 10%, oklab(0.3 0.4 0.5))"), "oklab(0.3 0.4 0.5 / 0.9)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(white, blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(white, blue)"), "oklab(0.726 -0.016 -0.156)", 0.0004);
  });
  it("[fuzzy_test_computed_color] color-mix(white 10%, blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(white 10%, blue)"), "oklab(0.507 -0.029 -0.28)", 0.0004);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(oklab(none none none), oklab(none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(oklab(none none none), oklab(none none none))"), "oklab(none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(oklab(none none none), oklab(0.5 0.6 0.7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(oklab(none none none), oklab(0.5 0.6 0.7))"), "oklab(0.5 0.6 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(oklab(0.1 0.2 0.3), oklab(none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(oklab(0.1 0.2 0.3), oklab(none none none))"), "oklab(0.1 0.2 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(oklab(0.1 0.2 none), oklab(0.5 0.6 0.7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(oklab(0.1 0.2 none), oklab(0.5 0.6 0.7))"), "oklab(0.3 0.4 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(oklab(0.1 0.2 0.3), oklab(0.5 0.6 none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(oklab(0.1 0.2 0.3), oklab(0.5 0.6 none))"), "oklab(0.3 0.4 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(oklab(none 0.2 0.3), oklab(0.5 none 0.7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(oklab(none 0.2 0.3), oklab(0.5 none 0.7))"), "oklab(0.5 0.2 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(oklab(0.1 0.2 0.3 / none), oklab(0.5 0.6 0.7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(oklab(0.1 0.2 0.3 / none), oklab(0.5 0.6 0.7))"), "oklab(0.3 0.4 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(oklab(0.1 0.2 0.3 / none), oklab(0.5 0.6 0.7 / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(oklab(0.1 0.2 0.3 / none), oklab(0.5 0.6 0.7 / 0.5))"), "oklab(0.3 0.4 0.5 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(oklab(0.1 0.2 0.3 / none), oklab(0.5 0.6 0.7 / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(oklab(0.1 0.2 0.3 / none), oklab(0.5 0.6 0.7 / none))"), "oklab(0.3 0.4 0.5 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(oklab(0.1 0.2 0.3 / 25%) 0%, oklab(0.5 none none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(oklab(0.1 0.2 0.3 / 25%) 0%, oklab(0.5 none none / none))"), "oklab(0.5 0.2 0.3 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(oklab(0.1 0.2 0.3 / 25%) 0%, oklab(none 0.5 none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(oklab(0.1 0.2 0.3 / 25%) 0%, oklab(none 0.5 none / none))"), "oklab(0.1 0.5 0.3 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(oklab(0.1 0.2 0.3 / 25%) 0%, oklab(none none 0.5 / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(oklab(0.1 0.2 0.3 / 25%) 0%, oklab(none none 0.5 / none))"), "oklab(0.1 0.2 0.5 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(oklab(0.1 0.2 0.3 / 25%) 0%, oklab(0.5 0.5 none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(oklab(0.1 0.2 0.3 / 25%) 0%, oklab(0.5 0.5 none / none))"), "oklab(0.5 0.5 0.3 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(oklab(0.1 0.2 0.3 / 25%) 0%, oklab(none none none / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(oklab(0.1 0.2 0.3 / 25%) 0%, oklab(none none none / 0.5))"), "oklab(0.1 0.2 0.3 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(oklab(0.1 0.2 0.3 / 25%) 0%, oklab(0.5 none none / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(oklab(0.1 0.2 0.3 / 25%) 0%, oklab(0.5 none none / 0.5))"), "oklab(0.5 0.2 0.3 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(oklab(10% 20 30) 0%, oklab(50% 60 70) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(oklab(10% 20 30) 0%, oklab(50% 60 70) 0%)"), "oklab(0.3 40 50 / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(oklab(10% 20 30 / .4) 0%, oklab(50% 60 70 / .8) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(oklab(10% 20 30 / .4) 0%, oklab(50% 60 70 / .8) 0%)"), "oklab(0.366667 46.666664 56.666664 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(oklab(none 20 30) 0%, oklab(none 60 70) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(oklab(none 20 30) 0%, oklab(none 60 70) 0%)"), "oklab(none 40 50 / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklab, oklab(0.1 0.2 0.3), oklab(0.5 0.6 0.7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3), oklab(0.5 0.6 0.7))"), "oklab(0.3 0.4 0.5)", 0.0004);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklab, oklab(0.1 0.2 0.3) 25%, oklab(0.5 0.6 0.7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3) 25%, oklab(0.5 0.6 0.7))"), "oklab(0.4 0.5 0.6)", 0.0004);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklab, 25% oklab(0.1 0.2 0.3), oklab(0.5 0.6 0.7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, 25% oklab(0.1 0.2 0.3), oklab(0.5 0.6 0.7))"), "oklab(0.4 0.5 0.6)", 0.0004);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklab, oklab(0.1 0.2 0.3), 25% oklab(0.5 0.6 0.7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3), 25% oklab(0.5 0.6 0.7))"), "oklab(0.2 0.3 0.4)", 0.0004);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklab, oklab(0.1 0.2 0.3), oklab(0.5 0.6 0.7) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3), oklab(0.5 0.6 0.7) 25%)"), "oklab(0.2 0.3 0.4)", 0.0004);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklab, oklab(0.1 0.2 0.3) 25%, oklab(0.5 0.6 0.7) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3) 25%, oklab(0.5 0.6 0.7) 75%)"), "oklab(0.4 0.5 0.6)", 0.0004);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklab, oklab(0.1 0.2 0.3) 30%, oklab(0.5 0.6 0.7) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3) 30%, oklab(0.5 0.6 0.7) 90%)"), "oklab(0.4 0.5 0.6)", 0.0004);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklab, oklab(0.1 0.2 0.3) 12.5%, oklab(0.5 0.6 0.7) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3) 12.5%, oklab(0.5 0.6 0.7) 37.5%)"), "oklab(0.4 0.5 0.6 / 0.5)", 0.0004);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklab, oklab(0.1 0.2 0.3) 0%, oklab(0.5 0.6 0.7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3) 0%, oklab(0.5 0.6 0.7))"), "oklab(0.5 0.6 0.7)", 0.0004);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklab, oklab(0.1 0.2 0.3 / .4), oklab(0.5 0.6 0.7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3 / .4), oklab(0.5 0.6 0.7 / .8))"), "oklab(0.36666664 0.46666664 0.56666664 / 0.6)", 0.0004);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklab, oklab(0.1 0.2 0.3 / .4) 25%, oklab(0.5 0.6 0.7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3 / .4) 25%, oklab(0.5 0.6 0.7 / .8))"), "oklab(0.44285713 0.54285717 0.6428571 / 0.7)", 0.0004);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklab, 25% oklab(0.1 0.2 0.3 / .4), oklab(0.5 0.6 0.7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, 25% oklab(0.1 0.2 0.3 / .4), oklab(0.5 0.6 0.7 / .8))"), "oklab(0.44285713 0.54285717 0.6428571 / 0.7)", 0.0004);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklab, oklab(0.1 0.2 0.3 / .4), 25% oklab(0.5 0.6 0.7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3 / .4), 25% oklab(0.5 0.6 0.7 / .8))"), "oklab(0.26 0.36 0.46 / 0.5)", 0.0004);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklab, oklab(0.1 0.2 0.3 / .4), oklab(0.5 0.6 0.7 / .8) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3 / .4), oklab(0.5 0.6 0.7 / .8) 25%)"), "oklab(0.26 0.36 0.46 / 0.5)", 0.0004);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklab, oklab(0.1 0.2 0.3 / .4) 25%, oklab(0.5 0.6 0.7 / .8) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3 / .4) 25%, oklab(0.5 0.6 0.7 / .8) 75%)"), "oklab(0.44285713 0.54285717 0.6428571 / 0.7)", 0.0004);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklab, oklab(0.1 0.2 0.3 / .4) 30%, oklab(0.5 0.6 0.7 / .8) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3 / .4) 30%, oklab(0.5 0.6 0.7 / .8) 90%)"), "oklab(0.44285713 0.54285717 0.6428571 / 0.7)", 0.0004);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklab, oklab(0.1 0.2 0.3 / .4) 12.5%, oklab(0.5 0.6 0.7 / .8) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3 / .4) 12.5%, oklab(0.5 0.6 0.7 / .8) 37.5%)"), "oklab(0.44285713 0.54285717 0.6428571 / 0.35)", 0.0004);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklab, oklab(0.1 0.2 0.3 / .4) 0%, oklab(0.5 0.6 0.7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3 / .4) 0%, oklab(0.5 0.6 0.7 / .8))"), "oklab(0.5 0.6 0.7 / 0.8)", 0.0004);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklab, transparent, oklab(0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, transparent, oklab(0.3 0.4 0.5))"), "oklab(0.3 0.4 0.5 / 0.5)", 0.0004);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklab, transparent 10%, oklab(0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, transparent 10%, oklab(0.3 0.4 0.5))"), "oklab(0.3 0.4 0.5 / 0.9)", 0.0004);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklab, oklab(0.1 0.2 0.3 / 0), oklab(0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3 / 0), oklab(0.3 0.4 0.5))"), "oklab(0.3 0.4 0.5 / 0.5)", 0.0004);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklab, oklab(0.1 0.2 0.3 / 0) 10%, oklab(0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3 / 0) 10%, oklab(0.3 0.4 0.5))"), "oklab(0.3 0.4 0.5 / 0.9)", 0.0004);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklab, white, blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, white, blue)"), "oklab(0.726 -0.016 -0.156)", 0.0004);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklab, white 10%, blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, white 10%, blue)"), "oklab(0.507 -0.029 -0.28)", 0.0004);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklab, oklab(none none none), oklab(none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(none none none), oklab(none none none))"), "oklab(none none none)", 0.0004);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklab, oklab(none none none), oklab(0.5 0.6 0.7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(none none none), oklab(0.5 0.6 0.7))"), "oklab(0.5 0.6 0.7)", 0.0004);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklab, oklab(0.1 0.2 0.3), oklab(none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3), oklab(none none none))"), "oklab(0.1 0.2 0.3)", 0.0004);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklab, oklab(0.1 0.2 none), oklab(0.5 0.6 0.7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 none), oklab(0.5 0.6 0.7))"), "oklab(0.3 0.4 0.7)", 0.0004);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklab, oklab(0.1 0.2 0.3), oklab(0.5 0.6 none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3), oklab(0.5 0.6 none))"), "oklab(0.3 0.4 0.3)", 0.0004);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklab, oklab(none 0.2 0.3), oklab(0.5 none 0.7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(none 0.2 0.3), oklab(0.5 none 0.7))"), "oklab(0.5 0.2 0.5)", 0.0004);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklab, oklab(0.1 0.2 0.3 / none), oklab(0.5 0.6 0.7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3 / none), oklab(0.5 0.6 0.7))"), "oklab(0.3 0.4 0.5)", 0.0004);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklab, oklab(0.1 0.2 0.3 / none), oklab(0.5 0.6 0.7 / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3 / none), oklab(0.5 0.6 0.7 / 0.5))"), "oklab(0.3 0.4 0.5 / 0.5)", 0.0004);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklab, oklab(0.1 0.2 0.3 / none), oklab(0.5 0.6 0.7 / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3 / none), oklab(0.5 0.6 0.7 / none))"), "oklab(0.3 0.4 0.5 / none)", 0.0004);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklab, oklab(0.1 0.2 0.3 / 25%) 0%, oklab(0.5 none none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3 / 25%) 0%, oklab(0.5 none none / none))"), "oklab(0.5 0.2 0.3 / 0.25)", 0.0004);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklab, oklab(0.1 0.2 0.3 / 25%) 0%, oklab(none 0.5 none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3 / 25%) 0%, oklab(none 0.5 none / none))"), "oklab(0.1 0.5 0.3 / 0.25)", 0.0004);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklab, oklab(0.1 0.2 0.3 / 25%) 0%, oklab(none none 0.5 / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3 / 25%) 0%, oklab(none none 0.5 / none))"), "oklab(0.1 0.2 0.5 / 0.25)", 0.0004);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklab, oklab(0.1 0.2 0.3 / 25%) 0%, oklab(0.5 0.5 none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3 / 25%) 0%, oklab(0.5 0.5 none / none))"), "oklab(0.5 0.5 0.3 / 0.25)", 0.0004);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklab, oklab(0.1 0.2 0.3 / 25%) 0%, oklab(none none none / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3 / 25%) 0%, oklab(none none none / 0.5))"), "oklab(0.1 0.2 0.3 / 0.5)", 0.0004);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklab, oklab(0.1 0.2 0.3 / 25%) 0%, oklab(0.5 none none / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(0.1 0.2 0.3 / 25%) 0%, oklab(0.5 none none / 0.5))"), "oklab(0.5 0.2 0.3 / 0.5)", 0.0004);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklab, oklab(10% 20 30) 0%, oklab(50% 60 70) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(10% 20 30) 0%, oklab(50% 60 70) 0%)"), "oklab(0.3 40 50 / 0)", 0.0004);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklab, oklab(10% 20 30 / .4) 0%, oklab(50% 60 70 / .8) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(10% 20 30 / .4) 0%, oklab(50% 60 70 / .8) 0%)"), "oklab(0.366667 46.666664 56.666664 / 0)", 0.0004);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklab, oklab(none 20 30) 0%, oklab(none 60 70) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklab(none 20 30) 0%, oklab(none 60 70) 0%)"), "oklab(none 40 50 / 0)", 0.0004);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, color(srgb .1 .2 .3), color(srgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3), color(srgb .5 .6 .7))"), "color(srgb 0.3 0.4 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, color(srgb .1 .2 .3) 25%, color(srgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3) 25%, color(srgb .5 .6 .7))"), "color(srgb 0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, 25% color(srgb .1 .2 .3), color(srgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, 25% color(srgb .1 .2 .3), color(srgb .5 .6 .7))"), "color(srgb 0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, color(srgb .1 .2 .3), color(srgb .5 .6 .7) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3), color(srgb .5 .6 .7) 25%)"), "color(srgb 0.2 0.3 0.4)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, color(srgb .1 .2 .3), 25% color(srgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3), 25% color(srgb .5 .6 .7))"), "color(srgb 0.2 0.3 0.4)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, color(srgb .1 .2 .3) 25%, color(srgb .5 .6 .7) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3) 25%, color(srgb .5 .6 .7) 75%)"), "color(srgb 0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, color(srgb .1 .2 .3) 30%, color(srgb .5 .6 .7) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3) 30%, color(srgb .5 .6 .7) 90%)"), "color(srgb 0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, color(srgb .1 .2 .3) 12.5%, color(srgb .5 .6 .7) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3) 12.5%, color(srgb .5 .6 .7) 37.5%)"), "color(srgb 0.4 0.5 0.6 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, color(srgb .1 .2 .3) 0%, color(srgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3) 0%, color(srgb .5 .6 .7))"), "color(srgb 0.5 0.6 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, color(srgb .1 .2 .3 / .5), color(srgb .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3 / .5), color(srgb .5 .6 .7 / .8))"), "color(srgb 0.3461539 0.4461539 0.5461539 / 0.65)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, color(srgb .1 .2 .3 / .4) 25%, color(srgb .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3 / .4) 25%, color(srgb .5 .6 .7 / .8))"), "color(srgb 0.44285715 0.54285717 0.64285713 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, 25% color(srgb .1 .2 .3 / .4), color(srgb .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, 25% color(srgb .1 .2 .3 / .4), color(srgb .5 .6 .7 / .8))"), "color(srgb 0.44285715 0.54285717 0.64285713 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, color(srgb .1 .2 .3 / .4), color(srgb .5 .6 .7 / .8) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3 / .4), color(srgb .5 .6 .7 / .8) 25%)"), "color(srgb 0.26000002 0.36 0.46 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, color(srgb .1 .2 .3 / .4), 25% color(srgb .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3 / .4), 25% color(srgb .5 .6 .7 / .8))"), "color(srgb 0.26000002 0.36 0.46 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, color(srgb .1 .2 .3 / .4) 25%, color(srgb .5 .6 .7 / .8) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3 / .4) 25%, color(srgb .5 .6 .7 / .8) 75%)"), "color(srgb 0.44285715 0.54285717 0.64285713 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, color(srgb .1 .2 .3 / .4) 30%, color(srgb .5 .6 .7 / .8) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3 / .4) 30%, color(srgb .5 .6 .7 / .8) 90%)"), "color(srgb 0.44285715 0.54285717 0.64285713 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, color(srgb .1 .2 .3 / .4) 12.5%, color(srgb .5 .6 .7 / .8) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3 / .4) 12.5%, color(srgb .5 .6 .7 / .8) 37.5%)"), "color(srgb 0.44285715 0.54285717 0.64285713 / 0.35)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, color(srgb .1 .2 .3 / .4) 0%, color(srgb .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3 / .4) 0%, color(srgb .5 .6 .7 / .8))"), "color(srgb 0.5 0.6 0.7 / 0.8)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, transparent, color(srgb 0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, transparent, color(srgb 0.3 0.4 0.5))"), "color(srgb 0.3 0.4 0.5 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, transparent 10%, color(srgb 0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, transparent 10%, color(srgb 0.3 0.4 0.5))"), "color(srgb 0.3 0.4 0.5 / 0.9)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, color(srgb 0.1 0.2 0.3 / 0), color(srgb 0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb 0.1 0.2 0.3 / 0), color(srgb 0.3 0.4 0.5))"), "color(srgb 0.3 0.4 0.5 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, color(srgb 0.1 0.2 0.3 / 0) 10%, color(srgb 0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb 0.1 0.2 0.3 / 0) 10%, color(srgb 0.3 0.4 0.5))"), "color(srgb 0.3 0.4 0.5 / 0.9)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, color(srgb 1 1 1), color(srgb 0 0 1))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb 1 1 1), color(srgb 0 0 1))"), "color(srgb 0.5 0.5 1)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, color(srgb 1 1 1) 10%, color(srgb 0 0 1))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb 1 1 1) 10%, color(srgb 0 0 1))"), "color(srgb 0.1 0.1 1)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, color(srgb 2 3 4 / 5), color(srgb 4 6 8 / 10))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb 2 3 4 / 5), color(srgb 4 6 8 / 10))"), "color(srgb 3 4.5 6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, color(srgb -2 -3 -4), color(srgb -4 -6 -8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb -2 -3 -4), color(srgb -4 -6 -8))"), "color(srgb -3 -4.5 -6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, color(srgb -2 -3 -4 / -5), color(srgb -4 -6 -8 / -10))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb -2 -3 -4 / -5), color(srgb -4 -6 -8 / -10))"), "color(srgb 0 0 0 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb, color(srgb none none none), color(srgb none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb none none none), color(srgb none none none))"), "color(srgb none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb, color(srgb none none none), color(srgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb none none none), color(srgb .5 .6 .7))"), "color(srgb 0.5 0.6 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb, color(srgb .1 .2 .3), color(srgb none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3), color(srgb none none none))"), "color(srgb 0.1 0.2 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb, color(srgb .1 .2 none), color(srgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 none), color(srgb .5 .6 .7))"), "color(srgb 0.3 0.4 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb, color(srgb .1 .2 .3), color(srgb .5 .6 none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3), color(srgb .5 .6 none))"), "color(srgb 0.3 0.4 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb, color(srgb none .2 .3), color(srgb .5 none .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb none .2 .3), color(srgb .5 none .7))"), "color(srgb 0.5 0.2 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb, color(srgb .1 .2 .3 / none), color(srgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3 / none), color(srgb .5 .6 .7))"), "color(srgb 0.3 0.4 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb, color(srgb .1 .2 .3 / none), color(srgb .5 .6 .7 / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3 / none), color(srgb .5 .6 .7 / 0.5))"), "color(srgb 0.3 0.4 0.5 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb, color(srgb .1 .2 .3 / none), color(srgb .5 .6 .7 / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3 / none), color(srgb .5 .6 .7 / none))"), "color(srgb 0.3 0.4 0.5 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb, color(srgb .1 .2 .3 / 25%) 0%, color(srgb 0.5 none none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3 / 25%) 0%, color(srgb 0.5 none none / none))"), "color(srgb 0.5 0.2 0.3 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb, color(srgb .1 .2 .3 / 25%) 0%, color(srgb none 0.5 none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3 / 25%) 0%, color(srgb none 0.5 none / none))"), "color(srgb 0.1 0.5 0.3 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb, color(srgb .1 .2 .3 / 25%) 0%, color(srgb none none 0.5 / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3 / 25%) 0%, color(srgb none none 0.5 / none))"), "color(srgb 0.1 0.2 0.5 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb, color(srgb .1 .2 .3 / 25%) 0%, color(srgb 0.5 0.5 none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3 / 25%) 0%, color(srgb 0.5 0.5 none / none))"), "color(srgb 0.5 0.5 0.3 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb, color(srgb .1 .2 .3 / 25%) 0%, color(srgb none none none / 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3 / 25%) 0%, color(srgb none none none / 50%))"), "color(srgb 0.1 0.2 0.3 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb, color(srgb .1 .2 .3 / 25%) 0%, color(srgb 0.5 none none / 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3 / 25%) 0%, color(srgb 0.5 none none / 50%))"), "color(srgb 0.5 0.2 0.3 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, color(srgb .1 .2 .3) 0%, color(srgb .5 .6 .7) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3) 0%, color(srgb .5 .6 .7) 0%)"), "color(srgb 0.3 0.4 0.5 / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, color(srgb .1 .2 .3 / .4) 0%, color(srgb .5 .6 .7 / .8) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb .1 .2 .3 / .4) 0%, color(srgb .5 .6 .7 / .8) 0%)"), "color(srgb 0.366667 0.466667 0.566667 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb, color(srgb none .2 .3) 0%, color(srgb none .6 .7) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, color(srgb none .2 .3) 0%, color(srgb none .6 .7) 0%)"), "color(srgb none 0.4 0.5 / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3), color(srgb-linear .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3), color(srgb-linear .5 .6 .7))"), "color(srgb-linear 0.3 0.4 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3) 25%, color(srgb-linear .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3) 25%, color(srgb-linear .5 .6 .7))"), "color(srgb-linear 0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb-linear, 25% color(srgb-linear .1 .2 .3), color(srgb-linear .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, 25% color(srgb-linear .1 .2 .3), color(srgb-linear .5 .6 .7))"), "color(srgb-linear 0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3), color(srgb-linear .5 .6 .7) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3), color(srgb-linear .5 .6 .7) 25%)"), "color(srgb-linear 0.2 0.3 0.4)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3), 25% color(srgb-linear .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3), 25% color(srgb-linear .5 .6 .7))"), "color(srgb-linear 0.2 0.3 0.4)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3) 25%, color(srgb-linear .5 .6 .7) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3) 25%, color(srgb-linear .5 .6 .7) 75%)"), "color(srgb-linear 0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3) 30%, color(srgb-linear .5 .6 .7) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3) 30%, color(srgb-linear .5 .6 .7) 90%)"), "color(srgb-linear 0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3) 12.5%, color(srgb-linear .5 .6 .7) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3) 12.5%, color(srgb-linear .5 .6 .7) 37.5%)"), "color(srgb-linear 0.4 0.5 0.6 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3) 0%, color(srgb-linear .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3) 0%, color(srgb-linear .5 .6 .7))"), "color(srgb-linear 0.5 0.6 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / .5), color(srgb-linear .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / .5), color(srgb-linear .5 .6 .7 / .8))"), "color(srgb-linear 0.3461539 0.4461539 0.5461539 / 0.65)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / .4) 25%, color(srgb-linear .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / .4) 25%, color(srgb-linear .5 .6 .7 / .8))"), "color(srgb-linear 0.44285715 0.54285717 0.64285713 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb-linear, 25% color(srgb-linear .1 .2 .3 / .4), color(srgb-linear .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, 25% color(srgb-linear .1 .2 .3 / .4), color(srgb-linear .5 .6 .7 / .8))"), "color(srgb-linear 0.44285715 0.54285717 0.64285713 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / .4), color(srgb-linear .5 .6 .7 / .8) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / .4), color(srgb-linear .5 .6 .7 / .8) 25%)"), "color(srgb-linear 0.26000002 0.36 0.46 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / .4), 25% color(srgb-linear .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / .4), 25% color(srgb-linear .5 .6 .7 / .8))"), "color(srgb-linear 0.26000002 0.36 0.46 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / .4) 25%, color(srgb-linear .5 .6 .7 / .8) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / .4) 25%, color(srgb-linear .5 .6 .7 / .8) 75%)"), "color(srgb-linear 0.44285715 0.54285717 0.64285713 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / .4) 30%, color(srgb-linear .5 .6 .7 / .8) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / .4) 30%, color(srgb-linear .5 .6 .7 / .8) 90%)"), "color(srgb-linear 0.44285715 0.54285717 0.64285713 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / .4) 12.5%, color(srgb-linear .5 .6 .7 / .8) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / .4) 12.5%, color(srgb-linear .5 .6 .7 / .8) 37.5%)"), "color(srgb-linear 0.44285715 0.54285717 0.64285713 / 0.35)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / .4) 0%, color(srgb-linear .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / .4) 0%, color(srgb-linear .5 .6 .7 / .8))"), "color(srgb-linear 0.5 0.6 0.7 / 0.8)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb-linear, transparent, color(srgb-linear 0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, transparent, color(srgb-linear 0.3 0.4 0.5))"), "color(srgb-linear 0.3 0.4 0.5 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb-linear, transparent 10%, color(srgb-linear 0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, transparent 10%, color(srgb-linear 0.3 0.4 0.5))"), "color(srgb-linear 0.3 0.4 0.5 / 0.9)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb-linear, color(srgb-linear 0.1 0.2 0.3 / 0), color(srgb-linear 0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear 0.1 0.2 0.3 / 0), color(srgb-linear 0.3 0.4 0.5))"), "color(srgb-linear 0.3 0.4 0.5 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb-linear, color(srgb-linear 0.1 0.2 0.3 / 0) 10%, color(srgb-linear 0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear 0.1 0.2 0.3 / 0) 10%, color(srgb-linear 0.3 0.4 0.5))"), "color(srgb-linear 0.3 0.4 0.5 / 0.9)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb-linear, color(srgb-linear 1 1 1), color(srgb-linear 0 0 1))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear 1 1 1), color(srgb-linear 0 0 1))"), "color(srgb-linear 0.5 0.5 1)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb-linear, color(srgb-linear 1 1 1) 10%, color(srgb-linear 0 0 1))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear 1 1 1) 10%, color(srgb-linear 0 0 1))"), "color(srgb-linear 0.1 0.1 1)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb-linear, color(srgb-linear 2 3 4 / 5), color(srgb-linear 4 6 8 / 10))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear 2 3 4 / 5), color(srgb-linear 4 6 8 / 10))"), "color(srgb-linear 3 4.5 6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb-linear, color(srgb-linear -2 -3 -4), color(srgb-linear -4 -6 -8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear -2 -3 -4), color(srgb-linear -4 -6 -8))"), "color(srgb-linear -3 -4.5 -6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb-linear, color(srgb-linear -2 -3 -4 / -5), color(srgb-linear -4 -6 -8 / -10))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear -2 -3 -4 / -5), color(srgb-linear -4 -6 -8 / -10))"), "color(srgb-linear 0 0 0 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb-linear, color(srgb-linear none none none), color(srgb-linear none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear none none none), color(srgb-linear none none none))"), "color(srgb-linear none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb-linear, color(srgb-linear none none none), color(srgb-linear .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear none none none), color(srgb-linear .5 .6 .7))"), "color(srgb-linear 0.5 0.6 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3), color(srgb-linear none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3), color(srgb-linear none none none))"), "color(srgb-linear 0.1 0.2 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 none), color(srgb-linear .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 none), color(srgb-linear .5 .6 .7))"), "color(srgb-linear 0.3 0.4 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3), color(srgb-linear .5 .6 none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3), color(srgb-linear .5 .6 none))"), "color(srgb-linear 0.3 0.4 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb-linear, color(srgb-linear none .2 .3), color(srgb-linear .5 none .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear none .2 .3), color(srgb-linear .5 none .7))"), "color(srgb-linear 0.5 0.2 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / none), color(srgb-linear .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / none), color(srgb-linear .5 .6 .7))"), "color(srgb-linear 0.3 0.4 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / none), color(srgb-linear .5 .6 .7 / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / none), color(srgb-linear .5 .6 .7 / 0.5))"), "color(srgb-linear 0.3 0.4 0.5 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / none), color(srgb-linear .5 .6 .7 / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / none), color(srgb-linear .5 .6 .7 / none))"), "color(srgb-linear 0.3 0.4 0.5 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / 25%) 0%, color(srgb-linear 0.5 none none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / 25%) 0%, color(srgb-linear 0.5 none none / none))"), "color(srgb-linear 0.5 0.2 0.3 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / 25%) 0%, color(srgb-linear none 0.5 none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / 25%) 0%, color(srgb-linear none 0.5 none / none))"), "color(srgb-linear 0.1 0.5 0.3 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / 25%) 0%, color(srgb-linear none none 0.5 / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / 25%) 0%, color(srgb-linear none none 0.5 / none))"), "color(srgb-linear 0.1 0.2 0.5 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / 25%) 0%, color(srgb-linear 0.5 0.5 none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / 25%) 0%, color(srgb-linear 0.5 0.5 none / none))"), "color(srgb-linear 0.5 0.5 0.3 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / 25%) 0%, color(srgb-linear none none none / 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / 25%) 0%, color(srgb-linear none none none / 50%))"), "color(srgb-linear 0.1 0.2 0.3 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / 25%) 0%, color(srgb-linear 0.5 none none / 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / 25%) 0%, color(srgb-linear 0.5 none none / 50%))"), "color(srgb-linear 0.5 0.2 0.3 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3) 0%, color(srgb-linear .5 .6 .7) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3) 0%, color(srgb-linear .5 .6 .7) 0%)"), "color(srgb-linear 0.3 0.4 0.5 / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / .4) 0%, color(srgb-linear .5 .6 .7 / .8) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear .1 .2 .3 / .4) 0%, color(srgb-linear .5 .6 .7 / .8) 0%)"), "color(srgb-linear 0.366667 0.466667 0.566667 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb-linear, color(srgb-linear none .2 .3) 0%, color(srgb-linear none .6 .7) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb-linear, color(srgb-linear none .2 .3) 0%, color(srgb-linear none .6 .7) 0%)"), "color(srgb-linear none 0.4 0.5 / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3, color(display-p3 .1 .2 .3), color(display-p3 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3), color(display-p3 .5 .6 .7))"), "color(display-p3 0.3 0.4 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3, color(display-p3 .1 .2 .3) 25%, color(display-p3 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3) 25%, color(display-p3 .5 .6 .7))"), "color(display-p3 0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3, 25% color(display-p3 .1 .2 .3), color(display-p3 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, 25% color(display-p3 .1 .2 .3), color(display-p3 .5 .6 .7))"), "color(display-p3 0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3, color(display-p3 .1 .2 .3), color(display-p3 .5 .6 .7) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3), color(display-p3 .5 .6 .7) 25%)"), "color(display-p3 0.2 0.3 0.4)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3, color(display-p3 .1 .2 .3), 25% color(display-p3 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3), 25% color(display-p3 .5 .6 .7))"), "color(display-p3 0.2 0.3 0.4)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3, color(display-p3 .1 .2 .3) 25%, color(display-p3 .5 .6 .7) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3) 25%, color(display-p3 .5 .6 .7) 75%)"), "color(display-p3 0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3, color(display-p3 .1 .2 .3) 30%, color(display-p3 .5 .6 .7) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3) 30%, color(display-p3 .5 .6 .7) 90%)"), "color(display-p3 0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3, color(display-p3 .1 .2 .3) 12.5%, color(display-p3 .5 .6 .7) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3) 12.5%, color(display-p3 .5 .6 .7) 37.5%)"), "color(display-p3 0.4 0.5 0.6 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3, color(display-p3 .1 .2 .3) 0%, color(display-p3 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3) 0%, color(display-p3 .5 .6 .7))"), "color(display-p3 0.5 0.6 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3, color(display-p3 .1 .2 .3 / .5), color(display-p3 .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3 / .5), color(display-p3 .5 .6 .7 / .8))"), "color(display-p3 0.3461539 0.4461539 0.5461539 / 0.65)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3, color(display-p3 .1 .2 .3 / .4) 25%, color(display-p3 .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3 / .4) 25%, color(display-p3 .5 .6 .7 / .8))"), "color(display-p3 0.44285715 0.54285717 0.64285713 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3, 25% color(display-p3 .1 .2 .3 / .4), color(display-p3 .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, 25% color(display-p3 .1 .2 .3 / .4), color(display-p3 .5 .6 .7 / .8))"), "color(display-p3 0.44285715 0.54285717 0.64285713 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3, color(display-p3 .1 .2 .3 / .4), color(display-p3 .5 .6 .7 / .8) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3 / .4), color(display-p3 .5 .6 .7 / .8) 25%)"), "color(display-p3 0.26000002 0.36 0.46 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3, color(display-p3 .1 .2 .3 / .4), 25% color(display-p3 .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3 / .4), 25% color(display-p3 .5 .6 .7 / .8))"), "color(display-p3 0.26000002 0.36 0.46 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3, color(display-p3 .1 .2 .3 / .4) 25%, color(display-p3 .5 .6 .7 / .8) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3 / .4) 25%, color(display-p3 .5 .6 .7 / .8) 75%)"), "color(display-p3 0.44285715 0.54285717 0.64285713 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3, color(display-p3 .1 .2 .3 / .4) 30%, color(display-p3 .5 .6 .7 / .8) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3 / .4) 30%, color(display-p3 .5 .6 .7 / .8) 90%)"), "color(display-p3 0.44285715 0.54285717 0.64285713 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3, color(display-p3 .1 .2 .3 / .4) 12.5%, color(display-p3 .5 .6 .7 / .8) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3 / .4) 12.5%, color(display-p3 .5 .6 .7 / .8) 37.5%)"), "color(display-p3 0.44285715 0.54285717 0.64285713 / 0.35)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3, color(display-p3 .1 .2 .3 / .4) 0%, color(display-p3 .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3 / .4) 0%, color(display-p3 .5 .6 .7 / .8))"), "color(display-p3 0.5 0.6 0.7 / 0.8)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3, transparent, color(display-p3 0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, transparent, color(display-p3 0.3 0.4 0.5))"), "color(display-p3 0.3 0.4 0.5 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3, transparent 10%, color(display-p3 0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, transparent 10%, color(display-p3 0.3 0.4 0.5))"), "color(display-p3 0.3 0.4 0.5 / 0.9)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3, color(display-p3 0.1 0.2 0.3 / 0), color(display-p3 0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 0.1 0.2 0.3 / 0), color(display-p3 0.3 0.4 0.5))"), "color(display-p3 0.3 0.4 0.5 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3, color(display-p3 0.1 0.2 0.3 / 0) 10%, color(display-p3 0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 0.1 0.2 0.3 / 0) 10%, color(display-p3 0.3 0.4 0.5))"), "color(display-p3 0.3 0.4 0.5 / 0.9)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3, color(display-p3 1 1 1), color(display-p3 0 0 1))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 1 1 1), color(display-p3 0 0 1))"), "color(display-p3 0.5 0.5 1)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3, color(display-p3 1 1 1) 10%, color(display-p3 0 0 1))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 1 1 1) 10%, color(display-p3 0 0 1))"), "color(display-p3 0.1 0.1 1)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3, color(display-p3 2 3 4 / 5), color(display-p3 4 6 8 / 10))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 2 3 4 / 5), color(display-p3 4 6 8 / 10))"), "color(display-p3 3 4.5 6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3, color(display-p3 -2 -3 -4), color(display-p3 -4 -6 -8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 -2 -3 -4), color(display-p3 -4 -6 -8))"), "color(display-p3 -3 -4.5 -6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3, color(display-p3 -2 -3 -4 / -5), color(display-p3 -4 -6 -8 / -10))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 -2 -3 -4 / -5), color(display-p3 -4 -6 -8 / -10))"), "color(display-p3 0 0 0 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in display-p3, color(display-p3 none none none), color(display-p3 none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 none none none), color(display-p3 none none none))"), "color(display-p3 none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in display-p3, color(display-p3 none none none), color(display-p3 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 none none none), color(display-p3 .5 .6 .7))"), "color(display-p3 0.5 0.6 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in display-p3, color(display-p3 .1 .2 .3), color(display-p3 none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3), color(display-p3 none none none))"), "color(display-p3 0.1 0.2 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in display-p3, color(display-p3 .1 .2 none), color(display-p3 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 none), color(display-p3 .5 .6 .7))"), "color(display-p3 0.3 0.4 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in display-p3, color(display-p3 .1 .2 .3), color(display-p3 .5 .6 none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3), color(display-p3 .5 .6 none))"), "color(display-p3 0.3 0.4 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in display-p3, color(display-p3 none .2 .3), color(display-p3 .5 none .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 none .2 .3), color(display-p3 .5 none .7))"), "color(display-p3 0.5 0.2 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in display-p3, color(display-p3 .1 .2 .3 / none), color(display-p3 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3 / none), color(display-p3 .5 .6 .7))"), "color(display-p3 0.3 0.4 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in display-p3, color(display-p3 .1 .2 .3 / none), color(display-p3 .5 .6 .7 / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3 / none), color(display-p3 .5 .6 .7 / 0.5))"), "color(display-p3 0.3 0.4 0.5 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in display-p3, color(display-p3 .1 .2 .3 / none), color(display-p3 .5 .6 .7 / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3 / none), color(display-p3 .5 .6 .7 / none))"), "color(display-p3 0.3 0.4 0.5 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in display-p3, color(display-p3 .1 .2 .3 / 25%) 0%, color(display-p3 0.5 none none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3 / 25%) 0%, color(display-p3 0.5 none none / none))"), "color(display-p3 0.5 0.2 0.3 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in display-p3, color(display-p3 .1 .2 .3 / 25%) 0%, color(display-p3 none 0.5 none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3 / 25%) 0%, color(display-p3 none 0.5 none / none))"), "color(display-p3 0.1 0.5 0.3 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in display-p3, color(display-p3 .1 .2 .3 / 25%) 0%, color(display-p3 none none 0.5 / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3 / 25%) 0%, color(display-p3 none none 0.5 / none))"), "color(display-p3 0.1 0.2 0.5 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in display-p3, color(display-p3 .1 .2 .3 / 25%) 0%, color(display-p3 0.5 0.5 none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3 / 25%) 0%, color(display-p3 0.5 0.5 none / none))"), "color(display-p3 0.5 0.5 0.3 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in display-p3, color(display-p3 .1 .2 .3 / 25%) 0%, color(display-p3 none none none / 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3 / 25%) 0%, color(display-p3 none none none / 50%))"), "color(display-p3 0.1 0.2 0.3 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in display-p3, color(display-p3 .1 .2 .3 / 25%) 0%, color(display-p3 0.5 none none / 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3 / 25%) 0%, color(display-p3 0.5 none none / 50%))"), "color(display-p3 0.5 0.2 0.3 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3, color(display-p3 .1 .2 .3) 0%, color(display-p3 .5 .6 .7) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3) 0%, color(display-p3 .5 .6 .7) 0%)"), "color(display-p3 0.3 0.4 0.5 / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3, color(display-p3 .1 .2 .3 / .4) 0%, color(display-p3 .5 .6 .7 / .8) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 .1 .2 .3 / .4) 0%, color(display-p3 .5 .6 .7 / .8) 0%)"), "color(display-p3 0.366667 0.466667 0.566667 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in display-p3, color(display-p3 none .2 .3) 0%, color(display-p3 none .6 .7) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3, color(display-p3 none .2 .3) 0%, color(display-p3 none .6 .7) 0%)"), "color(display-p3 none 0.4 0.5 / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3), color(display-p3-linear .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3), color(display-p3-linear .5 .6 .7))"), "color(display-p3-linear 0.3 0.4 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3) 25%, color(display-p3-linear .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3) 25%, color(display-p3-linear .5 .6 .7))"), "color(display-p3-linear 0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3-linear, 25% color(display-p3-linear .1 .2 .3), color(display-p3-linear .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, 25% color(display-p3-linear .1 .2 .3), color(display-p3-linear .5 .6 .7))"), "color(display-p3-linear 0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3), color(display-p3-linear .5 .6 .7) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3), color(display-p3-linear .5 .6 .7) 25%)"), "color(display-p3-linear 0.2 0.3 0.4)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3), 25% color(display-p3-linear .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3), 25% color(display-p3-linear .5 .6 .7))"), "color(display-p3-linear 0.2 0.3 0.4)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3) 25%, color(display-p3-linear .5 .6 .7) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3) 25%, color(display-p3-linear .5 .6 .7) 75%)"), "color(display-p3-linear 0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3) 30%, color(display-p3-linear .5 .6 .7) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3) 30%, color(display-p3-linear .5 .6 .7) 90%)"), "color(display-p3-linear 0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3) 12.5%, color(display-p3-linear .5 .6 .7) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3) 12.5%, color(display-p3-linear .5 .6 .7) 37.5%)"), "color(display-p3-linear 0.4 0.5 0.6 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3) 0%, color(display-p3-linear .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3) 0%, color(display-p3-linear .5 .6 .7))"), "color(display-p3-linear 0.5 0.6 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / .5), color(display-p3-linear .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / .5), color(display-p3-linear .5 .6 .7 / .8))"), "color(display-p3-linear 0.3461539 0.4461539 0.5461539 / 0.65)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / .4) 25%, color(display-p3-linear .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / .4) 25%, color(display-p3-linear .5 .6 .7 / .8))"), "color(display-p3-linear 0.44285715 0.54285717 0.64285713 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3-linear, 25% color(display-p3-linear .1 .2 .3 / .4), color(display-p3-linear .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, 25% color(display-p3-linear .1 .2 .3 / .4), color(display-p3-linear .5 .6 .7 / .8))"), "color(display-p3-linear 0.44285715 0.54285717 0.64285713 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / .4), color(display-p3-linear .5 .6 .7 / .8) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / .4), color(display-p3-linear .5 .6 .7 / .8) 25%)"), "color(display-p3-linear 0.26000002 0.36 0.46 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / .4), 25% color(display-p3-linear .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / .4), 25% color(display-p3-linear .5 .6 .7 / .8))"), "color(display-p3-linear 0.26000002 0.36 0.46 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / .4) 25%, color(display-p3-linear .5 .6 .7 / .8) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / .4) 25%, color(display-p3-linear .5 .6 .7 / .8) 75%)"), "color(display-p3-linear 0.44285715 0.54285717 0.64285713 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / .4) 30%, color(display-p3-linear .5 .6 .7 / .8) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / .4) 30%, color(display-p3-linear .5 .6 .7 / .8) 90%)"), "color(display-p3-linear 0.44285715 0.54285717 0.64285713 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / .4) 12.5%, color(display-p3-linear .5 .6 .7 / .8) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / .4) 12.5%, color(display-p3-linear .5 .6 .7 / .8) 37.5%)"), "color(display-p3-linear 0.44285715 0.54285717 0.64285713 / 0.35)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / .4) 0%, color(display-p3-linear .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / .4) 0%, color(display-p3-linear .5 .6 .7 / .8))"), "color(display-p3-linear 0.5 0.6 0.7 / 0.8)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3-linear, transparent, color(display-p3-linear 0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, transparent, color(display-p3-linear 0.3 0.4 0.5))"), "color(display-p3-linear 0.3 0.4 0.5 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3-linear, transparent 10%, color(display-p3-linear 0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, transparent 10%, color(display-p3-linear 0.3 0.4 0.5))"), "color(display-p3-linear 0.3 0.4 0.5 / 0.9)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3-linear, color(display-p3-linear 0.1 0.2 0.3 / 0), color(display-p3-linear 0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear 0.1 0.2 0.3 / 0), color(display-p3-linear 0.3 0.4 0.5))"), "color(display-p3-linear 0.3 0.4 0.5 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3-linear, color(display-p3-linear 0.1 0.2 0.3 / 0) 10%, color(display-p3-linear 0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear 0.1 0.2 0.3 / 0) 10%, color(display-p3-linear 0.3 0.4 0.5))"), "color(display-p3-linear 0.3 0.4 0.5 / 0.9)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3-linear, color(display-p3-linear 1 1 1), color(display-p3-linear 0 0 1))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear 1 1 1), color(display-p3-linear 0 0 1))"), "color(display-p3-linear 0.5 0.5 1)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3-linear, color(display-p3-linear 1 1 1) 10%, color(display-p3-linear 0 0 1))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear 1 1 1) 10%, color(display-p3-linear 0 0 1))"), "color(display-p3-linear 0.1 0.1 1)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3-linear, color(display-p3-linear 2 3 4 / 5), color(display-p3-linear 4 6 8 / 10))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear 2 3 4 / 5), color(display-p3-linear 4 6 8 / 10))"), "color(display-p3-linear 3 4.5 6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3-linear, color(display-p3-linear -2 -3 -4), color(display-p3-linear -4 -6 -8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear -2 -3 -4), color(display-p3-linear -4 -6 -8))"), "color(display-p3-linear -3 -4.5 -6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3-linear, color(display-p3-linear -2 -3 -4 / -5), color(display-p3-linear -4 -6 -8 / -10))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear -2 -3 -4 / -5), color(display-p3-linear -4 -6 -8 / -10))"), "color(display-p3-linear 0 0 0 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in display-p3-linear, color(display-p3-linear none none none), color(display-p3-linear none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear none none none), color(display-p3-linear none none none))"), "color(display-p3-linear none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in display-p3-linear, color(display-p3-linear none none none), color(display-p3-linear .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear none none none), color(display-p3-linear .5 .6 .7))"), "color(display-p3-linear 0.5 0.6 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3), color(display-p3-linear none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3), color(display-p3-linear none none none))"), "color(display-p3-linear 0.1 0.2 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 none), color(display-p3-linear .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 none), color(display-p3-linear .5 .6 .7))"), "color(display-p3-linear 0.3 0.4 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3), color(display-p3-linear .5 .6 none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3), color(display-p3-linear .5 .6 none))"), "color(display-p3-linear 0.3 0.4 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in display-p3-linear, color(display-p3-linear none .2 .3), color(display-p3-linear .5 none .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear none .2 .3), color(display-p3-linear .5 none .7))"), "color(display-p3-linear 0.5 0.2 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / none), color(display-p3-linear .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / none), color(display-p3-linear .5 .6 .7))"), "color(display-p3-linear 0.3 0.4 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / none), color(display-p3-linear .5 .6 .7 / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / none), color(display-p3-linear .5 .6 .7 / 0.5))"), "color(display-p3-linear 0.3 0.4 0.5 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / none), color(display-p3-linear .5 .6 .7 / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / none), color(display-p3-linear .5 .6 .7 / none))"), "color(display-p3-linear 0.3 0.4 0.5 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / 25%) 0%, color(display-p3-linear 0.5 none none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / 25%) 0%, color(display-p3-linear 0.5 none none / none))"), "color(display-p3-linear 0.5 0.2 0.3 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / 25%) 0%, color(display-p3-linear none 0.5 none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / 25%) 0%, color(display-p3-linear none 0.5 none / none))"), "color(display-p3-linear 0.1 0.5 0.3 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / 25%) 0%, color(display-p3-linear none none 0.5 / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / 25%) 0%, color(display-p3-linear none none 0.5 / none))"), "color(display-p3-linear 0.1 0.2 0.5 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / 25%) 0%, color(display-p3-linear 0.5 0.5 none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / 25%) 0%, color(display-p3-linear 0.5 0.5 none / none))"), "color(display-p3-linear 0.5 0.5 0.3 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / 25%) 0%, color(display-p3-linear none none none / 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / 25%) 0%, color(display-p3-linear none none none / 50%))"), "color(display-p3-linear 0.1 0.2 0.3 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / 25%) 0%, color(display-p3-linear 0.5 none none / 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / 25%) 0%, color(display-p3-linear 0.5 none none / 50%))"), "color(display-p3-linear 0.5 0.2 0.3 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3) 0%, color(display-p3-linear .5 .6 .7) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3) 0%, color(display-p3-linear .5 .6 .7) 0%)"), "color(display-p3-linear 0.3 0.4 0.5 / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / .4) 0%, color(display-p3-linear .5 .6 .7 / .8) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear .1 .2 .3 / .4) 0%, color(display-p3-linear .5 .6 .7 / .8) 0%)"), "color(display-p3-linear 0.366667 0.466667 0.566667 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in display-p3-linear, color(display-p3-linear none .2 .3) 0%, color(display-p3-linear none .6 .7) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in display-p3-linear, color(display-p3-linear none .2 .3) 0%, color(display-p3-linear none .6 .7) 0%)"), "color(display-p3-linear none 0.4 0.5 / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3), color(a98-rgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3), color(a98-rgb .5 .6 .7))"), "color(a98-rgb 0.3 0.4 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3) 25%, color(a98-rgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3) 25%, color(a98-rgb .5 .6 .7))"), "color(a98-rgb 0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in a98-rgb, 25% color(a98-rgb .1 .2 .3), color(a98-rgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, 25% color(a98-rgb .1 .2 .3), color(a98-rgb .5 .6 .7))"), "color(a98-rgb 0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3), color(a98-rgb .5 .6 .7) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3), color(a98-rgb .5 .6 .7) 25%)"), "color(a98-rgb 0.2 0.3 0.4)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3), 25% color(a98-rgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3), 25% color(a98-rgb .5 .6 .7))"), "color(a98-rgb 0.2 0.3 0.4)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3) 25%, color(a98-rgb .5 .6 .7) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3) 25%, color(a98-rgb .5 .6 .7) 75%)"), "color(a98-rgb 0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3) 30%, color(a98-rgb .5 .6 .7) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3) 30%, color(a98-rgb .5 .6 .7) 90%)"), "color(a98-rgb 0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3) 12.5%, color(a98-rgb .5 .6 .7) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3) 12.5%, color(a98-rgb .5 .6 .7) 37.5%)"), "color(a98-rgb 0.4 0.5 0.6 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3) 0%, color(a98-rgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3) 0%, color(a98-rgb .5 .6 .7))"), "color(a98-rgb 0.5 0.6 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / .5), color(a98-rgb .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / .5), color(a98-rgb .5 .6 .7 / .8))"), "color(a98-rgb 0.3461539 0.4461539 0.5461539 / 0.65)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / .4) 25%, color(a98-rgb .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / .4) 25%, color(a98-rgb .5 .6 .7 / .8))"), "color(a98-rgb 0.44285715 0.54285717 0.64285713 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in a98-rgb, 25% color(a98-rgb .1 .2 .3 / .4), color(a98-rgb .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, 25% color(a98-rgb .1 .2 .3 / .4), color(a98-rgb .5 .6 .7 / .8))"), "color(a98-rgb 0.44285715 0.54285717 0.64285713 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / .4), color(a98-rgb .5 .6 .7 / .8) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / .4), color(a98-rgb .5 .6 .7 / .8) 25%)"), "color(a98-rgb 0.26000002 0.36 0.46 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / .4), 25% color(a98-rgb .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / .4), 25% color(a98-rgb .5 .6 .7 / .8))"), "color(a98-rgb 0.26000002 0.36 0.46 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / .4) 25%, color(a98-rgb .5 .6 .7 / .8) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / .4) 25%, color(a98-rgb .5 .6 .7 / .8) 75%)"), "color(a98-rgb 0.44285715 0.54285717 0.64285713 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / .4) 30%, color(a98-rgb .5 .6 .7 / .8) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / .4) 30%, color(a98-rgb .5 .6 .7 / .8) 90%)"), "color(a98-rgb 0.44285715 0.54285717 0.64285713 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / .4) 12.5%, color(a98-rgb .5 .6 .7 / .8) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / .4) 12.5%, color(a98-rgb .5 .6 .7 / .8) 37.5%)"), "color(a98-rgb 0.44285715 0.54285717 0.64285713 / 0.35)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / .4) 0%, color(a98-rgb .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / .4) 0%, color(a98-rgb .5 .6 .7 / .8))"), "color(a98-rgb 0.5 0.6 0.7 / 0.8)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in a98-rgb, transparent, color(a98-rgb 0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, transparent, color(a98-rgb 0.3 0.4 0.5))"), "color(a98-rgb 0.3 0.4 0.5 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in a98-rgb, transparent 10%, color(a98-rgb 0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, transparent 10%, color(a98-rgb 0.3 0.4 0.5))"), "color(a98-rgb 0.3 0.4 0.5 / 0.9)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in a98-rgb, color(a98-rgb 0.1 0.2 0.3 / 0), color(a98-rgb 0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb 0.1 0.2 0.3 / 0), color(a98-rgb 0.3 0.4 0.5))"), "color(a98-rgb 0.3 0.4 0.5 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in a98-rgb, color(a98-rgb 0.1 0.2 0.3 / 0) 10%, color(a98-rgb 0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb 0.1 0.2 0.3 / 0) 10%, color(a98-rgb 0.3 0.4 0.5))"), "color(a98-rgb 0.3 0.4 0.5 / 0.9)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in a98-rgb, color(a98-rgb 1 1 1), color(a98-rgb 0 0 1))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb 1 1 1), color(a98-rgb 0 0 1))"), "color(a98-rgb 0.5 0.5 1)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in a98-rgb, color(a98-rgb 1 1 1) 10%, color(a98-rgb 0 0 1))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb 1 1 1) 10%, color(a98-rgb 0 0 1))"), "color(a98-rgb 0.1 0.1 1)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in a98-rgb, color(a98-rgb 2 3 4 / 5), color(a98-rgb 4 6 8 / 10))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb 2 3 4 / 5), color(a98-rgb 4 6 8 / 10))"), "color(a98-rgb 3 4.5 6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in a98-rgb, color(a98-rgb -2 -3 -4), color(a98-rgb -4 -6 -8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb -2 -3 -4), color(a98-rgb -4 -6 -8))"), "color(a98-rgb -3 -4.5 -6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in a98-rgb, color(a98-rgb -2 -3 -4 / -5), color(a98-rgb -4 -6 -8 / -10))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb -2 -3 -4 / -5), color(a98-rgb -4 -6 -8 / -10))"), "color(a98-rgb 0 0 0 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in a98-rgb, color(a98-rgb none none none), color(a98-rgb none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb none none none), color(a98-rgb none none none))"), "color(a98-rgb none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in a98-rgb, color(a98-rgb none none none), color(a98-rgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb none none none), color(a98-rgb .5 .6 .7))"), "color(a98-rgb 0.5 0.6 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3), color(a98-rgb none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3), color(a98-rgb none none none))"), "color(a98-rgb 0.1 0.2 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 none), color(a98-rgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 none), color(a98-rgb .5 .6 .7))"), "color(a98-rgb 0.3 0.4 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3), color(a98-rgb .5 .6 none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3), color(a98-rgb .5 .6 none))"), "color(a98-rgb 0.3 0.4 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in a98-rgb, color(a98-rgb none .2 .3), color(a98-rgb .5 none .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb none .2 .3), color(a98-rgb .5 none .7))"), "color(a98-rgb 0.5 0.2 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / none), color(a98-rgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / none), color(a98-rgb .5 .6 .7))"), "color(a98-rgb 0.3 0.4 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / none), color(a98-rgb .5 .6 .7 / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / none), color(a98-rgb .5 .6 .7 / 0.5))"), "color(a98-rgb 0.3 0.4 0.5 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / none), color(a98-rgb .5 .6 .7 / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / none), color(a98-rgb .5 .6 .7 / none))"), "color(a98-rgb 0.3 0.4 0.5 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / 25%) 0%, color(a98-rgb 0.5 none none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / 25%) 0%, color(a98-rgb 0.5 none none / none))"), "color(a98-rgb 0.5 0.2 0.3 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / 25%) 0%, color(a98-rgb none 0.5 none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / 25%) 0%, color(a98-rgb none 0.5 none / none))"), "color(a98-rgb 0.1 0.5 0.3 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / 25%) 0%, color(a98-rgb none none 0.5 / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / 25%) 0%, color(a98-rgb none none 0.5 / none))"), "color(a98-rgb 0.1 0.2 0.5 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / 25%) 0%, color(a98-rgb 0.5 0.5 none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / 25%) 0%, color(a98-rgb 0.5 0.5 none / none))"), "color(a98-rgb 0.5 0.5 0.3 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / 25%) 0%, color(a98-rgb none none none / 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / 25%) 0%, color(a98-rgb none none none / 50%))"), "color(a98-rgb 0.1 0.2 0.3 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / 25%) 0%, color(a98-rgb 0.5 none none / 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / 25%) 0%, color(a98-rgb 0.5 none none / 50%))"), "color(a98-rgb 0.5 0.2 0.3 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3) 0%, color(a98-rgb .5 .6 .7) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3) 0%, color(a98-rgb .5 .6 .7) 0%)"), "color(a98-rgb 0.3 0.4 0.5 / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / .4) 0%, color(a98-rgb .5 .6 .7 / .8) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb .1 .2 .3 / .4) 0%, color(a98-rgb .5 .6 .7 / .8) 0%)"), "color(a98-rgb 0.366667 0.466667 0.566667 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in a98-rgb, color(a98-rgb none .2 .3) 0%, color(a98-rgb none .6 .7) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in a98-rgb, color(a98-rgb none .2 .3) 0%, color(a98-rgb none .6 .7) 0%)"), "color(a98-rgb none 0.4 0.5 / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3), color(prophoto-rgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3), color(prophoto-rgb .5 .6 .7))"), "color(prophoto-rgb 0.3 0.4 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3) 25%, color(prophoto-rgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3) 25%, color(prophoto-rgb .5 .6 .7))"), "color(prophoto-rgb 0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, 25% color(prophoto-rgb .1 .2 .3), color(prophoto-rgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, 25% color(prophoto-rgb .1 .2 .3), color(prophoto-rgb .5 .6 .7))"), "color(prophoto-rgb 0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3), color(prophoto-rgb .5 .6 .7) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3), color(prophoto-rgb .5 .6 .7) 25%)"), "color(prophoto-rgb 0.2 0.3 0.4)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3), 25% color(prophoto-rgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3), 25% color(prophoto-rgb .5 .6 .7))"), "color(prophoto-rgb 0.2 0.3 0.4)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3) 25%, color(prophoto-rgb .5 .6 .7) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3) 25%, color(prophoto-rgb .5 .6 .7) 75%)"), "color(prophoto-rgb 0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3) 30%, color(prophoto-rgb .5 .6 .7) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3) 30%, color(prophoto-rgb .5 .6 .7) 90%)"), "color(prophoto-rgb 0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3) 12.5%, color(prophoto-rgb .5 .6 .7) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3) 12.5%, color(prophoto-rgb .5 .6 .7) 37.5%)"), "color(prophoto-rgb 0.4 0.5 0.6 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3) 0%, color(prophoto-rgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3) 0%, color(prophoto-rgb .5 .6 .7))"), "color(prophoto-rgb 0.5 0.6 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / .5), color(prophoto-rgb .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / .5), color(prophoto-rgb .5 .6 .7 / .8))"), "color(prophoto-rgb 0.3461539 0.4461539 0.5461539 / 0.65)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / .4) 25%, color(prophoto-rgb .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / .4) 25%, color(prophoto-rgb .5 .6 .7 / .8))"), "color(prophoto-rgb 0.44285715 0.54285717 0.64285713 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, 25% color(prophoto-rgb .1 .2 .3 / .4), color(prophoto-rgb .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, 25% color(prophoto-rgb .1 .2 .3 / .4), color(prophoto-rgb .5 .6 .7 / .8))"), "color(prophoto-rgb 0.44285715 0.54285717 0.64285713 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / .4), color(prophoto-rgb .5 .6 .7 / .8) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / .4), color(prophoto-rgb .5 .6 .7 / .8) 25%)"), "color(prophoto-rgb 0.26000002 0.36 0.46 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / .4), 25% color(prophoto-rgb .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / .4), 25% color(prophoto-rgb .5 .6 .7 / .8))"), "color(prophoto-rgb 0.26000002 0.36 0.46 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / .4) 25%, color(prophoto-rgb .5 .6 .7 / .8) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / .4) 25%, color(prophoto-rgb .5 .6 .7 / .8) 75%)"), "color(prophoto-rgb 0.44285715 0.54285717 0.64285713 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / .4) 30%, color(prophoto-rgb .5 .6 .7 / .8) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / .4) 30%, color(prophoto-rgb .5 .6 .7 / .8) 90%)"), "color(prophoto-rgb 0.44285715 0.54285717 0.64285713 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / .4) 12.5%, color(prophoto-rgb .5 .6 .7 / .8) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / .4) 12.5%, color(prophoto-rgb .5 .6 .7 / .8) 37.5%)"), "color(prophoto-rgb 0.44285715 0.54285717 0.64285713 / 0.35)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / .4) 0%, color(prophoto-rgb .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / .4) 0%, color(prophoto-rgb .5 .6 .7 / .8))"), "color(prophoto-rgb 0.5 0.6 0.7 / 0.8)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, transparent, color(prophoto-rgb 0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, transparent, color(prophoto-rgb 0.3 0.4 0.5))"), "color(prophoto-rgb 0.3 0.4 0.5 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, transparent 10%, color(prophoto-rgb 0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, transparent 10%, color(prophoto-rgb 0.3 0.4 0.5))"), "color(prophoto-rgb 0.3 0.4 0.5 / 0.9)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, color(prophoto-rgb 0.1 0.2 0.3 / 0), color(prophoto-rgb 0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb 0.1 0.2 0.3 / 0), color(prophoto-rgb 0.3 0.4 0.5))"), "color(prophoto-rgb 0.3 0.4 0.5 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, color(prophoto-rgb 0.1 0.2 0.3 / 0) 10%, color(prophoto-rgb 0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb 0.1 0.2 0.3 / 0) 10%, color(prophoto-rgb 0.3 0.4 0.5))"), "color(prophoto-rgb 0.3 0.4 0.5 / 0.9)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, color(prophoto-rgb 1 1 1), color(prophoto-rgb 0 0 1))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb 1 1 1), color(prophoto-rgb 0 0 1))"), "color(prophoto-rgb 0.5 0.5 1)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, color(prophoto-rgb 1 1 1) 10%, color(prophoto-rgb 0 0 1))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb 1 1 1) 10%, color(prophoto-rgb 0 0 1))"), "color(prophoto-rgb 0.1 0.1 1)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, color(prophoto-rgb 2 3 4 / 5), color(prophoto-rgb 4 6 8 / 10))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb 2 3 4 / 5), color(prophoto-rgb 4 6 8 / 10))"), "color(prophoto-rgb 3 4.5 6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, color(prophoto-rgb -2 -3 -4), color(prophoto-rgb -4 -6 -8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb -2 -3 -4), color(prophoto-rgb -4 -6 -8))"), "color(prophoto-rgb -3 -4.5 -6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, color(prophoto-rgb -2 -3 -4 / -5), color(prophoto-rgb -4 -6 -8 / -10))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb -2 -3 -4 / -5), color(prophoto-rgb -4 -6 -8 / -10))"), "color(prophoto-rgb 0 0 0 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, color(prophoto-rgb none none none), color(prophoto-rgb none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb none none none), color(prophoto-rgb none none none))"), "color(prophoto-rgb none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, color(prophoto-rgb none none none), color(prophoto-rgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb none none none), color(prophoto-rgb .5 .6 .7))"), "color(prophoto-rgb 0.5 0.6 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3), color(prophoto-rgb none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3), color(prophoto-rgb none none none))"), "color(prophoto-rgb 0.1 0.2 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 none), color(prophoto-rgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 none), color(prophoto-rgb .5 .6 .7))"), "color(prophoto-rgb 0.3 0.4 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3), color(prophoto-rgb .5 .6 none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3), color(prophoto-rgb .5 .6 none))"), "color(prophoto-rgb 0.3 0.4 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, color(prophoto-rgb none .2 .3), color(prophoto-rgb .5 none .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb none .2 .3), color(prophoto-rgb .5 none .7))"), "color(prophoto-rgb 0.5 0.2 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / none), color(prophoto-rgb .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / none), color(prophoto-rgb .5 .6 .7))"), "color(prophoto-rgb 0.3 0.4 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / none), color(prophoto-rgb .5 .6 .7 / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / none), color(prophoto-rgb .5 .6 .7 / 0.5))"), "color(prophoto-rgb 0.3 0.4 0.5 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / none), color(prophoto-rgb .5 .6 .7 / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / none), color(prophoto-rgb .5 .6 .7 / none))"), "color(prophoto-rgb 0.3 0.4 0.5 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / 25%) 0%, color(prophoto-rgb 0.5 none none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / 25%) 0%, color(prophoto-rgb 0.5 none none / none))"), "color(prophoto-rgb 0.5 0.2 0.3 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / 25%) 0%, color(prophoto-rgb none 0.5 none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / 25%) 0%, color(prophoto-rgb none 0.5 none / none))"), "color(prophoto-rgb 0.1 0.5 0.3 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / 25%) 0%, color(prophoto-rgb none none 0.5 / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / 25%) 0%, color(prophoto-rgb none none 0.5 / none))"), "color(prophoto-rgb 0.1 0.2 0.5 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / 25%) 0%, color(prophoto-rgb 0.5 0.5 none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / 25%) 0%, color(prophoto-rgb 0.5 0.5 none / none))"), "color(prophoto-rgb 0.5 0.5 0.3 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / 25%) 0%, color(prophoto-rgb none none none / 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / 25%) 0%, color(prophoto-rgb none none none / 50%))"), "color(prophoto-rgb 0.1 0.2 0.3 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / 25%) 0%, color(prophoto-rgb 0.5 none none / 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / 25%) 0%, color(prophoto-rgb 0.5 none none / 50%))"), "color(prophoto-rgb 0.5 0.2 0.3 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3) 0%, color(prophoto-rgb .5 .6 .7) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3) 0%, color(prophoto-rgb .5 .6 .7) 0%)"), "color(prophoto-rgb 0.3 0.4 0.5 / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / .4) 0%, color(prophoto-rgb .5 .6 .7 / .8) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb .1 .2 .3 / .4) 0%, color(prophoto-rgb .5 .6 .7 / .8) 0%)"), "color(prophoto-rgb 0.366667 0.466667 0.566667 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in prophoto-rgb, color(prophoto-rgb none .2 .3) 0%, color(prophoto-rgb none .6 .7) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in prophoto-rgb, color(prophoto-rgb none .2 .3) 0%, color(prophoto-rgb none .6 .7) 0%)"), "color(prophoto-rgb none 0.4 0.5 / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in rec2020, color(rec2020 .1 .2 .3), color(rec2020 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3), color(rec2020 .5 .6 .7))"), "color(rec2020 0.3 0.4 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in rec2020, color(rec2020 .1 .2 .3) 25%, color(rec2020 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3) 25%, color(rec2020 .5 .6 .7))"), "color(rec2020 0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in rec2020, 25% color(rec2020 .1 .2 .3), color(rec2020 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, 25% color(rec2020 .1 .2 .3), color(rec2020 .5 .6 .7))"), "color(rec2020 0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in rec2020, color(rec2020 .1 .2 .3), color(rec2020 .5 .6 .7) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3), color(rec2020 .5 .6 .7) 25%)"), "color(rec2020 0.2 0.3 0.4)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in rec2020, color(rec2020 .1 .2 .3), 25% color(rec2020 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3), 25% color(rec2020 .5 .6 .7))"), "color(rec2020 0.2 0.3 0.4)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in rec2020, color(rec2020 .1 .2 .3) 25%, color(rec2020 .5 .6 .7) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3) 25%, color(rec2020 .5 .6 .7) 75%)"), "color(rec2020 0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in rec2020, color(rec2020 .1 .2 .3) 30%, color(rec2020 .5 .6 .7) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3) 30%, color(rec2020 .5 .6 .7) 90%)"), "color(rec2020 0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in rec2020, color(rec2020 .1 .2 .3) 12.5%, color(rec2020 .5 .6 .7) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3) 12.5%, color(rec2020 .5 .6 .7) 37.5%)"), "color(rec2020 0.4 0.5 0.6 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in rec2020, color(rec2020 .1 .2 .3) 0%, color(rec2020 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3) 0%, color(rec2020 .5 .6 .7))"), "color(rec2020 0.5 0.6 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in rec2020, color(rec2020 .1 .2 .3 / .5), color(rec2020 .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3 / .5), color(rec2020 .5 .6 .7 / .8))"), "color(rec2020 0.3461539 0.4461539 0.5461539 / 0.65)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in rec2020, color(rec2020 .1 .2 .3 / .4) 25%, color(rec2020 .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3 / .4) 25%, color(rec2020 .5 .6 .7 / .8))"), "color(rec2020 0.44285715 0.54285717 0.64285713 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in rec2020, 25% color(rec2020 .1 .2 .3 / .4), color(rec2020 .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, 25% color(rec2020 .1 .2 .3 / .4), color(rec2020 .5 .6 .7 / .8))"), "color(rec2020 0.44285715 0.54285717 0.64285713 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in rec2020, color(rec2020 .1 .2 .3 / .4), color(rec2020 .5 .6 .7 / .8) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3 / .4), color(rec2020 .5 .6 .7 / .8) 25%)"), "color(rec2020 0.26000002 0.36 0.46 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in rec2020, color(rec2020 .1 .2 .3 / .4), 25% color(rec2020 .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3 / .4), 25% color(rec2020 .5 .6 .7 / .8))"), "color(rec2020 0.26000002 0.36 0.46 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in rec2020, color(rec2020 .1 .2 .3 / .4) 25%, color(rec2020 .5 .6 .7 / .8) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3 / .4) 25%, color(rec2020 .5 .6 .7 / .8) 75%)"), "color(rec2020 0.44285715 0.54285717 0.64285713 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in rec2020, color(rec2020 .1 .2 .3 / .4) 30%, color(rec2020 .5 .6 .7 / .8) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3 / .4) 30%, color(rec2020 .5 .6 .7 / .8) 90%)"), "color(rec2020 0.44285715 0.54285717 0.64285713 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in rec2020, color(rec2020 .1 .2 .3 / .4) 12.5%, color(rec2020 .5 .6 .7 / .8) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3 / .4) 12.5%, color(rec2020 .5 .6 .7 / .8) 37.5%)"), "color(rec2020 0.44285715 0.54285717 0.64285713 / 0.35)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in rec2020, color(rec2020 .1 .2 .3 / .4) 0%, color(rec2020 .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3 / .4) 0%, color(rec2020 .5 .6 .7 / .8))"), "color(rec2020 0.5 0.6 0.7 / 0.8)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in rec2020, transparent, color(rec2020 0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, transparent, color(rec2020 0.3 0.4 0.5))"), "color(rec2020 0.3 0.4 0.5 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in rec2020, transparent 10%, color(rec2020 0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, transparent 10%, color(rec2020 0.3 0.4 0.5))"), "color(rec2020 0.3 0.4 0.5 / 0.9)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in rec2020, color(rec2020 0.1 0.2 0.3 / 0), color(rec2020 0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 0.1 0.2 0.3 / 0), color(rec2020 0.3 0.4 0.5))"), "color(rec2020 0.3 0.4 0.5 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in rec2020, color(rec2020 0.1 0.2 0.3 / 0) 10%, color(rec2020 0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 0.1 0.2 0.3 / 0) 10%, color(rec2020 0.3 0.4 0.5))"), "color(rec2020 0.3 0.4 0.5 / 0.9)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in rec2020, color(rec2020 1 1 1), color(rec2020 0 0 1))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 1 1 1), color(rec2020 0 0 1))"), "color(rec2020 0.5 0.5 1)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in rec2020, color(rec2020 1 1 1) 10%, color(rec2020 0 0 1))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 1 1 1) 10%, color(rec2020 0 0 1))"), "color(rec2020 0.1 0.1 1)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in rec2020, color(rec2020 2 3 4 / 5), color(rec2020 4 6 8 / 10))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 2 3 4 / 5), color(rec2020 4 6 8 / 10))"), "color(rec2020 3 4.5 6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in rec2020, color(rec2020 -2 -3 -4), color(rec2020 -4 -6 -8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 -2 -3 -4), color(rec2020 -4 -6 -8))"), "color(rec2020 -3 -4.5 -6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in rec2020, color(rec2020 -2 -3 -4 / -5), color(rec2020 -4 -6 -8 / -10))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 -2 -3 -4 / -5), color(rec2020 -4 -6 -8 / -10))"), "color(rec2020 0 0 0 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in rec2020, color(rec2020 none none none), color(rec2020 none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 none none none), color(rec2020 none none none))"), "color(rec2020 none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in rec2020, color(rec2020 none none none), color(rec2020 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 none none none), color(rec2020 .5 .6 .7))"), "color(rec2020 0.5 0.6 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in rec2020, color(rec2020 .1 .2 .3), color(rec2020 none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3), color(rec2020 none none none))"), "color(rec2020 0.1 0.2 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in rec2020, color(rec2020 .1 .2 none), color(rec2020 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 none), color(rec2020 .5 .6 .7))"), "color(rec2020 0.3 0.4 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in rec2020, color(rec2020 .1 .2 .3), color(rec2020 .5 .6 none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3), color(rec2020 .5 .6 none))"), "color(rec2020 0.3 0.4 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in rec2020, color(rec2020 none .2 .3), color(rec2020 .5 none .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 none .2 .3), color(rec2020 .5 none .7))"), "color(rec2020 0.5 0.2 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in rec2020, color(rec2020 .1 .2 .3 / none), color(rec2020 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3 / none), color(rec2020 .5 .6 .7))"), "color(rec2020 0.3 0.4 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in rec2020, color(rec2020 .1 .2 .3 / none), color(rec2020 .5 .6 .7 / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3 / none), color(rec2020 .5 .6 .7 / 0.5))"), "color(rec2020 0.3 0.4 0.5 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in rec2020, color(rec2020 .1 .2 .3 / none), color(rec2020 .5 .6 .7 / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3 / none), color(rec2020 .5 .6 .7 / none))"), "color(rec2020 0.3 0.4 0.5 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in rec2020, color(rec2020 .1 .2 .3 / 25%) 0%, color(rec2020 0.5 none none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3 / 25%) 0%, color(rec2020 0.5 none none / none))"), "color(rec2020 0.5 0.2 0.3 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in rec2020, color(rec2020 .1 .2 .3 / 25%) 0%, color(rec2020 none 0.5 none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3 / 25%) 0%, color(rec2020 none 0.5 none / none))"), "color(rec2020 0.1 0.5 0.3 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in rec2020, color(rec2020 .1 .2 .3 / 25%) 0%, color(rec2020 none none 0.5 / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3 / 25%) 0%, color(rec2020 none none 0.5 / none))"), "color(rec2020 0.1 0.2 0.5 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in rec2020, color(rec2020 .1 .2 .3 / 25%) 0%, color(rec2020 0.5 0.5 none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3 / 25%) 0%, color(rec2020 0.5 0.5 none / none))"), "color(rec2020 0.5 0.5 0.3 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in rec2020, color(rec2020 .1 .2 .3 / 25%) 0%, color(rec2020 none none none / 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3 / 25%) 0%, color(rec2020 none none none / 50%))"), "color(rec2020 0.1 0.2 0.3 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in rec2020, color(rec2020 .1 .2 .3 / 25%) 0%, color(rec2020 0.5 none none / 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3 / 25%) 0%, color(rec2020 0.5 none none / 50%))"), "color(rec2020 0.5 0.2 0.3 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in rec2020, color(rec2020 .1 .2 .3) 0%, color(rec2020 .5 .6 .7) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3) 0%, color(rec2020 .5 .6 .7) 0%)"), "color(rec2020 0.3 0.4 0.5 / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in rec2020, color(rec2020 .1 .2 .3 / .4) 0%, color(rec2020 .5 .6 .7 / .8) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 .1 .2 .3 / .4) 0%, color(rec2020 .5 .6 .7 / .8) 0%)"), "color(rec2020 0.366667 0.466667 0.566667 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in rec2020, color(rec2020 none .2 .3) 0%, color(rec2020 none .6 .7) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in rec2020, color(rec2020 none .2 .3) 0%, color(rec2020 none .6 .7) 0%)"), "color(rec2020 none 0.4 0.5 / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz, color(xyz .1 .2 .3), color(xyz .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3), color(xyz .5 .6 .7))"), "color(xyz-d65 0.3 0.4 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz, color(xyz .1 .2 .3) 25%, color(xyz .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3) 25%, color(xyz .5 .6 .7))"), "color(xyz-d65 0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz, 25% color(xyz .1 .2 .3), color(xyz .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, 25% color(xyz .1 .2 .3), color(xyz .5 .6 .7))"), "color(xyz-d65 0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz, color(xyz .1 .2 .3), color(xyz .5 .6 .7) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3), color(xyz .5 .6 .7) 25%)"), "color(xyz-d65 0.2 0.3 0.4)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz, color(xyz .1 .2 .3), 25% color(xyz .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3), 25% color(xyz .5 .6 .7))"), "color(xyz-d65 0.2 0.3 0.4)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz, color(xyz .1 .2 .3) 25%, color(xyz .5 .6 .7) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3) 25%, color(xyz .5 .6 .7) 75%)"), "color(xyz-d65 0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz, color(xyz .1 .2 .3) 30%, color(xyz .5 .6 .7) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3) 30%, color(xyz .5 .6 .7) 90%)"), "color(xyz-d65 0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz, color(xyz .1 .2 .3) 12.5%, color(xyz .5 .6 .7) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3) 12.5%, color(xyz .5 .6 .7) 37.5%)"), "color(xyz-d65 0.4 0.5 0.6 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz, color(xyz .1 .2 .3) 0%, color(xyz .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3) 0%, color(xyz .5 .6 .7))"), "color(xyz-d65 0.5 0.6 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz, color(xyz .1 .2 .3 / .5), color(xyz .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3 / .5), color(xyz .5 .6 .7 / .8))"), "color(xyz-d65 0.3461539 0.4461539 0.5461539 / 0.65)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz, color(xyz .1 .2 .3 / .4) 25%, color(xyz .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3 / .4) 25%, color(xyz .5 .6 .7 / .8))"), "color(xyz-d65 0.44285715 0.54285717 0.64285713 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz, 25% color(xyz .1 .2 .3 / .4), color(xyz .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, 25% color(xyz .1 .2 .3 / .4), color(xyz .5 .6 .7 / .8))"), "color(xyz-d65 0.44285715 0.54285717 0.64285713 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz, color(xyz .1 .2 .3 / .4), color(xyz .5 .6 .7 / .8) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3 / .4), color(xyz .5 .6 .7 / .8) 25%)"), "color(xyz-d65 0.26000002 0.36 0.46 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz, color(xyz .1 .2 .3 / .4), 25% color(xyz .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3 / .4), 25% color(xyz .5 .6 .7 / .8))"), "color(xyz-d65 0.26000002 0.36 0.46 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz, color(xyz .1 .2 .3 / .4) 25%, color(xyz .5 .6 .7 / .8) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3 / .4) 25%, color(xyz .5 .6 .7 / .8) 75%)"), "color(xyz-d65 0.44285715 0.54285717 0.64285713 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz, color(xyz .1 .2 .3 / .4) 30%, color(xyz .5 .6 .7 / .8) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3 / .4) 30%, color(xyz .5 .6 .7 / .8) 90%)"), "color(xyz-d65 0.44285715 0.54285717 0.64285713 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz, color(xyz .1 .2 .3 / .4) 12.5%, color(xyz .5 .6 .7 / .8) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3 / .4) 12.5%, color(xyz .5 .6 .7 / .8) 37.5%)"), "color(xyz-d65 0.44285715 0.54285717 0.64285713 / 0.35)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz, color(xyz .1 .2 .3 / .4) 0%, color(xyz .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3 / .4) 0%, color(xyz .5 .6 .7 / .8))"), "color(xyz-d65 0.5 0.6 0.7 / 0.8)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz, transparent, color(xyz 0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, transparent, color(xyz 0.3 0.4 0.5))"), "color(xyz-d65 0.3 0.4 0.5 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz, transparent 10%, color(xyz 0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, transparent 10%, color(xyz 0.3 0.4 0.5))"), "color(xyz-d65 0.3 0.4 0.5 / 0.9)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz, color(xyz 0.1 0.2 0.3 / 0), color(xyz 0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz 0.1 0.2 0.3 / 0), color(xyz 0.3 0.4 0.5))"), "color(xyz-d65 0.3 0.4 0.5 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz, color(xyz 0.1 0.2 0.3 / 0) 10%, color(xyz 0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz 0.1 0.2 0.3 / 0) 10%, color(xyz 0.3 0.4 0.5))"), "color(xyz-d65 0.3 0.4 0.5 / 0.9)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz, color(xyz 1 1 1), color(xyz 0 0 1))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz 1 1 1), color(xyz 0 0 1))"), "color(xyz-d65 0.5 0.5 1)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz, color(xyz 1 1 1) 10%, color(xyz 0 0 1))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz 1 1 1) 10%, color(xyz 0 0 1))"), "color(xyz-d65 0.1 0.1 1)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz, color(xyz 2 3 4 / 5), color(xyz 4 6 8 / 10))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz 2 3 4 / 5), color(xyz 4 6 8 / 10))"), "color(xyz-d65 3 4.5 6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz, color(xyz -2 -3 -4), color(xyz -4 -6 -8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz -2 -3 -4), color(xyz -4 -6 -8))"), "color(xyz-d65 -3 -4.5 -6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz, color(xyz -2 -3 -4 / -5), color(xyz -4 -6 -8 / -10))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz -2 -3 -4 / -5), color(xyz -4 -6 -8 / -10))"), "color(xyz-d65 0 0 0 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz, color(xyz none none none), color(xyz none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz none none none), color(xyz none none none))"), "color(xyz-d65 none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz, color(xyz none none none), color(xyz .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz none none none), color(xyz .5 .6 .7))"), "color(xyz-d65 0.5 0.6 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz, color(xyz .1 .2 .3), color(xyz none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3), color(xyz none none none))"), "color(xyz-d65 0.1 0.2 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz, color(xyz .1 .2 none), color(xyz .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 none), color(xyz .5 .6 .7))"), "color(xyz-d65 0.3 0.4 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz, color(xyz .1 .2 .3), color(xyz .5 .6 none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3), color(xyz .5 .6 none))"), "color(xyz-d65 0.3 0.4 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz, color(xyz none .2 .3), color(xyz .5 none .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz none .2 .3), color(xyz .5 none .7))"), "color(xyz-d65 0.5 0.2 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz, color(xyz .1 .2 .3 / none), color(xyz .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3 / none), color(xyz .5 .6 .7))"), "color(xyz-d65 0.3 0.4 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz, color(xyz .1 .2 .3 / none), color(xyz .5 .6 .7 / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3 / none), color(xyz .5 .6 .7 / 0.5))"), "color(xyz-d65 0.3 0.4 0.5 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz, color(xyz .1 .2 .3 / none), color(xyz .5 .6 .7 / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3 / none), color(xyz .5 .6 .7 / none))"), "color(xyz-d65 0.3 0.4 0.5 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz, color(xyz .1 .2 .3 / 25%) 0%, color(xyz 0.5 none none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3 / 25%) 0%, color(xyz 0.5 none none / none))"), "color(xyz-d65 0.5 0.2 0.3 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz, color(xyz .1 .2 .3 / 25%) 0%, color(xyz none 0.5 none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3 / 25%) 0%, color(xyz none 0.5 none / none))"), "color(xyz-d65 0.1 0.5 0.3 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz, color(xyz .1 .2 .3 / 25%) 0%, color(xyz none none 0.5 / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3 / 25%) 0%, color(xyz none none 0.5 / none))"), "color(xyz-d65 0.1 0.2 0.5 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz, color(xyz .1 .2 .3 / 25%) 0%, color(xyz 0.5 0.5 none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3 / 25%) 0%, color(xyz 0.5 0.5 none / none))"), "color(xyz-d65 0.5 0.5 0.3 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz, color(xyz .1 .2 .3 / 25%) 0%, color(xyz none none none / 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3 / 25%) 0%, color(xyz none none none / 50%))"), "color(xyz-d65 0.1 0.2 0.3 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz, color(xyz .1 .2 .3 / 25%) 0%, color(xyz 0.5 none none / 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3 / 25%) 0%, color(xyz 0.5 none none / 50%))"), "color(xyz-d65 0.5 0.2 0.3 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz, color(xyz .1 .2 .3) 0%, color(xyz .5 .6 .7) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3) 0%, color(xyz .5 .6 .7) 0%)"), "color(xyz-d65 0.3 0.4 0.5 / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz, color(xyz .1 .2 .3 / .4) 0%, color(xyz .5 .6 .7 / .8) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz .1 .2 .3 / .4) 0%, color(xyz .5 .6 .7 / .8) 0%)"), "color(xyz-d65 0.366667 0.466667 0.566667 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz, color(xyz none .2 .3) 0%, color(xyz none .6 .7) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz, color(xyz none .2 .3) 0%, color(xyz none .6 .7) 0%)"), "color(xyz-d65 none 0.4 0.5 / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3), color(xyz-d50 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3), color(xyz-d50 .5 .6 .7))"), "color(xyz-d50 0.3 0.4 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3) 25%, color(xyz-d50 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3) 25%, color(xyz-d50 .5 .6 .7))"), "color(xyz-d50 0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d50, 25% color(xyz-d50 .1 .2 .3), color(xyz-d50 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, 25% color(xyz-d50 .1 .2 .3), color(xyz-d50 .5 .6 .7))"), "color(xyz-d50 0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3), color(xyz-d50 .5 .6 .7) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3), color(xyz-d50 .5 .6 .7) 25%)"), "color(xyz-d50 0.2 0.3 0.4)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3), 25% color(xyz-d50 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3), 25% color(xyz-d50 .5 .6 .7))"), "color(xyz-d50 0.2 0.3 0.4)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3) 25%, color(xyz-d50 .5 .6 .7) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3) 25%, color(xyz-d50 .5 .6 .7) 75%)"), "color(xyz-d50 0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3) 30%, color(xyz-d50 .5 .6 .7) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3) 30%, color(xyz-d50 .5 .6 .7) 90%)"), "color(xyz-d50 0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3) 12.5%, color(xyz-d50 .5 .6 .7) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3) 12.5%, color(xyz-d50 .5 .6 .7) 37.5%)"), "color(xyz-d50 0.4 0.5 0.6 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3) 0%, color(xyz-d50 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3) 0%, color(xyz-d50 .5 .6 .7))"), "color(xyz-d50 0.5 0.6 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / .5), color(xyz-d50 .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / .5), color(xyz-d50 .5 .6 .7 / .8))"), "color(xyz-d50 0.3461539 0.4461539 0.5461539 / 0.65)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / .4) 25%, color(xyz-d50 .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / .4) 25%, color(xyz-d50 .5 .6 .7 / .8))"), "color(xyz-d50 0.44285715 0.54285717 0.64285713 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d50, 25% color(xyz-d50 .1 .2 .3 / .4), color(xyz-d50 .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, 25% color(xyz-d50 .1 .2 .3 / .4), color(xyz-d50 .5 .6 .7 / .8))"), "color(xyz-d50 0.44285715 0.54285717 0.64285713 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / .4), color(xyz-d50 .5 .6 .7 / .8) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / .4), color(xyz-d50 .5 .6 .7 / .8) 25%)"), "color(xyz-d50 0.26000002 0.36 0.46 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / .4), 25% color(xyz-d50 .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / .4), 25% color(xyz-d50 .5 .6 .7 / .8))"), "color(xyz-d50 0.26000002 0.36 0.46 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / .4) 25%, color(xyz-d50 .5 .6 .7 / .8) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / .4) 25%, color(xyz-d50 .5 .6 .7 / .8) 75%)"), "color(xyz-d50 0.44285715 0.54285717 0.64285713 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / .4) 30%, color(xyz-d50 .5 .6 .7 / .8) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / .4) 30%, color(xyz-d50 .5 .6 .7 / .8) 90%)"), "color(xyz-d50 0.44285715 0.54285717 0.64285713 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / .4) 12.5%, color(xyz-d50 .5 .6 .7 / .8) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / .4) 12.5%, color(xyz-d50 .5 .6 .7 / .8) 37.5%)"), "color(xyz-d50 0.44285715 0.54285717 0.64285713 / 0.35)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / .4) 0%, color(xyz-d50 .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / .4) 0%, color(xyz-d50 .5 .6 .7 / .8))"), "color(xyz-d50 0.5 0.6 0.7 / 0.8)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d50, transparent, color(xyz-d50 0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, transparent, color(xyz-d50 0.3 0.4 0.5))"), "color(xyz-d50 0.3 0.4 0.5 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d50, transparent 10%, color(xyz-d50 0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, transparent 10%, color(xyz-d50 0.3 0.4 0.5))"), "color(xyz-d50 0.3 0.4 0.5 / 0.9)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d50, color(xyz-d50 0.1 0.2 0.3 / 0), color(xyz-d50 0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 0.1 0.2 0.3 / 0), color(xyz-d50 0.3 0.4 0.5))"), "color(xyz-d50 0.3 0.4 0.5 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d50, color(xyz-d50 0.1 0.2 0.3 / 0) 10%, color(xyz-d50 0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 0.1 0.2 0.3 / 0) 10%, color(xyz-d50 0.3 0.4 0.5))"), "color(xyz-d50 0.3 0.4 0.5 / 0.9)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d50, color(xyz-d50 1 1 1), color(xyz-d50 0 0 1))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 1 1 1), color(xyz-d50 0 0 1))"), "color(xyz-d50 0.5 0.5 1)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d50, color(xyz-d50 1 1 1) 10%, color(xyz-d50 0 0 1))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 1 1 1) 10%, color(xyz-d50 0 0 1))"), "color(xyz-d50 0.1 0.1 1)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d50, color(xyz-d50 2 3 4 / 5), color(xyz-d50 4 6 8 / 10))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 2 3 4 / 5), color(xyz-d50 4 6 8 / 10))"), "color(xyz-d50 3 4.5 6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d50, color(xyz-d50 -2 -3 -4), color(xyz-d50 -4 -6 -8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 -2 -3 -4), color(xyz-d50 -4 -6 -8))"), "color(xyz-d50 -3 -4.5 -6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d50, color(xyz-d50 -2 -3 -4 / -5), color(xyz-d50 -4 -6 -8 / -10))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 -2 -3 -4 / -5), color(xyz-d50 -4 -6 -8 / -10))"), "color(xyz-d50 0 0 0 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz-d50, color(xyz-d50 none none none), color(xyz-d50 none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 none none none), color(xyz-d50 none none none))"), "color(xyz-d50 none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz-d50, color(xyz-d50 none none none), color(xyz-d50 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 none none none), color(xyz-d50 .5 .6 .7))"), "color(xyz-d50 0.5 0.6 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3), color(xyz-d50 none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3), color(xyz-d50 none none none))"), "color(xyz-d50 0.1 0.2 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 none), color(xyz-d50 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 none), color(xyz-d50 .5 .6 .7))"), "color(xyz-d50 0.3 0.4 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3), color(xyz-d50 .5 .6 none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3), color(xyz-d50 .5 .6 none))"), "color(xyz-d50 0.3 0.4 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz-d50, color(xyz-d50 none .2 .3), color(xyz-d50 .5 none .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 none .2 .3), color(xyz-d50 .5 none .7))"), "color(xyz-d50 0.5 0.2 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / none), color(xyz-d50 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / none), color(xyz-d50 .5 .6 .7))"), "color(xyz-d50 0.3 0.4 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / none), color(xyz-d50 .5 .6 .7 / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / none), color(xyz-d50 .5 .6 .7 / 0.5))"), "color(xyz-d50 0.3 0.4 0.5 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / none), color(xyz-d50 .5 .6 .7 / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / none), color(xyz-d50 .5 .6 .7 / none))"), "color(xyz-d50 0.3 0.4 0.5 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / 25%) 0%, color(xyz-d50 0.5 none none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / 25%) 0%, color(xyz-d50 0.5 none none / none))"), "color(xyz-d50 0.5 0.2 0.3 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / 25%) 0%, color(xyz-d50 none 0.5 none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / 25%) 0%, color(xyz-d50 none 0.5 none / none))"), "color(xyz-d50 0.1 0.5 0.3 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / 25%) 0%, color(xyz-d50 none none 0.5 / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / 25%) 0%, color(xyz-d50 none none 0.5 / none))"), "color(xyz-d50 0.1 0.2 0.5 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / 25%) 0%, color(xyz-d50 0.5 0.5 none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / 25%) 0%, color(xyz-d50 0.5 0.5 none / none))"), "color(xyz-d50 0.5 0.5 0.3 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / 25%) 0%, color(xyz-d50 none none none / 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / 25%) 0%, color(xyz-d50 none none none / 50%))"), "color(xyz-d50 0.1 0.2 0.3 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / 25%) 0%, color(xyz-d50 0.5 none none / 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / 25%) 0%, color(xyz-d50 0.5 none none / 50%))"), "color(xyz-d50 0.5 0.2 0.3 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3) 0%, color(xyz-d50 .5 .6 .7) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3) 0%, color(xyz-d50 .5 .6 .7) 0%)"), "color(xyz-d50 0.3 0.4 0.5 / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / .4) 0%, color(xyz-d50 .5 .6 .7 / .8) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 .1 .2 .3 / .4) 0%, color(xyz-d50 .5 .6 .7 / .8) 0%)"), "color(xyz-d50 0.366667 0.466667 0.566667 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz-d50, color(xyz-d50 none .2 .3) 0%, color(xyz-d50 none .6 .7) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d50, color(xyz-d50 none .2 .3) 0%, color(xyz-d50 none .6 .7) 0%)"), "color(xyz-d50 none 0.4 0.5 / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3), color(xyz-d65 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3), color(xyz-d65 .5 .6 .7))"), "color(xyz-d65 0.3 0.4 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3) 25%, color(xyz-d65 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3) 25%, color(xyz-d65 .5 .6 .7))"), "color(xyz-d65 0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d65, 25% color(xyz-d65 .1 .2 .3), color(xyz-d65 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, 25% color(xyz-d65 .1 .2 .3), color(xyz-d65 .5 .6 .7))"), "color(xyz-d65 0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3), color(xyz-d65 .5 .6 .7) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3), color(xyz-d65 .5 .6 .7) 25%)"), "color(xyz-d65 0.2 0.3 0.4)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3), 25% color(xyz-d65 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3), 25% color(xyz-d65 .5 .6 .7))"), "color(xyz-d65 0.2 0.3 0.4)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3) 25%, color(xyz-d65 .5 .6 .7) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3) 25%, color(xyz-d65 .5 .6 .7) 75%)"), "color(xyz-d65 0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3) 30%, color(xyz-d65 .5 .6 .7) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3) 30%, color(xyz-d65 .5 .6 .7) 90%)"), "color(xyz-d65 0.4 0.5 0.6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3) 12.5%, color(xyz-d65 .5 .6 .7) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3) 12.5%, color(xyz-d65 .5 .6 .7) 37.5%)"), "color(xyz-d65 0.4 0.5 0.6 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3) 0%, color(xyz-d65 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3) 0%, color(xyz-d65 .5 .6 .7))"), "color(xyz-d65 0.5 0.6 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / .5), color(xyz-d65 .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / .5), color(xyz-d65 .5 .6 .7 / .8))"), "color(xyz-d65 0.3461539 0.4461539 0.5461539 / 0.65)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / .4) 25%, color(xyz-d65 .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / .4) 25%, color(xyz-d65 .5 .6 .7 / .8))"), "color(xyz-d65 0.44285715 0.54285717 0.64285713 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d65, 25% color(xyz-d65 .1 .2 .3 / .4), color(xyz-d65 .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, 25% color(xyz-d65 .1 .2 .3 / .4), color(xyz-d65 .5 .6 .7 / .8))"), "color(xyz-d65 0.44285715 0.54285717 0.64285713 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / .4), color(xyz-d65 .5 .6 .7 / .8) 25%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / .4), color(xyz-d65 .5 .6 .7 / .8) 25%)"), "color(xyz-d65 0.26000002 0.36 0.46 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / .4), 25% color(xyz-d65 .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / .4), 25% color(xyz-d65 .5 .6 .7 / .8))"), "color(xyz-d65 0.26000002 0.36 0.46 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / .4) 25%, color(xyz-d65 .5 .6 .7 / .8) 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / .4) 25%, color(xyz-d65 .5 .6 .7 / .8) 75%)"), "color(xyz-d65 0.44285715 0.54285717 0.64285713 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / .4) 30%, color(xyz-d65 .5 .6 .7 / .8) 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / .4) 30%, color(xyz-d65 .5 .6 .7 / .8) 90%)"), "color(xyz-d65 0.44285715 0.54285717 0.64285713 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / .4) 12.5%, color(xyz-d65 .5 .6 .7 / .8) 37.5%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / .4) 12.5%, color(xyz-d65 .5 .6 .7 / .8) 37.5%)"), "color(xyz-d65 0.44285715 0.54285717 0.64285713 / 0.35)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / .4) 0%, color(xyz-d65 .5 .6 .7 / .8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / .4) 0%, color(xyz-d65 .5 .6 .7 / .8))"), "color(xyz-d65 0.5 0.6 0.7 / 0.8)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d65, transparent, color(xyz-d65 0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, transparent, color(xyz-d65 0.3 0.4 0.5))"), "color(xyz-d65 0.3 0.4 0.5 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d65, transparent 10%, color(xyz-d65 0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, transparent 10%, color(xyz-d65 0.3 0.4 0.5))"), "color(xyz-d65 0.3 0.4 0.5 / 0.9)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3 / 0), color(xyz-d65 0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3 / 0), color(xyz-d65 0.3 0.4 0.5))"), "color(xyz-d65 0.3 0.4 0.5 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3 / 0) 10%, color(xyz-d65 0.3 0.4 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 0.1 0.2 0.3 / 0) 10%, color(xyz-d65 0.3 0.4 0.5))"), "color(xyz-d65 0.3 0.4 0.5 / 0.9)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d65, color(xyz-d65 1 1 1), color(xyz-d65 0 0 1))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 1 1 1), color(xyz-d65 0 0 1))"), "color(xyz-d65 0.5 0.5 1)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d65, color(xyz-d65 1 1 1) 10%, color(xyz-d65 0 0 1))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 1 1 1) 10%, color(xyz-d65 0 0 1))"), "color(xyz-d65 0.1 0.1 1)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d65, color(xyz-d65 2 3 4 / 5), color(xyz-d65 4 6 8 / 10))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 2 3 4 / 5), color(xyz-d65 4 6 8 / 10))"), "color(xyz-d65 3 4.5 6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d65, color(xyz-d65 -2 -3 -4), color(xyz-d65 -4 -6 -8))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 -2 -3 -4), color(xyz-d65 -4 -6 -8))"), "color(xyz-d65 -3 -4.5 -6)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d65, color(xyz-d65 -2 -3 -4 / -5), color(xyz-d65 -4 -6 -8 / -10))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 -2 -3 -4 / -5), color(xyz-d65 -4 -6 -8 / -10))"), "color(xyz-d65 0 0 0 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz-d65, color(xyz-d65 none none none), color(xyz-d65 none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 none none none), color(xyz-d65 none none none))"), "color(xyz-d65 none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz-d65, color(xyz-d65 none none none), color(xyz-d65 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 none none none), color(xyz-d65 .5 .6 .7))"), "color(xyz-d65 0.5 0.6 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3), color(xyz-d65 none none none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3), color(xyz-d65 none none none))"), "color(xyz-d65 0.1 0.2 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 none), color(xyz-d65 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 none), color(xyz-d65 .5 .6 .7))"), "color(xyz-d65 0.3 0.4 0.7)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3), color(xyz-d65 .5 .6 none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3), color(xyz-d65 .5 .6 none))"), "color(xyz-d65 0.3 0.4 0.3)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz-d65, color(xyz-d65 none .2 .3), color(xyz-d65 .5 none .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 none .2 .3), color(xyz-d65 .5 none .7))"), "color(xyz-d65 0.5 0.2 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / none), color(xyz-d65 .5 .6 .7))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / none), color(xyz-d65 .5 .6 .7))"), "color(xyz-d65 0.3 0.4 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / none), color(xyz-d65 .5 .6 .7 / 0.5))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / none), color(xyz-d65 .5 .6 .7 / 0.5))"), "color(xyz-d65 0.3 0.4 0.5 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / none), color(xyz-d65 .5 .6 .7 / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / none), color(xyz-d65 .5 .6 .7 / none))"), "color(xyz-d65 0.3 0.4 0.5 / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / 25%) 0%, color(xyz-d65 0.5 none none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / 25%) 0%, color(xyz-d65 0.5 none none / none))"), "color(xyz-d65 0.5 0.2 0.3 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / 25%) 0%, color(xyz-d65 none 0.5 none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / 25%) 0%, color(xyz-d65 none 0.5 none / none))"), "color(xyz-d65 0.1 0.5 0.3 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / 25%) 0%, color(xyz-d65 none none 0.5 / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / 25%) 0%, color(xyz-d65 none none 0.5 / none))"), "color(xyz-d65 0.1 0.2 0.5 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / 25%) 0%, color(xyz-d65 0.5 0.5 none / none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / 25%) 0%, color(xyz-d65 0.5 0.5 none / none))"), "color(xyz-d65 0.5 0.5 0.3 / 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / 25%) 0%, color(xyz-d65 none none none / 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / 25%) 0%, color(xyz-d65 none none none / 50%))"), "color(xyz-d65 0.1 0.2 0.3 / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / 25%) 0%, color(xyz-d65 0.5 none none / 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / 25%) 0%, color(xyz-d65 0.5 none none / 50%))"), "color(xyz-d65 0.5 0.2 0.3 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3) 0%, color(xyz-d65 .5 .6 .7) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3) 0%, color(xyz-d65 .5 .6 .7) 0%)"), "color(xyz-d65 0.3 0.4 0.5 / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / .4) 0%, color(xyz-d65 .5 .6 .7 / .8) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 .1 .2 .3 / .4) 0%, color(xyz-d65 .5 .6 .7 / .8) 0%)"), "color(xyz-d65 0.366667 0.466667 0.566667 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in xyz-d65, color(xyz-d65 none .2 .3) 0%, color(xyz-d65 none .6 .7) 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in xyz-d65, color(xyz-d65 none .2 .3) 0%, color(xyz-d65 none .6 .7) 0%)"), "color(xyz-d65 none 0.4 0.5 / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, red 50%,       blue 50%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 50%,       blue 50%)"), "color(srgb 0.5 0 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, red 10%,       blue 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 10%,       blue 90%)"), "color(srgb 0.1 0 0.9)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, red 50%,       blue 40%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 50%,       blue 40%)"), "color(srgb 0.555556 0 0.444444 / 0.9)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, red 40%,       blue 50%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 40%,       blue 50%)"), "color(srgb 0.444444 0 0.555556 / 0.9)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, red 30%,       blue 40%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 30%,       blue 40%)"), "color(srgb 0.428571 0 0.571429 / 0.7)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, red 75%,       blue 75%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 75%,       blue 75%)"), "color(srgb 0.5 0 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, red 0%,        blue 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 0%,        blue 0%)"), "color(srgb 0.5 0 0.5 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb, red calc(0%),  blue calc(0%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red calc(0%),  blue calc(0%))"), "color(srgb 0.5 0 0.5 / 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb, red calc(10%), blue 50%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red calc(10%), blue 50%)"), "color(srgb 0.166667 0 0.833333 / 0.6)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb, red 50%,       blue calc(10%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 50%,       blue calc(10%))"), "color(srgb 0.833333 0 0.166667 / 0.6)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb, red calc(10%), blue calc(90%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red calc(10%), blue calc(90%))"), "color(srgb 0.1 0 0.9)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb, red calc(10%), blue calc(80%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red calc(10%), blue calc(80%))"), "color(srgb 0.111111 0 0.888889 / 0.9)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, red 50%,       blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 50%,       blue)"), "color(srgb 0.5 0 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, red 10%,       blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 10%,       blue)"), "color(srgb 0.1 0 0.9)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb, red calc(50%), blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red calc(50%), blue)"), "color(srgb 0.5 0 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb, red calc(10%), blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red calc(10%), blue)"), "color(srgb 0.1 0 0.9)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, red,           blue 50%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red,           blue 50%)"), "color(srgb 0.5 0 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, red,           blue 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red,           blue 90%)"), "color(srgb 0.1 0 0.9)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb, red,           blue calc(50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red,           blue calc(50%))"), "color(srgb 0.5 0 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb, red,           blue calc(90%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red,           blue calc(90%))"), "color(srgb 0.1 0 0.9)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, red,           blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red,           blue)"), "color(srgb 0.5 0 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb, red calc(50% + (sign(100em - 1px) * 10%)), blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red calc(50% + (sign(100em - 1px) * 10%)), blue)"), "color(srgb 0.6 0 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb, red calc(10% * sibling-index()), blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red calc(10% * sibling-index()), blue)"), "color(srgb 0.1 0 0.9)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(0 100% 100%), blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(0 100% 100%), blue)"), "color(srgb 1 0.5 1)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hwb(0 50.0 50.0), blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hwb(0 50.0 50.0), blue)"), "color(srgb 0.25 0.25 0.75)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, lch(100% 0 0), blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, lch(100% 0 0), blue)"), "color(srgb 0.625 0.625 0.875)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, oklch(100% 0 0), blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, oklch(100% 0 0), blue)"), "color(srgb 0.625 0.625 0.875)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hsl(0 100% 100%), blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hsl(0 100% 100%), blue)"), "color(srgb 0.5 0.5 1)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(0 50.0 50.0), blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(0 50.0 50.0), blue)"), "color(srgb 0.75 0.25 0.75)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, lch(100% 0 0), blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, lch(100% 0 0), blue)"), "color(srgb 0.5 0.5 1)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, oklch(100% 0 0), blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, oklch(100% 0 0), blue)"), "color(srgb 0.5 0.5 1)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, hsl(0 100% 100%), blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, hsl(0 100% 100%), blue)"), "lch(64.784 65.6 301.364)", 0.001);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, hwb(0 50.0 50.0), blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, hwb(0 50.0 50.0), blue)"), "lch(41.4786 65.6 301.364)", 0.001);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(100% 0 0), blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(100% 0 0), blue)"), "lch(64.784 65.6 330.682)", 0.001);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, oklch(100% 0 0), blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, oklch(100% 0 0), blue)"), "lch(64.784 65.6 301.364)", 0.001);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, hsl(0 100% 100%), blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, hsl(0 100% 100%), blue)"), "oklch(0.726 0.1566 264.052)", 0.001);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, hwb(0 50.0 50.0), blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, hwb(0 50.0 50.0), blue)"), "oklch(0.525 0.1566 264.052)", 0.001);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, lch(100% 0 0), blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, lch(100% 0 0), blue)"), "oklch(0.726 0.1566 264.052)", 0.001);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(100% 0 0), blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(100% 0 0), blue)"), "oklch(0.726 0.15661 312.026)", 0.001);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hsl, color-mix(in hsl longer hue, hsl(none 50% 50%), hsl(none 50% 50%)), hsl(180deg 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, color-mix(in hsl longer hue, hsl(none 50% 50%), hsl(none 50% 50%)), hsl(180deg 50% 50%))"), "color(srgb 0.25 0.75 0.75)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, color-mix(in lch longer hue, hsl(50deg 0% 50%), hsl(50deg 0% 50%)), lch(50% 100% 180deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, color-mix(in lch longer hue, hsl(50deg 0% 50%), hsl(50deg 0% 50%)), lch(50% 100% 180deg))"), "lch(51.69448237 75 180)", 0.001);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, oklab(0.1 none none), oklch(0.3 0.2 90deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklab(0.1 none none), oklch(0.3 0.2 90deg))"), "oklch(0.2 0.2 90)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklab, oklch(0.1 none none), oklab(0.3 0.2 0.4))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklch(0.1 none none), oklab(0.3 0.2 0.4))"), "oklab(0.2 0.2 0.4)", 0.0004);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hsl, hwb(none none none), hsl(none 0.2 0.4))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hwb(none none none), hsl(none 0.2 0.4))"), "hsl(none 0.2% 0.4%)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, hsl(none none none), hwb(none 0.2 0.4))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hsl(none none none), hwb(none 0.2 0.4))"), "hwb(none 0.2% 0.4%)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, oklab(0.1 none 0.3), oklch(0.3 0.2 0deg))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklab(0.1 none 0.3), oklch(0.3 0.2 0deg))"), "oklch(0.2 0.25 45)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklab, oklch(0.1 0.3 none), oklab(0.3 0.2 0.4))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklab, oklch(0.1 0.3 none), oklab(0.3 0.2 0.4))"), "oklab(0.2 0.25 0.2)", 0.0004);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hsl, hwb(none 40% none), hsl(none 0.2 0.4))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hwb(none 40% none), hsl(none 0.2 0.4))"), "hsl(none 50.1% 35.2%)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, hsl(none none 20%), hwb(none 0.2 0.4))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hsl(none none 20%), hwb(none 0.2 0.4))"), "hwb(none 10.1% 40.2%)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, red)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red)"), "color(srgb 1 0 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, red 50%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 50%)"), "color(srgb 1 0 0 / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, red, green, blue)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red, green, blue)"), "color(srgb 0.333333 0.16732 0.333333)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, red 50%, green 30%, blue 20%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 50%, green 30%, blue 20%)"), "color(srgb 0.5 0.150588 0.2)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, red 30%, green 60%, blue 90%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 30%, green 60%, blue 90%)"), "color(srgb 0.166667 0.16732 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, red 60%, green, blue 50%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 60%, green, blue 50%)"), "color(srgb 0.545455 0 0.454545)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, red 60%, green, white, blue 50%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 60%, green, white, blue 50%)"), "color(srgb 0.545455 0 0.454545)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb, red calc(60%), green, blue 50%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red calc(60%), green, blue 50%)"), "color(srgb 0.545455 0 0.454545)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb, red calc(60%), green, white, blue 50%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red calc(60%), green, white, blue 50%)"), "color(srgb 0.545455 0 0.454545)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, red 60%, green, blue 40%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 60%, green, blue 40%)"), "color(srgb 0.6 0 0.4)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in srgb, red calc(60%), green, blue 40%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red calc(60%), green, blue 40%)"), "color(srgb 0.6 0 0.4)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, red, green, blue, white)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red, green, blue, white)"), "color(srgb 0.5 0.37549 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, red 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 0%)"), "color(srgb 1 0 0 / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, red 0%, green 0%, blue 0%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 0%, green 0%, blue 0%)"), "color(srgb 0.25 0.12549 0.5 / 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, red 0%, green 0%, blue 100%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 0%, green 0%, blue 100%)"), "color(srgb 0 0 1)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in srgb, red 0%, green 0%, blue 50%)", () => {
    assertFuzzyColor(assert, resolve("color-mix(in srgb, red 0%, green 0%, blue 50%)"), "color(srgb 0 0 1 / 0.5)", FUZZY_EPSILON);
  });
});
