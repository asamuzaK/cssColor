/**
 * Auto-generated from WPT css-color/parsing
 */
import { assert, describe, it } from 'vitest';
import { resolve } from '../../../src/index.js';
import { assertFuzzyColor, FUZZY_EPSILON } from '../../resource/helper.mjs';

describe('WPT: color-computed-rgb.html', () => {
  it.skip("[fuzzy_test_computed_color] rgb(none none none)", () => {
    assertFuzzyColor(assert, resolve("rgb(none none none)"), "color(srgb none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(none none none / none)", () => {
    assertFuzzyColor(assert, resolve("rgb(none none none / none)"), "color(srgb none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(128 none none)", () => {
    assertFuzzyColor(assert, resolve("rgb(128 none none)"), "color(srgb 0.501961 none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(128 none none / none)", () => {
    assertFuzzyColor(assert, resolve("rgb(128 none none / none)"), "color(srgb 0.501961 none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(none none none / .5)", () => {
    assertFuzzyColor(assert, resolve("rgb(none none none / .5)"), "color(srgb none none none / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(20% none none)", () => {
    assertFuzzyColor(assert, resolve("rgb(20% none none)"), "color(srgb 0.2 none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(20% none none / none)", () => {
    assertFuzzyColor(assert, resolve("rgb(20% none none / none)"), "color(srgb 0.2 none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(none none none / 50%)", () => {
    assertFuzzyColor(assert, resolve("rgb(none none none / 50%)"), "color(srgb none none none / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgba(none none none)", () => {
    assertFuzzyColor(assert, resolve("rgba(none none none)"), "color(srgb none none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgba(none none none / none)", () => {
    assertFuzzyColor(assert, resolve("rgba(none none none / none)"), "color(srgb none none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgba(128 none none)", () => {
    assertFuzzyColor(assert, resolve("rgba(128 none none)"), "color(srgb 0.501961 none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgba(128 none none / none)", () => {
    assertFuzzyColor(assert, resolve("rgba(128 none none / none)"), "color(srgb 0.501961 none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgba(none none none / .5)", () => {
    assertFuzzyColor(assert, resolve("rgba(none none none / .5)"), "color(srgb none none none / 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgba(20% none none)", () => {
    assertFuzzyColor(assert, resolve("rgba(20% none none)"), "color(srgb 0.2 none none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgba(20% none none / none)", () => {
    assertFuzzyColor(assert, resolve("rgba(20% none none / none)"), "color(srgb 0.2 none none / none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgba(none none none / 50%)", () => {
    assertFuzzyColor(assert, resolve("rgba(none none none / 50%)"), "color(srgb none none none / 0.5)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] rgb(00, 51, 102)", () => {
    assertFuzzyColor(assert, resolve("rgb(00, 51, 102)"), "rgb(0, 51, 102)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] r\\gb(00, 51, 102)", () => {
    assertFuzzyColor(assert, resolve("r\\gb(00, 51, 102)"), "rgb(0, 51, 102)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] r\\67 b(00, 51, 102)", () => {
    assertFuzzyColor(assert, resolve("r\\67 b(00, 51, 102)"), "rgb(0, 51, 102)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] RGB(153, 204, 255)", () => {
    assertFuzzyColor(assert, resolve("RGB(153, 204, 255)"), "rgb(153, 204, 255)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] rgB(0, 0, 0)", () => {
    assertFuzzyColor(assert, resolve("rgB(0, 0, 0)"), "rgb(0, 0, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] rgB(0, 51, 255)", () => {
    assertFuzzyColor(assert, resolve("rgB(0, 51, 255)"), "rgb(0, 51, 255)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] rgb(0,51,255)", () => {
    assertFuzzyColor(assert, resolve("rgb(0,51,255)"), "rgb(0, 51, 255)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] rgb(0\t,  51 ,255)", () => {
    assertFuzzyColor(assert, resolve("rgb(0\t,  51 ,255)"), "rgb(0, 51, 255)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] rgb(/* R */0, /* G */51, /* B */255)", () => {
    assertFuzzyColor(assert, resolve("rgb(/* R */0, /* G */51, /* B */255)"), "rgb(0, 51, 255)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] rgb(-51, 306, 0)", () => {
    assertFuzzyColor(assert, resolve("rgb(-51, 306, 0)"), "rgb(0, 255, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] rgb(42%, 3%, 50%)", () => {
    assertFuzzyColor(assert, resolve("rgb(42%, 3%, 50%)"), "rgb(107, 8, 128)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] RGB(100%, 100%, 100%)", () => {
    assertFuzzyColor(assert, resolve("RGB(100%, 100%, 100%)"), "rgb(255, 255, 255)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] rgB(0%, 0%, 0%)", () => {
    assertFuzzyColor(assert, resolve("rgB(0%, 0%, 0%)"), "rgb(0, 0, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] rgB(10%, 20%, 30%)", () => {
    assertFuzzyColor(assert, resolve("rgB(10%, 20%, 30%)"), "rgb(26, 51, 77)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] rgb(10%,20%,30%)", () => {
    assertFuzzyColor(assert, resolve("rgb(10%,20%,30%)"), "rgb(26, 51, 77)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] rgb(10%\t,  20% ,30%)", () => {
    assertFuzzyColor(assert, resolve("rgb(10%\t,  20% ,30%)"), "rgb(26, 51, 77)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] rgb(/* R */ 10%, /* G */ 20%, /* B */ 30%)", () => {
    assertFuzzyColor(assert, resolve("rgb(/* R */ 10%, /* G */ 20%, /* B */ 30%)"), "rgb(26, 51, 77)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] rgb(-12%, 110%, 1400%)", () => {
    assertFuzzyColor(assert, resolve("rgb(-12%, 110%, 1400%)"), "rgb(0, 255, 255)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] rgb(0, 0, 0, 0)", () => {
    assertFuzzyColor(assert, resolve("rgb(0, 0, 0, 0)"), "rgba(0, 0, 0, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] rgb(0%, 0%, 0%, 0%)", () => {
    assertFuzzyColor(assert, resolve("rgb(0%, 0%, 0%, 0%)"), "rgba(0, 0, 0, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] rgb(0%, 0%, 0%, 0)", () => {
    assertFuzzyColor(assert, resolve("rgb(0%, 0%, 0%, 0)"), "rgba(0, 0, 0, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] rgba(0, 0, 0, 0)", () => {
    assertFuzzyColor(assert, resolve("rgba(0, 0, 0, 0)"), "rgba(0, 0, 0, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] rgba(204, 0, 102, 0.3)", () => {
    assertFuzzyColor(assert, resolve("rgba(204, 0, 102, 0.3)"), "rgba(204, 0, 102, 0.3)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] RGBA(255, 255, 255, 0)", () => {
    assertFuzzyColor(assert, resolve("RGBA(255, 255, 255, 0)"), "rgba(255, 255, 255, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] rgBA(0, 51, 255, 1)", () => {
    assertFuzzyColor(assert, resolve("rgBA(0, 51, 255, 1)"), "rgb(0, 51, 255)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] rgba(0, 51, 255, 1.1)", () => {
    assertFuzzyColor(assert, resolve("rgba(0, 51, 255, 1.1)"), "rgb(0, 51, 255)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] rgba(0, 51, 255, 37)", () => {
    assertFuzzyColor(assert, resolve("rgba(0, 51, 255, 37)"), "rgb(0, 51, 255)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] rgba(0, 51, 255, 0.42)", () => {
    assertFuzzyColor(assert, resolve("rgba(0, 51, 255, 0.42)"), "rgba(0, 51, 255, 0.42)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] rgba(0, 51, 255, 0)", () => {
    assertFuzzyColor(assert, resolve("rgba(0, 51, 255, 0)"), "rgba(0, 51, 255, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] rgba(0, 51, 255, -0.1)", () => {
    assertFuzzyColor(assert, resolve("rgba(0, 51, 255, -0.1)"), "rgba(0, 51, 255, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] rgba(0, 51, 255, -139)", () => {
    assertFuzzyColor(assert, resolve("rgba(0, 51, 255, -139)"), "rgba(0, 51, 255, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] RGBA(100%, 100%, 100%, 0)", () => {
    assertFuzzyColor(assert, resolve("RGBA(100%, 100%, 100%, 0)"), "rgba(255, 255, 255, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] rgba(42%, 3%, 50%, 0.3)", () => {
    assertFuzzyColor(assert, resolve("rgba(42%, 3%, 50%, 0.3)"), "rgba(107, 8, 128, 0.3)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] rgBA(0%, 20%, 100%, 1)", () => {
    assertFuzzyColor(assert, resolve("rgBA(0%, 20%, 100%, 1)"), "rgb(0, 51, 255)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] rgba(0%, 20%, 100%, 1.1)", () => {
    assertFuzzyColor(assert, resolve("rgba(0%, 20%, 100%, 1.1)"), "rgb(0, 51, 255)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] rgba(0%, 20%, 100%, 37)", () => {
    assertFuzzyColor(assert, resolve("rgba(0%, 20%, 100%, 37)"), "rgb(0, 51, 255)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] rgba(0%, 20%, 100%, 0.42)", () => {
    assertFuzzyColor(assert, resolve("rgba(0%, 20%, 100%, 0.42)"), "rgba(0, 51, 255, 0.42)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] rgba(0%, 20%, 100%, 0)", () => {
    assertFuzzyColor(assert, resolve("rgba(0%, 20%, 100%, 0)"), "rgba(0, 51, 255, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] rgba(0%, 20%, 100%, -0.1)", () => {
    assertFuzzyColor(assert, resolve("rgba(0%, 20%, 100%, -0.1)"), "rgba(0, 51, 255, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] rgba(0%, 20%, 100%, -139)", () => {
    assertFuzzyColor(assert, resolve("rgba(0%, 20%, 100%, -139)"), "rgba(0, 51, 255, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] rgba(255, 255, 255, 0%)", () => {
    assertFuzzyColor(assert, resolve("rgba(255, 255, 255, 0%)"), "rgba(255, 255, 255, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] rgba(0%, 0%, 0%, 0%)", () => {
    assertFuzzyColor(assert, resolve("rgba(0%, 0%, 0%, 0%)"), "rgba(0, 0, 0, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] rgba(0%, 0%, 0%)", () => {
    assertFuzzyColor(assert, resolve("rgba(0%, 0%, 0%)"), "rgb(0, 0, 0)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] rgba(0, 0, 0)", () => {
    assertFuzzyColor(assert, resolve("rgba(0, 0, 0)"), "rgb(0, 0, 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(calc(infinity), 0, 0)", () => {
    assertFuzzyColor(assert, resolve("rgb(calc(infinity), 0, 0)"), "rgb(255, 0, 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(0, calc(infinity), 0)", () => {
    assertFuzzyColor(assert, resolve("rgb(0, calc(infinity), 0)"), "rgb(0, 255, 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(0, 0, calc(infinity))", () => {
    assertFuzzyColor(assert, resolve("rgb(0, 0, calc(infinity))"), "rgb(0, 0, 255)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgba(0, 0, 0, calc(infinity))", () => {
    assertFuzzyColor(assert, resolve("rgba(0, 0, 0, calc(infinity))"), "rgb(0, 0, 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(calc(-infinity), 0, 0)", () => {
    assertFuzzyColor(assert, resolve("rgb(calc(-infinity), 0, 0)"), "rgb(0, 0, 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(0, calc(-infinity), 0)", () => {
    assertFuzzyColor(assert, resolve("rgb(0, calc(-infinity), 0)"), "rgb(0, 0, 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(0, 0, calc(-infinity))", () => {
    assertFuzzyColor(assert, resolve("rgb(0, 0, calc(-infinity))"), "rgb(0, 0, 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgba(0, 0, 0, calc(-infinity))", () => {
    assertFuzzyColor(assert, resolve("rgba(0, 0, 0, calc(-infinity))"), "rgba(0, 0, 0, 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(calc(NaN), 0, 0)", () => {
    assertFuzzyColor(assert, resolve("rgb(calc(NaN), 0, 0)"), "rgb(0, 0, 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(0, calc(NaN), 0)", () => {
    assertFuzzyColor(assert, resolve("rgb(0, calc(NaN), 0)"), "rgb(0, 0, 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(0, 0, calc(NaN))", () => {
    assertFuzzyColor(assert, resolve("rgb(0, 0, calc(NaN))"), "rgb(0, 0, 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgba(0, 0, 0, calc(NaN))", () => {
    assertFuzzyColor(assert, resolve("rgba(0, 0, 0, calc(NaN))"), "rgba(0, 0, 0, 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(calc(0 / 0), 0, 0)", () => {
    assertFuzzyColor(assert, resolve("rgb(calc(0 / 0), 0, 0)"), "rgb(0, 0, 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(0, calc(0 / 0), 0)", () => {
    assertFuzzyColor(assert, resolve("rgb(0, calc(0 / 0), 0)"), "rgb(0, 0, 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(0, 0, calc(0 / 0))", () => {
    assertFuzzyColor(assert, resolve("rgb(0, 0, calc(0 / 0))"), "rgb(0, 0, 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgba(0, 0, 0, calc(0 / 0))", () => {
    assertFuzzyColor(assert, resolve("rgba(0, 0, 0, calc(0 / 0))"), "rgba(0, 0, 0, 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(var(--high), 0, 0)", () => {
    assertFuzzyColor(assert, resolve("rgb(var(--high), 0, 0)"), "rgb(255, 0, 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(var(--negative), 64, 128)", () => {
    assertFuzzyColor(assert, resolve("rgb(var(--negative), 64, 128)"), "rgb(0, 64, 128)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(calc(50% + (sign(1em - 10px) * 10%)), 0%, 0%, 50%)", () => {
    assertFuzzyColor(assert, resolve("rgb(calc(50% + (sign(1em - 10px) * 10%)), 0%, 0%, 50%)"), "rgba(153, 0, 0, 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgba(calc(50% + (sign(1em - 10px) * 10%)), 0%, 0%, 50%)", () => {
    assertFuzzyColor(assert, resolve("rgba(calc(50% + (sign(1em - 10px) * 10%)), 0%, 0%, 50%)"), "rgba(153, 0, 0, 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(calc(50 + (sign(1em - 10px) * 10)), 0, 0, 0.5)", () => {
    assertFuzzyColor(assert, resolve("rgb(calc(50 + (sign(1em - 10px) * 10)), 0, 0, 0.5)"), "rgba(60, 0, 0, 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgba(calc(50 + (sign(1em - 10px) * 10)), 0, 0, 0.5)", () => {
    assertFuzzyColor(assert, resolve("rgba(calc(50 + (sign(1em - 10px) * 10)), 0, 0, 0.5)"), "rgba(60, 0, 0, 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(0%, 0%, 0%, calc(50% + (sign(1em - 10px) * 10%)))", () => {
    assertFuzzyColor(assert, resolve("rgb(0%, 0%, 0%, calc(50% + (sign(1em - 10px) * 10%)))"), "rgba(0, 0, 0, 0.6)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgba(0%, 0%, 0%, calc(50% + (sign(1em - 10px) * 10%)))", () => {
    assertFuzzyColor(assert, resolve("rgba(0%, 0%, 0%, calc(50% + (sign(1em - 10px) * 10%)))"), "rgba(0, 0, 0, 0.6)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(0, 0, 0, calc(0.75 + (sign(1em - 10px) * 0.1)))", () => {
    assertFuzzyColor(assert, resolve("rgb(0, 0, 0, calc(0.75 + (sign(1em - 10px) * 0.1)))"), "rgba(0, 0, 0, 0.85)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgba(0, 0, 0, calc(0.75 + (sign(1em - 10px) * 0.1)))", () => {
    assertFuzzyColor(assert, resolve("rgba(0, 0, 0, calc(0.75 + (sign(1em - 10px) * 0.1)))"), "rgba(0, 0, 0, 0.85)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(calc(50% + (sign(1em - 10px) * 10%)) 0% 0% / 50%)", () => {
    assertFuzzyColor(assert, resolve("rgb(calc(50% + (sign(1em - 10px) * 10%)) 0% 0% / 50%)"), "rgba(153, 0, 0, 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgba(calc(50% + (sign(1em - 10px) * 10%)) 0% 0% / 50%)", () => {
    assertFuzzyColor(assert, resolve("rgba(calc(50% + (sign(1em - 10px) * 10%)) 0% 0% / 50%)"), "rgba(153, 0, 0, 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(calc(50 + (sign(1em - 10px) * 10)) 0 0 / 0.5)", () => {
    assertFuzzyColor(assert, resolve("rgb(calc(50 + (sign(1em - 10px) * 10)) 0 0 / 0.5)"), "rgba(60, 0, 0, 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgba(calc(50 + (sign(1em - 10px) * 10)) 0 0 / 0.5)", () => {
    assertFuzzyColor(assert, resolve("rgba(calc(50 + (sign(1em - 10px) * 10)) 0 0 / 0.5)"), "rgba(60, 0, 0, 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(0% 0% 0% / calc(50% + (sign(1em - 10px) * 10%)))", () => {
    assertFuzzyColor(assert, resolve("rgb(0% 0% 0% / calc(50% + (sign(1em - 10px) * 10%)))"), "rgba(0, 0, 0, 0.6)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgba(0% 0% 0% / calc(50% + (sign(1em - 10px) * 10%)))", () => {
    assertFuzzyColor(assert, resolve("rgba(0% 0% 0% / calc(50% + (sign(1em - 10px) * 10%)))"), "rgba(0, 0, 0, 0.6)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgb(0 0 0 / calc(0.75 + (sign(1em - 10px) * 0.1)))", () => {
    assertFuzzyColor(assert, resolve("rgb(0 0 0 / calc(0.75 + (sign(1em - 10px) * 0.1)))"), "rgba(0, 0, 0, 0.85)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgba(0 0 0 / calc(0.75 + (sign(1em - 10px) * 0.1)))", () => {
    assertFuzzyColor(assert, resolve("rgba(0 0 0 / calc(0.75 + (sign(1em - 10px) * 0.1)))"), "rgba(0, 0, 0, 0.85)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgba(calc(50% + (sign(1em - 10px) * 10%)) 0 0% / 0.5)", () => {
    assertFuzzyColor(assert, resolve("rgba(calc(50% + (sign(1em - 10px) * 10%)) 0 0% / 0.5)"), "rgba(153, 0, 0, 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgba(0% 0 0% / calc(0.75 + (sign(1em - 10px) * 0.1)))", () => {
    assertFuzzyColor(assert, resolve("rgba(0% 0 0% / calc(0.75 + (sign(1em - 10px) * 0.1)))"), "rgba(0, 0, 0, 0.85)", FUZZY_EPSILON);
  });
  it("[test_computed_value] rgb(2.5, 3.4, 4.6)", () => {
    assert.oneOf(resolve("rgb(2.5, 3.4, 4.6)"), ["rgb(3, 3, 5)","rgb(2.5, 3.4, 4.6)"]);
  });
  it.skip("[fuzzy_test_computed_color] rgba(calc(50% + (sign(2cqw - 10px) * 10%)), 0%, 0%, 51%)", () => {
    assertFuzzyColor(assert, resolve("rgba(calc(50% + (sign(2cqw - 10px) * 10%)), 0%, 0%, 51%)"), "rgba(153, 0, 0, 0.51)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] rgba(calc(50% + (sign(2cqw - 10px) * 10%)), 0%, 0%, 52%)", () => {
    assertFuzzyColor(assert, resolve("rgba(calc(50% + (sign(2cqw - 10px) * 10%)), 0%, 0%, 52%)"), "rgba(102, 0, 0, 0.52)", FUZZY_EPSILON);
  });
});
