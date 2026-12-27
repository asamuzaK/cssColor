/**
 * Auto-generated from WPT css-color/parsing
 */
import { assert, describe, it } from 'vitest';
import { resolve } from '../../../src/index.js';
import { assertFuzzyColor, FUZZY_EPSILON } from '../../resource/helper.mjs';

describe('WPT: color-computed-powerless.html', () => {
  it.skip("[fuzzy_test_computed_color] hsl(from hsl(0 50% 50%) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(0 50% 50%) h s l)"), "color(srgb 0.75 0.25 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hsl(180 0 50%) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(180 0 50%) h s l)"), "color(srgb 0.5 0.5 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hsl(180 50% 0) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(180 50% 0) h s l)"), "color(srgb 0 0 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hsl(0 0 50%) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(0 0 50%) h s l)"), "color(srgb 0.5 0.5 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hsl(180 0 0) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(180 0 0) h s l)"), "color(srgb 0 0 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hsl(0 50% 0) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(0 50% 0) h s l)"), "color(srgb 0 0 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hsl(0 0 0) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(0 0 0) h s l)"), "color(srgb 0 0 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hsl(180 0.001% 50%) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(180 0.001% 50%) h s l)"), "color(srgb 0.5 0.5 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hsl(180 0.0011% 50%) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(180 0.0011% 50%) h s l)"), "color(srgb 0.4999945 0.5000055 0.5000055)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hsl(180 0.001% 50%) h calc(s * 1000) l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(180 0.001% 50%) h calc(s * 1000) l)"), "color(srgb 0.495 0.505 0.505)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hsl(180 0.0011% 50%) h calc(s * 1000) l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hsl(180 0.0011% 50%) h calc(s * 1000) l)"), "color(srgb 0.4945 0.5055 0.5055)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hwb(0 25% 25%) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hwb(0 25% 25%) h s l)"), "color(srgb 0.75 0.25 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hwb(180 100% 25%) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hwb(180 100% 25%) h s l)"), "hsl(none 0% 80%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hwb(180 25% 100%) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hwb(180 25% 100%) h s l)"), "hsl(none 0% 20%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hwb(0 100% 25%) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hwb(0 100% 25%) h s l)"), "hsl(none 0% 80%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hwb(180 100% 100%) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hwb(180 100% 100%) h s l)"), "hsl(none 0% 50%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hwb(0 25% 100%) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hwb(0 25% 100%) h s l)"), "hsl(none 0% 20%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hwb(0 100% 100%) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hwb(0 100% 100%) h s l)"), "hsl(none 0% 50%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hwb(180 49.999% 50%) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hwb(180 49.999% 50%) h s l)"), "hsl(none 0% 49.999%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hwb(180 49.998% 50%) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hwb(180 49.998% 50%) h s l)"), "color(srgb 0.49998 0.5 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hwb(180 49.999% 50%) h calc(s * 1000) l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hwb(180 49.999% 50%) h calc(s * 1000) l)"), "hsl(none 0% 49.999%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from hwb(180 49.998% 50%) h calc(s * 1000) l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from hwb(180 49.998% 50%) h calc(s * 1000) l)"), "color(srgb 0.48999 0.50999 0.50999)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from lch(0 20 180) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from lch(0 20 180) h s l)"), "color(srgb -0.13099833 0.05952886 -0.00460494)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from lch(20 0 180) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from lch(20 0 180) h s l)"), "hsl(none 0% 18.93757452%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from lch(20 20 0) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from lch(20 20 0) h s l)"), "color(srgb 0.2923664 0.14058899 0.19244775)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from lch(0 0 180) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from lch(0 0 180) h s l)"), "hsl(none 0% 0%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from lch(20 0 0) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from lch(20 0 0) h s l)"), "hsl(none 0% 18.93757452%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from lch(0 20 0) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from lch(0 20 0) h s l)"), "color(srgb 0.13099833 -0.05952886 0.00460494)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from lch(0 0 0) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from lch(0 0 0) h s l)"), "hsl(none 0% 0%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from lch(20 0.0015 180) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from lch(20 0.0015 180) h s l)"), "hsl(none 0% 18.93757452%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from lch(20 0.00151 180) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from lch(20 0.00151 180) h s l)"), "color(srgb 0.18936676 0.18937855 0.18937554)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from lch(20 0.0015 180) h calc(s * 1000) l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from lch(20 0.0015 180) h calc(s * 1000) l)"), "hsl(none 0% 18.93757452%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from lch(20 0.00151 180) h calc(s * 1000) l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from lch(20 0.00151 180) h calc(s * 1000) l)"), "color(srgb 0.1834779 0.19526741 0.19225556)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from oklch(0 0.2 180) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from oklch(0 0.2 180) h s l)"), "color(srgb -0.0266189 0.00845442 0.00006795)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from oklch(0.2 0 180) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from oklch(0.2 0 180) h s l)"), "hsl(none 0% 8.61042044%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from oklch(0.2 0.2 0) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from oklch(0.2 0.2 0) h s l)"), "color(srgb 0.29595438 -0.12706564 0.07183401)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from oklch(0 0 180) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from oklch(0 0 180) h s l)"), "hsl(none 0% 0%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from oklch(0.2 0 0) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from oklch(0.2 0 0) h s l)"), "hsl(none 0% 8.61042044%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from oklch(0 0.2 0) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from oklch(0 0.2 0) h s l)"), "color(srgb 0.0266189 -0.00845442 -0.00006795)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from oklch(0 0 0) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from oklch(0 0 0) h s l)"), "hsl(none 0% 0%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from oklch(0.2 0.000004 180) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from oklch(0.2 0.000004 180) h s l)"), "hsl(none 0% 8.61042044%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from oklch(0.2 0.0000041 180) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from oklch(0.2 0.0000041 180) h s l)"), "color(srgb 0.08609717 0.08610691 0.08610449)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from oklch(0.2 0.000004 180) h calc(s * 1000) l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from oklch(0.2 0.000004 180) h calc(s * 1000) l)"), "hsl(none 0% 8.61042044%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from oklch(0.2 0.0000041 180) h calc(s * 1000) l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from oklch(0.2 0.0000041 180) h calc(s * 1000) l)"), "color(srgb 0.08123521 0.09096887 0.08855551)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from rgb(0 0 0) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from rgb(0 0 0) h s l)"), "hsl(none 0% 0%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from color(display-p3 0 0 0) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from color(display-p3 0 0 0) h s l)"), "hsl(none 0% 0%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from lab(0 0 0) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from lab(0 0 0) h s l)"), "hsl(none 0% 0%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from oklab(0 0 0) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from oklab(0 0 0) h s l)"), "hsl(none 0% 0%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from color(display-p3 0.50000333 0.49999445 0.49999517) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from color(display-p3 0.50000333 0.49999445 0.49999517) h s l)"), "color(srgb 0.50000533 0.49999408 0.49999507)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from color(display-p3 0.49999645 0.50000513 0.50000531) h s l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from color(display-p3 0.49999645 0.50000513 0.50000531) h s l)"), "color(srgb 0.4999945 0.5000055 0.5000055)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from color(display-p3 0.50000333 0.49999445 0.49999517) h calc(s * 1000) l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from color(display-p3 0.50000333 0.49999445 0.49999517) h calc(s * 1000) l)"), "color(srgb 0.50562515 0.49437426 0.4953641)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hsl(from color(display-p3 0.49999645 0.50000513 0.50000531) h calc(s * 1000) l)", () => {
    assertFuzzyColor(assert, resolve("hsl(from color(display-p3 0.49999645 0.50000513 0.50000531) h calc(s * 1000) l)"), "color(srgb 0.4944997 0.50549721 0.5055003)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from hsl(180 0% 50%) display-p3 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from hsl(180 0% 50%) display-p3 r g b)"), "color(display-p3 0.5 0.5 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from hsl(180 0.001% 50%) display-p3 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from hsl(180 0.001% 50%) display-p3 r g b)"), "color(display-p3 0.5 0.5 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from hsl(180 0.0011% 50%) display-p3 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from hsl(180 0.0011% 50%) display-p3 r g b)"), "color(display-p3 0.49999645 0.50000513 0.50000531)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(0 50% 50%), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(0 50% 50%), hsl(11 33 44))"), "color(srgb 0.66505 0.31070917 0.27495)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(180 0 50%), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(180 0 50%), hsl(11 33 44))"), "color(srgb 0.4557825 0.54755 0.39245)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(180 50% 0), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(180 50% 0), hsl(11 33 44))"), "color(srgb 0.20326167 0.3113 0.1287)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(0 0 50%), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(0 0 50%), hsl(11 33 44))"), "color(srgb 0.54755 0.4066675 0.39245)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(180 0 0), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(180 0 0), hsl(11 33 44))"), "color(srgb 0.213345 0.2563 0.1837)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(0 50% 0), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(0 50% 0), hsl(11 33 44))"), "color(srgb 0.3113 0.14543833 0.1287)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(0 0 0), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(0 0 0), hsl(11 33 44))"), "color(srgb 0.2563 0.190355 0.1837)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(180 0.001% 50%), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(180 0.001% 50%), hsl(11 33 44))"), "color(srgb 0.45578207 0.54755235 0.39244765)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(180 0.0011% 50%), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(180 0.0011% 50%), hsl(11 33 44))"), "color(srgb 0.45578203 0.54755258 0.39244742)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hwb(0 25% 25%), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hwb(0 25% 25%), hsl(11 33 44))"), "color(srgb 0.66505 0.31070917 0.27495)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hwb(180 100% 25%), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hwb(180 100% 25%), hsl(11 33 44))"), "color(srgb 0.6827 0.58029 0.5573)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hwb(180 25% 100%), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hwb(180 25% 100%), hsl(11 33 44))"), "color(srgb 0.3728 0.28656 0.2672)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hwb(0 100% 25%), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hwb(0 100% 25%), hsl(11 33 44))"), "color(srgb 0.6827 0.58029 0.5573)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hwb(180 100% 100%), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hwb(180 100% 100%), hsl(11 33 44))"), "color(srgb 0.54755 0.420885 0.39245)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hwb(0 25% 100%), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hwb(0 25% 100%), hsl(11 33 44))"), "color(srgb 0.3728 0.28656 0.2672)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hwb(0 100% 100%), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hwb(0 100% 100%), hsl(11 33 44))"), "color(srgb 0.54755 0.420885 0.39245)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hwb(180 49.999% 50%), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hwb(180 49.999% 50%), hsl(11 33 44))"), "color(srgb 0.54754418 0.42088052 0.39244583)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hwb(180 49.998% 50%), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hwb(180 49.998% 50%), hsl(11 33 44))"), "color(srgb 0.45577679 0.54754888 0.39244112)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, lch(0 20 180), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, lch(0 20 180), hsl(11 33 44))"), "color(srgb 0.50491258 -0.10064731 -0.05423751)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, lch(20 0 180), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, lch(20 0 180), hsl(11 33 44))"), "color(srgb 0.36661137 0.28180299 0.26276437)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, lch(20 20 0), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, lch(20 20 0), hsl(11 33 44))"), "color(srgb 0.43993218 0.21654551 0.23423138)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, lch(0 0 180), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, lch(0 0 180), hsl(11 33 44))"), "color(srgb 0.2563 0.19701 0.1837)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, lch(20 0 0), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, lch(20 0 0), hsl(11 33 44))"), "color(srgb 0.36661137 0.28180299 0.26276437)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, lch(0 20 0), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, lch(0 20 0), hsl(11 33 44))"), "color(srgb 0.59417534 -0.11844061 -0.06382608)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, lch(0 0 0), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, lch(0 0 0), hsl(11 33 44))"), "color(srgb 0.2563 0.19701 0.1837)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, lch(20 0.0015 180), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, lch(20 0.0015 180), hsl(11 33 44))"), "color(srgb 0.36661137 0.28180299 0.26276437)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, lch(20 0.00151 180), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, lch(20 0.00151 180), hsl(11 33 44))"), "color(srgb 0.31843217 0.36661447 0.26275819)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, oklch(0 0.2 180), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, oklch(0 0.2 180), hsl(11 33 44))"), "color(srgb 0.45902161 -0.02810385 -0.01451808)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, oklch(0.2 0 180), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, oklch(0.2 0 180), hsl(11 33 44))"), "color(srgb 0.3064557 0.23556316 0.21964851)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, oklch(0.2 0.2 0), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, oklch(0.2 0.2 0), hsl(11 33 44))"), "color(srgb 0.63388622 -0.10944185 -0.00282766)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, oklch(0 0 180), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, oklch(0 0 180), hsl(11 33 44))"), "color(srgb 0.2563 0.19701 0.1837)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, oklch(0.2 0 0), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, oklch(0.2 0 0), hsl(11 33 44))"), "color(srgb 0.3064557 0.23556316 0.21964851)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, oklch(0 0.2 0), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, oklch(0 0.2 0), hsl(11 33 44))"), "color(srgb 0.47837075 -0.02928851 -0.01513007)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, oklch(0 0 0), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, oklch(0 0 0), hsl(11 33 44))"), "color(srgb 0.2563 0.19701 0.1837)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, oklch(0.2 0.000004 180), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, oklch(0.2 0.000004 180), hsl(11 33 44))"), "color(srgb 0.3064557 0.23556316 0.21964851)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, oklch(0.2 0.0000041 180), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, oklch(0.2 0.0000041 180), hsl(11 33 44))"), "color(srgb 0.26585563 0.30646187 0.21964017)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, rgb(0 0 0), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, rgb(0 0 0), hsl(11 33 44))"), "color(srgb 0.2563 0.19701 0.1837)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, color(display-p3 0 0 0), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, color(display-p3 0 0 0), hsl(11 33 44))"), "color(srgb 0.2563 0.19701 0.1837)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, lab(0 0 0), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, lab(0 0 0), hsl(11 33 44))"), "color(srgb 0.2563 0.19701 0.1837)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, oklab(0 0 0), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, oklab(0 0 0), hsl(11 33 44))"), "color(srgb 0.2563 0.19701 0.1837)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, color(display-p3 0.50000333 0.49999445 0.49999517), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, color(display-p3 0.50000333 0.49999445 0.49999517), hsl(11 33 44))"), "color(srgb 0.54755247 0.39984221 0.39244723)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, color(display-p3 0.49999645 0.50000513 0.50000531), hsl(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, color(display-p3 0.49999645 0.50000513 0.50000531), hsl(11 33 44))"), "color(srgb 0.45576023 0.54755258 0.39244741)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(0 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(0 50% 50%))"), "color(srgb 0.75 0.25 0.25)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(180 0 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(180 0 50%))"), "color(srgb 0.5 0.5 0.5)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(180 50% 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(180 50% 0))"), "color(srgb 0 0 0)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(0 0 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(0 0 50%))"), "color(srgb 0.5 0.5 0.5)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(180 0 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(180 0 0))"), "color(srgb 0 0 0)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(0 50% 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(0 50% 0))"), "color(srgb 0 0 0)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(0 0 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(0 0 0))"), "color(srgb 0 0 0)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(180 0.001% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(180 0.001% 50%))"), "color(srgb 0.5 0.5 0.5)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hsl(180 0.0011% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hsl(180 0.0011% 50%))"), "color(srgb 0.4999945 0.5000055 0.5000055)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hwb(0 25% 25%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hwb(0 25% 25%))"), "color(srgb 0.75 0.25 0.25)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hsl, hwb(180 100% 25%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hwb(180 100% 25%))"), "hsl(none 0% 80%)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hsl, hwb(180 25% 100%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hwb(180 25% 100%))"), "hsl(none 0% 20%)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hsl, hwb(0 100% 25%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hwb(0 100% 25%))"), "hsl(none 0% 80%)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hsl, hwb(180 100% 100%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hwb(180 100% 100%))"), "hsl(none 0% 50%)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hsl, hwb(0 25% 100%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hwb(0 25% 100%))"), "hsl(none 0% 20%)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hsl, hwb(0 100% 100%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hwb(0 100% 100%))"), "hsl(none 0% 50%)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hsl, hwb(180 49.999% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hwb(180 49.999% 50%))"), "hsl(none 0% 49.999%)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, hwb(180 49.998% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, hwb(180 49.998% 50%))"), "color(srgb 0.49998 0.5 0.5)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, lch(0 20 180))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, lch(0 20 180))"), "color(srgb -0.13099833 0.05952886 -0.00460494)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hsl, lch(20 0 180))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, lch(20 0 180))"), "hsl(none 0% 18.93757452%)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, lch(20 20 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, lch(20 20 0))"), "color(srgb 0.2923664 0.14058899 0.19244775)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hsl, lch(0 0 180))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, lch(0 0 180))"), "hsl(none 0% 0%)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hsl, lch(20 0 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, lch(20 0 0))"), "hsl(none 0% 18.93757452%)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, lch(0 20 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, lch(0 20 0))"), "color(srgb 0.13099833 -0.05952886 0.00460494)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hsl, lch(0 0 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, lch(0 0 0))"), "hsl(none 0% 0%)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hsl, lch(20 0.0015 180))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, lch(20 0.0015 180))"), "hsl(none 0% 18.93757452%)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, lch(20 0.00151 180))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, lch(20 0.00151 180))"), "color(srgb 0.18936676 0.18937855 0.18937554)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, oklch(0 0.2 180))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, oklch(0 0.2 180))"), "color(srgb -0.0266189 0.00845442 0.00006795)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hsl, oklch(0.2 0 180))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, oklch(0.2 0 180))"), "hsl(none 0% 8.61042044%)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, oklch(0.2 0.2 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, oklch(0.2 0.2 0))"), "color(srgb 0.29595438 -0.12706564 0.07183401)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hsl, oklch(0 0 180))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, oklch(0 0 180))"), "hsl(none 0% 0%)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hsl, oklch(0.2 0 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, oklch(0.2 0 0))"), "hsl(none 0% 8.61042044%)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, oklch(0 0.2 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, oklch(0 0.2 0))"), "color(srgb 0.0266189 -0.00845442 -0.00006795)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hsl, oklch(0 0 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, oklch(0 0 0))"), "hsl(none 0% 0%)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hsl, oklch(0.2 0.000004 180))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, oklch(0.2 0.000004 180))"), "hsl(none 0% 8.61042044%)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, oklch(0.2 0.0000041 180))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, oklch(0.2 0.0000041 180))"), "color(srgb 0.08609717 0.08610691 0.08610449)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hsl, rgb(0 0 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, rgb(0 0 0))"), "hsl(none 0% 0%)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hsl, color(display-p3 0 0 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, color(display-p3 0 0 0))"), "hsl(none 0% 0%)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hsl, lab(0 0 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, lab(0 0 0))"), "hsl(none 0% 0%)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hsl, oklab(0 0 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, oklab(0 0 0))"), "hsl(none 0% 0%)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, color(display-p3 0.50000333 0.49999445 0.49999517))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, color(display-p3 0.50000333 0.49999445 0.49999517))"), "color(srgb 0.50000533 0.49999408 0.49999507)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hsl, color(display-p3 0.49999645 0.50000513 0.50000531))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hsl, color(display-p3 0.49999645 0.50000513 0.50000531))"), "color(srgb 0.4999945 0.5000055 0.5000055)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from hsl(0 50% 50%) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hsl(0 50% 50%) h w b)"), "color(srgb 0.75 0.25 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from hsl(180 0 50%) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hsl(180 0 50%) h w b)"), "hwb(none 50% 50%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from hsl(180 50% 0) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hsl(180 50% 0) h w b)"), "hwb(none 0% 100%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from hsl(0 0 50%) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hsl(0 0 50%) h w b)"), "hwb(none 50% 50%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from hsl(180 0 0) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hsl(180 0 0) h w b)"), "hwb(none 0% 100%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from hsl(0 50% 0) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hsl(0 50% 0) h w b)"), "hwb(none 0% 100%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from hsl(0 0 0) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hsl(0 0 0) h w b)"), "hwb(none 0% 100%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from hsl(180 0.001% 50%) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hsl(180 0.001% 50%) h w b)"), "hwb(none 50% 50%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from hsl(180 0.0011% 50%) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hsl(180 0.0011% 50%) h w b)"), "color(srgb 0.4999945 0.5000055 0.5000055)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from hwb(0 25% 25%) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hwb(0 25% 25%) h w b)"), "color(srgb 0.75 0.25 0.25)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from hwb(180 100% 25%) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hwb(180 100% 25%) h w b)"), "color(srgb 0.8 0.8 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from hwb(180 25% 100%) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hwb(180 25% 100%) h w b)"), "color(srgb 0.2 0.2 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from hwb(0 100% 25%) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hwb(0 100% 25%) h w b)"), "color(srgb 0.8 0.8 0.8)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from hwb(180 100% 100%) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hwb(180 100% 100%) h w b)"), "color(srgb 0.5 0.5 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from hwb(0 25% 100%) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hwb(0 25% 100%) h w b)"), "color(srgb 0.2 0.2 0.2)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from hwb(0 100% 100%) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hwb(0 100% 100%) h w b)"), "color(srgb 0.5 0.5 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from hwb(180 99.999% 0%) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hwb(180 99.999% 0%) h w b)"), "color(srgb 0.99999 0.99999 0.99999)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from hwb(180 99.999% none) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hwb(180 99.999% none) h w b)"), "hwb(180 99.999% none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from hsl(from hwb(180 99.999% none) h s l) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hsl(from hwb(180 99.999% none) h s l) h w b)"), "hwb(none 100% 0%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from hwb(180 99.998% 0%) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hwb(180 99.998% 0%) h w b)"), "color(srgb 0.99998 1 1)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from hwb(180 0% 99.999%) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hwb(180 0% 99.999%) h w b)"), "color(srgb 0 0 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from hwb(180 none 99.999%) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hwb(180 none 99.999%) h w b)"), "hwb(180 none 99.999%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from hsl(from hwb(180 none 99.999%) h s l) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hsl(from hwb(180 none 99.999%) h s l) h w b)"), "hwb(none 0% 100%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from hwb(180 0% 99.998%) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hwb(180 0% 99.998%) h w b)"), "color(srgb 0 0.00002 0.00002)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from hwb(180 49.999% 50%) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hwb(180 49.999% 50%) h w b)"), "color(srgb 0.49999 0.49999 0.49999)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from hwb(180 49.998% 50%) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from hwb(180 49.998% 50%) h w b)"), "color(srgb 0.49998 0.5 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from lch(0 20 180) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from lch(0 20 180) h w b)"), "color(srgb -0.13099833 0.05952886 -0.00460494)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from lch(20 0 180) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from lch(20 0 180) h w b)"), "hwb(none 18.93757452% 81.06242548%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from lch(20 20 0) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from lch(20 20 0) h w b)"), "color(srgb 0.2923664 0.14058899 0.19244775)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from lch(0 0 180) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from lch(0 0 180) h w b)"), "hwb(none 0% 100%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from lch(20 0 0) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from lch(20 0 0) h w b)"), "hwb(none 18.93757452% 81.06242548%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from lch(0 20 0) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from lch(0 20 0) h w b)"), "color(srgb 0.13099833 -0.05952886 0.00460494)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from lch(0 0 0) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from lch(0 0 0) h w b)"), "hwb(none 0% 100%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from lch(20 0.0015 180) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from lch(20 0.0015 180) h w b)"), "hwb(none 18.93757452% 81.06242548%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from lch(20 0.00151 180) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from lch(20 0.00151 180) h w b)"), "color(srgb 0.18936676 0.18937855 0.18937554)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from oklch(0 0.2 180) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from oklch(0 0.2 180) h w b)"), "color(srgb -0.0266189 0.00845442 0.00006795)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from oklch(0.2 0 180) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from oklch(0.2 0 180) h w b)"), "hwb(none 8.61042044% 91.38957956%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from oklch(0.2 0.2 0) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from oklch(0.2 0.2 0) h w b)"), "color(srgb 0.29595438 -0.12706564 0.07183401)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from oklch(0 0 180) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from oklch(0 0 180) h w b)"), "hwb(none 0% 100%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from oklch(0.2 0 0) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from oklch(0.2 0 0) h w b)"), "hwb(none 8.61042044% 91.38957956%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from oklch(0 0.2 0) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from oklch(0 0.2 0) h w b)"), "color(srgb 0.0266189 -0.00845442 -0.00006795)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from oklch(0 0 0) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from oklch(0 0 0) h w b)"), "hwb(none 0% 100%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from oklch(0.8 0.000004 180) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from oklch(0.8 0.000004 180) h w b)"), "hwb(none 74.3205918% 25.6794082%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from oklch(0.8 0.0000041 180) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from oklch(0.8 0.0000041 180) h w b)"), "color(srgb 0.74319598 0.74320974 0.74320633)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from rgb(0 0 0) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from rgb(0 0 0) h w b)"), "hwb(none 0% 100%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from color(display-p3 0 0 0) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from color(display-p3 0 0 0) h w b)"), "hwb(none 0% 100%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from lab(0 0 0) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from lab(0 0 0) h w b)"), "hwb(none 0% 100%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from oklab(0 0 0) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from oklab(0 0 0) h w b)"), "hwb(none 0% 100%)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from color(display-p3 0.50000333 0.49999445 0.49999517) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from color(display-p3 0.50000333 0.49999445 0.49999517) h w b)"), "color(srgb 0.50000533 0.49999408 0.49999507)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] hwb(from color(display-p3 0.49999645 0.50000513 0.50000531) h w b)", () => {
    assertFuzzyColor(assert, resolve("hwb(from color(display-p3 0.49999645 0.50000513 0.50000531) h w b)"), "color(srgb 0.4999945 0.5000055 0.5000055)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from hwb(180 50% 50%) display-p3 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from hwb(180 50% 50%) display-p3 r g b)"), "color(display-p3 0.5 0.5 0.5)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from hwb(180 49.999% 50%) display-p3 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from hwb(180 49.999% 50%) display-p3 r g b)"), "color(display-p3 0.49999 0.49999 0.49999)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from hwb(180 49.998% 50%) display-p3 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from hwb(180 49.998% 50%) display-p3 r g b)"), "color(display-p3 0.49998355 0.49999934 0.49999966)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hsl(0 50% 50%), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hsl(0 50% 50%), hwb(11 33 44))"), "color(srgb 0.655 0.32345833 0.29)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hsl(180 0 50%), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hsl(180 0 50%), hwb(11 33 44))"), "color(srgb 0.53 0.43608333 0.415)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hsl(180 50% 0), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hsl(180 50% 0), hwb(11 33 44))"), "color(srgb 0.28 0.18608333 0.165)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hsl(0 0 50%), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hsl(0 0 50%), hwb(11 33 44))"), "color(srgb 0.53 0.43608333 0.415)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hsl(180 0 0), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hsl(180 0 0), hwb(11 33 44))"), "color(srgb 0.28 0.18608333 0.165)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hsl(0 50% 0), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hsl(0 50% 0), hwb(11 33 44))"), "color(srgb 0.28 0.18608333 0.165)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hsl(0 0 0), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hsl(0 0 0), hwb(11 33 44))"), "color(srgb 0.28 0.18608333 0.165)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hsl(180 0.001% 50%), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hsl(180 0.001% 50%), hwb(11 33 44))"), "color(srgb 0.53 0.43608333 0.415)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hsl(180 0.0011% 50%), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hsl(180 0.0011% 50%), hwb(11 33 44))"), "color(srgb 0.46195783 0.53000275 0.41499725)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(0 25% 25%), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(0 25% 25%), hwb(11 33 44))"), "color(srgb 0.655 0.32345833 0.29)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(180 100% 25%), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(180 100% 25%), hwb(11 33 44))"), "color(srgb 0.65841584 0.65841584 0.65841584)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(180 25% 100%), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(180 25% 100%), hwb(11 33 44))"), "color(srgb 0.28712871 0.28712871 0.28712871)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(0 100% 25%), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(0 100% 25%), hwb(11 33 44))"), "color(srgb 0.65841584 0.65841584 0.65841584)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(180 100% 100%), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(180 100% 100%), hwb(11 33 44))"), "color(srgb 0.4801444 0.4801444 0.4801444)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(0 25% 100%), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(0 25% 100%), hwb(11 33 44))"), "color(srgb 0.28712871 0.28712871 0.28712871)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(0 100% 100%), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(0 100% 100%), hwb(11 33 44))"), "color(srgb 0.4801444 0.4801444 0.4801444)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(180 99.999% 0%), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(180 99.999% 0%), hwb(11 33 44))"), "color(srgb 0.71195538 0.78 0.664995)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, hwb(180 99.999% none), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(180 99.999% none), hwb(11 33 44))"), "color(srgb 0.60180815 0.60180815 0.60180815)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, hsl(from hwb(180 99.999% none) h s l), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hsl(from hwb(180 99.999% none) h s l), hwb(11 33 44))"), "color(srgb 0.78 0.68608333 0.665)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(180 99.998% 0%), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(180 99.998% 0%), hwb(11 33 44))"), "color(srgb 0.71195242 0.78 0.66499)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(180 0% 99.999%), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(180 0% 99.999%), hwb(11 33 44))"), "color(srgb 0.21196037 0.280005 0.165)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, hwb(180 none 99.999%), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(180 none 99.999%), hwb(11 33 44))"), "color(srgb 0.31428721 0.31428721 0.31428721)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, hsl(from hwb(180 none 99.999%) h s l), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hsl(from hwb(180 none 99.999%) h s l), hwb(11 33 44))"), "color(srgb 0.28 0.18608333 0.165)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(180 0% 99.998%), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(180 0% 99.998%), hwb(11 33 44))"), "color(srgb 0.21196242 0.28001 0.165)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(180 49.999% 50%), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(180 49.999% 50%), hwb(11 33 44))"), "color(srgb 0.46195538 0.53 0.414995)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(180 49.998% 50%), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(180 49.998% 50%), hwb(11 33 44))"), "color(srgb 0.46195242 0.53 0.41499)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, lch(0 20 180), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, lch(0 20 180), hwb(11 33 44))"), "color(srgb 0.22074713 0.30976443 0.09950084)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, lch(20 0 180), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, lch(20 0 180), hwb(11 33 44))"), "color(srgb 0.37468787 0.28077121 0.25968787)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, lch(20 20 0), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, lch(20 20 0), hwb(11 33 44))"), "color(srgb 0.4261832 0.23529449 0.25040745)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, lch(0 0 180), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, lch(0 0 180), hwb(11 33 44))"), "color(srgb 0.28 0.18608333 0.165)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, lch(20 0 0), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, lch(20 0 0), hwb(11 33 44))"), "color(srgb 0.37468787 0.28077121 0.25968787)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, lch(0 20 0), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, lch(0 20 0), hwb(11 33 44))"), "color(srgb 0.34549916 0.13523557 0.15135007)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, lch(0 0 0), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, lch(0 0 0), hwb(11 33 44))"), "color(srgb 0.28 0.18608333 0.165)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, lch(20 0.0015 180), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, lch(20 0.0015 180), hwb(11 33 44))"), "color(srgb 0.37468787 0.28077121 0.25968787)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, lch(20 0.00151 180), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, lch(20 0.00151 180), hwb(11 33 44))"), "color(srgb 0.32133431 0.37468928 0.25968338)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, oklch(0 0.2 180), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, oklch(0 0.2 180), hwb(11 33 44))"), "color(srgb 0.22165528 0.28422721 0.15169055)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, oklch(0.2 0 180), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, oklch(0.2 0 180), hwb(11 33 44))"), "color(srgb 0.3230521 0.22913544 0.2080521)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, oklch(0.2 0.2 0), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, oklch(0.2 0.2 0), hwb(11 33 44))"), "color(srgb 0.42797719 0.10146718 0.14829791)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, oklch(0 0 180), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, oklch(0 0 180), hwb(11 33 44))"), "color(srgb 0.28 0.18608333 0.165)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, oklch(0.2 0 0), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, oklch(0.2 0 0), hwb(11 33 44))"), "color(srgb 0.3230521 0.22913544 0.2080521)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, oklch(0 0.2 0), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, oklch(0 0.2 0), hwb(11 33 44))"), "color(srgb 0.29330945 0.16077279 0.16446919)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, oklch(0 0 0), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, oklch(0 0 0), hwb(11 33 44))"), "color(srgb 0.28 0.18608333 0.165)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, oklch(0.8 0.000004 180), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, oklch(0.8 0.000004 180), hwb(11 33 44))"), "color(srgb 0.65160296 0.55768629 0.53660296)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, oklch(0.8 0.0000041 180), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, oklch(0.8 0.0000041 180), hwb(11 33 44))"), "color(srgb 0.5978169 0.65160487 0.53659799)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, rgb(0 0 0), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, rgb(0 0 0), hwb(11 33 44))"), "color(srgb 0.28 0.18608333 0.165)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, color(display-p3 0 0 0), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, color(display-p3 0 0 0), hwb(11 33 44))"), "color(srgb 0.28 0.18608333 0.165)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, lab(0 0 0), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, lab(0 0 0), hwb(11 33 44))"), "color(srgb 0.28 0.18608333 0.165)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, oklab(0 0 0), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, oklab(0 0 0), hwb(11 33 44))"), "color(srgb 0.28 0.18608333 0.165)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, color(display-p3 0.50000333 0.49999445 0.49999517), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, color(display-p3 0.50000333 0.49999445 0.49999517), hwb(11 33 44))"), "color(srgb 0.53000266 0.42048018 0.41499704)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, color(display-p3 0.49999645 0.50000513 0.50000531), hwb(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, color(display-p3 0.49999645 0.50000513 0.50000531), hwb(11 33 44))"), "color(srgb 0.46194167 0.53000275 0.41499725)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hsl(0 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hsl(0 50% 50%))"), "color(srgb 0.75 0.25 0.25)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, hsl(180 0 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hsl(180 0 50%))"), "hwb(none 50% 50%)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, hsl(180 50% 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hsl(180 50% 0))"), "hwb(none 0% 100%)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, hsl(0 0 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hsl(0 0 50%))"), "hwb(none 50% 50%)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, hsl(180 0 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hsl(180 0 0))"), "hwb(none 0% 100%)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, hsl(0 50% 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hsl(0 50% 0))"), "hwb(none 0% 100%)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, hsl(0 0 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hsl(0 0 0))"), "hwb(none 0% 100%)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, hsl(180 0.001% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hsl(180 0.001% 50%))"), "hwb(none 50% 50%)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hsl(180 0.0011% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hsl(180 0.0011% 50%))"), "color(srgb 0.4999945 0.5000055 0.5000055)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(0 25% 25%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(0 25% 25%))"), "color(srgb 0.75 0.25 0.25)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(180 100% 25%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(180 100% 25%))"), "color(srgb 0.8 0.8 0.8)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(180 25% 100%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(180 25% 100%))"), "color(srgb 0.2 0.2 0.2)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(0 100% 25%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(0 100% 25%))"), "color(srgb 0.8 0.8 0.8)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(180 100% 100%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(180 100% 100%))"), "color(srgb 0.5 0.5 0.5)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(0 25% 100%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(0 25% 100%))"), "color(srgb 0.2 0.2 0.2)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(0 100% 100%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(0 100% 100%))"), "color(srgb 0.5 0.5 0.5)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(180 99.999% 0%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(180 99.999% 0%))"), "color(srgb 0.99999 0.99999 0.99999)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, hwb(180 99.999% none))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(180 99.999% none))"), "hwb(180 99.999% none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, hsl(from hwb(180 99.999% none) h s l))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hsl(from hwb(180 99.999% none) h s l))"), "hwb(none 100% 0%)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(180 99.998% 0%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(180 99.998% 0%))"), "color(srgb 0.99998 1 1)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(180 0% 99.999%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(180 0% 99.999%))"), "color(srgb 0 0 0)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, hwb(180 none 99.999%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(180 none 99.999%))"), "hwb(180 none 99.999%)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, hsl(from hwb(180 none 99.999%) h s l))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hsl(from hwb(180 none 99.999%) h s l))"), "hwb(none 0% 100%)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(180 0% 99.998%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(180 0% 99.998%))"), "color(srgb 0 0.00002 0.00002)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(180 49.999% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(180 49.999% 50%))"), "color(srgb 0.49999 0.49999 0.49999)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, hwb(180 49.998% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, hwb(180 49.998% 50%))"), "color(srgb 0.49998 0.5 0.5)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, lch(0 20 180))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, lch(0 20 180))"), "color(srgb -0.13099833 0.05952886 -0.00460494)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, lch(20 0 180))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, lch(20 0 180))"), "hwb(none 18.93757452% 81.06242548%)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, lch(20 20 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, lch(20 20 0))"), "color(srgb 0.2923664 0.14058899 0.19244775)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, lch(0 0 180))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, lch(0 0 180))"), "hwb(none 0% 100%)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, lch(20 0 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, lch(20 0 0))"), "hwb(none 18.93757452% 81.06242548%)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, lch(0 20 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, lch(0 20 0))"), "color(srgb 0.13099833 -0.05952886 0.00460494)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, lch(0 0 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, lch(0 0 0))"), "hwb(none 0% 100%)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, lch(20 0.0015 180))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, lch(20 0.0015 180))"), "hwb(none 18.93757452% 81.06242548%)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, lch(20 0.00151 180))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, lch(20 0.00151 180))"), "color(srgb 0.18936676 0.18937855 0.18937554)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, oklch(0 0.2 180))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, oklch(0 0.2 180))"), "color(srgb -0.0266189 0.00845442 0.00006795)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, oklch(0.2 0 180))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, oklch(0.2 0 180))"), "hwb(none 8.61042044% 91.38957956%)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, oklch(0.2 0.2 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, oklch(0.2 0.2 0))"), "color(srgb 0.29595438 -0.12706564 0.07183401)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, oklch(0 0 180))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, oklch(0 0 180))"), "hwb(none 0% 100%)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, oklch(0.2 0 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, oklch(0.2 0 0))"), "hwb(none 8.61042044% 91.38957956%)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, oklch(0 0.2 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, oklch(0 0.2 0))"), "color(srgb 0.0266189 -0.00845442 -0.00006795)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, oklch(0 0 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, oklch(0 0 0))"), "hwb(none 0% 100%)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, oklch(0.8 0.000004 180))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, oklch(0.8 0.000004 180))"), "hwb(none 74.3205918% 25.6794082%)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, oklch(0.8 0.0000041 180))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, oklch(0.8 0.0000041 180))"), "color(srgb 0.74319598 0.74320974 0.74320633)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, rgb(0 0 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, rgb(0 0 0))"), "hwb(none 0% 100%)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, color(display-p3 0 0 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, color(display-p3 0 0 0))"), "hwb(none 0% 100%)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, lab(0 0 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, lab(0 0 0))"), "hwb(none 0% 100%)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in hwb, oklab(0 0 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, oklab(0 0 0))"), "hwb(none 0% 100%)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, color(display-p3 0.50000333 0.49999445 0.49999517))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, color(display-p3 0.50000333 0.49999445 0.49999517))"), "color(srgb 0.50000533 0.49999408 0.49999507)", 0.0003);
  });
  it("[fuzzy_test_computed_color] color-mix(in hwb, color(display-p3 0.49999645 0.50000513 0.50000531))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in hwb, color(display-p3 0.49999645 0.50000513 0.50000531))"), "color(srgb 0.4999945 0.5000055 0.5000055)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] lch(from hsl(0 50% 50%) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from hsl(0 50% 50%) l c h)"), "lch(46.42043661 59.74639249 29.95665674)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from hsl(180 0 50%) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from hsl(180 0 50%) l c h)"), "lch(53.38896474 0 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from hsl(180 50% 0) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from hsl(180 50% 0) l c h)"), "lch(0 0 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from hsl(0 0 50%) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from hsl(0 0 50%) l c h)"), "lch(53.38896474 0 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from hsl(180 0 0) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from hsl(180 0 0) l c h)"), "lch(0 0 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from hsl(0 50% 0) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from hsl(0 50% 0) l c h)"), "lch(0 0 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from hsl(0 0 0) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from hsl(0 0 0) l c h)"), "lch(0 0 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from hsl(180 0.001% 50%) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from hsl(180 0.001% 50%) l c h)"), "lch(53.38896474 0 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from hsl(180 0.0011% 50%) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from hsl(180 0.0011% 50%) l c h)"), "lch(53.38927006 0 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from hsl(180 0.001% 50%) l calc(c * 1000) h)", () => {
    assertFuzzyColor(assert, resolve("lch(from hsl(180 0.001% 50%) l calc(c * 1000) h)"), "lch(53.38896474 0 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from hsl(180 0.0011% 50%) l calc(c * 1000) h)", () => {
    assertFuzzyColor(assert, resolve("lch(from hsl(180 0.0011% 50%) l calc(c * 1000) h)"), "lch(53.38927006 0 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from hwb(0 25% 25%) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from hwb(0 25% 25%) l c h)"), "lch(46.42043661 59.74639249 29.95665674)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from hwb(180 100% 25%) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from hwb(180 100% 25%) l c h)"), "lch(82.04578167 0 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from hwb(180 25% 100%) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from hwb(180 25% 100%) l c h)"), "lch(21.24673129 0 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from hwb(0 100% 25%) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from hwb(0 100% 25%) l c h)"), "lch(82.04578167 0 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from hwb(180 100% 100%) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from hwb(180 100% 100%) l c h)"), "lch(53.38896474 0 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from hwb(0 25% 100%) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from hwb(0 25% 100%) l c h)"), "lch(21.24673129 0 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from hwb(0 100% 100%) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from hwb(0 100% 100%) l c h)"), "lch(53.38896474 0 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from hwb(180 99.999% 0%) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from hwb(180 99.999% 0%) l c h)"), "lch(99.99912038 0 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from hwb(180 99.96% 0%) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from hwb(180 99.96% 0%) l c h)"), "lch(99.99217316 0.03700168 199.69671723)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from hwb(180 49.999% 50%) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from hwb(180 49.999% 50%) l c h)"), "lch(53.38796454 0 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from hwb(180 49.9% 50%) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from hwb(180 49.9% 50%) l c h)"), "lch(53.36673188 0.10515489 199.68771363)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from hwb(180 99.999% 0%) l calc(c * 1000) h)", () => {
    assertFuzzyColor(assert, resolve("lch(from hwb(180 99.999% 0%) l calc(c * 1000) h)"), "lch(99.99912038 0 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from hwb(180 99.96% 0%) l calc(c * 1000) h)", () => {
    assertFuzzyColor(assert, resolve("lch(from hwb(180 99.96% 0%) l calc(c * 1000) h)"), "lch(99.99217316 37.00167721 199.69671723)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from hwb(180 49.999% 50%) l calc(c * 1000) h)", () => {
    assertFuzzyColor(assert, resolve("lch(from hwb(180 49.999% 50%) l calc(c * 1000) h)"), "lch(53.38796454 0 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from hwb(180 49.9% 50%) l calc(c * 1000) h)", () => {
    assertFuzzyColor(assert, resolve("lch(from hwb(180 49.9% 50%) l calc(c * 1000) h)"), "lch(53.36673188 105.15489315 199.68771363)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0 20 180) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0 20 180) l c h)"), "lch(0 20 180)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(20 0 180) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(20 0 180) l c h)"), "lch(20 0 180)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(20 20 0) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(20 20 0) l c h)"), "lch(20 20 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0 0 180) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0 0 180) l c h)"), "lch(0 0 180)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(20 0 0) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(20 0 0) l c h)"), "lch(20 0 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0 20 0) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0 20 0) l c h)"), "lch(0 20 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(0 0 0) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(0 0 0) l c h)"), "lch(0 0 0)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(20 0.0015 180) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(20 0.0015 180) l c h)"), "lch(20 0.0015 180)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(20 0.00151 180) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(20 0.00151 180) l c h)"), "lch(20 0.00151 180)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(20 0.0015 180) l calc(c * 1000) h)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(20 0.0015 180) l calc(c * 1000) h)"), "lch(20 1.5 180)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lch(20 0.00151 180) l calc(c * 1000) h)", () => {
    assertFuzzyColor(assert, resolve("lch(from lch(20 0.00151 180) l calc(c * 1000) h)"), "lch(20 1.51 180)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from oklch(0 0.2 180) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from oklch(0 0.2 180) l c h)"), "lch(0.00996014 2.6503948 181.20369565)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from oklch(0.2 0 180) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from oklch(0.2 0 180) l c h)"), "lch(7.22637037 0 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from oklch(0.2 0.2 0) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from oklch(0.2 0.2 0) l c h)"), "lch(5.10873217 59.48824051 1.24207317)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from oklch(0 0 180) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from oklch(0 0 180) l c h)"), "lch(0 0 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from oklch(0.2 0 0) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from oklch(0.2 0 0) l c h)"), "lch(7.22637037 0 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from oklch(0 0.2 0) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from oklch(0 0.2 0) l c h)"), "lch(0 2.6503948 1.20369565)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from oklch(0 0 0) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from oklch(0 0 0) l c h)"), "lch(0 0 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from oklch(0.2 0.000004 180) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from oklch(0.2 0.000004 180) l c h)"), "lch(7.22637037 0 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from oklch(0.2 0.0000041 180) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from oklch(0.2 0.0000041 180) l c h)"), "lch(7.22641849 0 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from oklch(0.2 0.000004 180) l calc(c * 1000) h)", () => {
    assertFuzzyColor(assert, resolve("lch(from oklch(0.2 0.000004 180) l calc(c * 1000) h)"), "lch(7.22637037 0 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from oklch(0.2 0.0000041 180) l calc(c * 1000) h)", () => {
    assertFuzzyColor(assert, resolve("lch(from oklch(0.2 0.0000041 180) l calc(c * 1000) h)"), "lch(7.22641849 0 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from rgb(0 0 0) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from rgb(0 0 0) l c h)"), "lch(0 0 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from color(display-p3 0 0 0) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from color(display-p3 0 0 0) l c h)"), "lch(0 0 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from lab(0 0 0) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from lab(0 0 0) l c h)"), "lch(0 0 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from oklab(0 0 0) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from oklab(0 0 0) l c h)"), "lch(0 0 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from color(display-p3 0.18937027 0.189377662 0.189375638) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from color(display-p3 0.18937027 0.189377662 0.189375638) l c h)"), "lch(20 0 none)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] lch(from color(display-p3 0.18932064 0.18941374 0.18938824) l c h)", () => {
    assertFuzzyColor(assert, resolve("lch(from color(display-p3 0.18932064 0.18941374 0.18938824) l c h)"), "lch(20.00163173 0.01510584 180.02265083)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from lch(20 0 180) display-p3 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from lch(20 0 180) display-p3 r g b)"), "color(display-p3 0.18937575 0.18937575 0.18937575)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from lch(20 0.0015 180) display-p3 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from lch(20 0.0015 180) display-p3 r g b)"), "color(display-p3 0.18937575 0.18937575 0.18937575)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from lch(20 0.00151 180) display-p3 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from lch(20 0.00151 180) display-p3 r g b)"), "color(display-p3 0.18936885 0.18937816 0.18937561)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, hsl(0 50% 50%), lch(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, hsl(0 50% 50%), lch(11 33 44))"), "lch(28.71021831 46.37319624 36.97832837)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, hsl(180 0 50%), lch(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, hsl(180 0 50%), lch(11 33 44))"), "lch(32.19448237 16.5 44)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, hsl(180 50% 0), lch(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, hsl(180 50% 0), lch(11 33 44))"), "lch(5.5 16.5 44)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, hsl(0 0 50%), lch(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, hsl(0 0 50%), lch(11 33 44))"), "lch(32.19448237 16.5 44)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, hsl(180 0 0), lch(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, hsl(180 0 0), lch(11 33 44))"), "lch(5.5 16.5 44)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, hsl(0 50% 0), lch(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, hsl(0 50% 0), lch(11 33 44))"), "lch(5.5 16.5 44)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, hsl(0 0 0), lch(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, hsl(0 0 0), lch(11 33 44))"), "lch(5.5 16.5 44)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, hsl(180 0.001% 50%), lch(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, hsl(180 0.001% 50%), lch(11 33 44))"), "lch(32.19448237 16.5 44)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, hsl(180 0.0011% 50%), lch(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, hsl(180 0.0011% 50%), lch(11 33 44))"), "lch(32.19463503 16.5 44)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, hwb(0 25% 25%), lch(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, hwb(0 25% 25%), lch(11 33 44))"), "lch(28.71021831 46.37319624 36.97832837)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, hwb(180 100% 25%), lch(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, hwb(180 100% 25%), lch(11 33 44))"), "lch(46.52289084 16.5 44)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, hwb(180 25% 100%), lch(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, hwb(180 25% 100%), lch(11 33 44))"), "lch(16.12336565 16.5 44)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, hwb(0 100% 25%), lch(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, hwb(0 100% 25%), lch(11 33 44))"), "lch(46.52289084 16.5 44)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, hwb(180 100% 100%), lch(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, hwb(180 100% 100%), lch(11 33 44))"), "lch(32.19448237 16.5 44)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, hwb(0 25% 100%), lch(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, hwb(0 25% 100%), lch(11 33 44))"), "lch(16.12336565 16.5 44)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, hwb(0 100% 100%), lch(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, hwb(0 100% 100%), lch(11 33 44))"), "lch(32.19448237 16.5 44)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, hwb(180 99.999% 0%), lch(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, hwb(180 99.999% 0%), lch(11 33 44))"), "lch(55.49956019 16.5 44)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, hwb(180 99.96% 0%), lch(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, hwb(180 99.96% 0%), lch(11 33 44))"), "lch(55.49608658 16.51850084 121.84835861)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(0 20 180), lch(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(0 20 180), lch(11 33 44))"), "lch(5.5 26.5 112)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(20 0 180), lch(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(20 0 180), lch(11 33 44))"), "lch(15.5 16.5 112)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(20 20 0), lch(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(20 20 0), lch(11 33 44))"), "lch(15.5 26.5 22)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(0 0 180), lch(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(0 0 180), lch(11 33 44))"), "lch(5.5 16.5 112)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(20 0 0), lch(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(20 0 0), lch(11 33 44))"), "lch(15.5 16.5 22)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(0 20 0), lch(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(0 20 0), lch(11 33 44))"), "lch(5.5 26.5 22)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(0 0 0), lch(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(0 0 0), lch(11 33 44))"), "lch(5.5 16.5 22)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(20 0.0015 180), lch(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(20 0.0015 180), lch(11 33 44))"), "lch(15.5 16.50075 112)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(20 0.00151 180), lch(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(20 0.00151 180), lch(11 33 44))"), "lch(15.5 16.500755 112)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, oklch(0 0.2 180), lch(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, oklch(0 0.2 180), lch(11 33 44))"), "lch(5.50498007 17.8251974 112.60184783)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, oklch(0.2 0 180), lch(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, oklch(0.2 0 180), lch(11 33 44))"), "lch(9.11318519 16.5 44)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, oklch(0.2 0.2 0), lch(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, oklch(0.2 0.2 0), lch(11 33 44))"), "lch(8.05436608 46.24412025 22.62103659)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, oklch(0 0 180), lch(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, oklch(0 0 180), lch(11 33 44))"), "lch(5.5 16.5 44)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, oklch(0.2 0 0), lch(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, oklch(0.2 0 0), lch(11 33 44))"), "lch(9.11318519 16.5 44)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, oklch(0 0.2 0), lch(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, oklch(0 0.2 0), lch(11 33 44))"), "lch(5.49501993 17.8251974 22.60184783)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, oklch(0 0 0), lch(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, oklch(0 0 0), lch(11 33 44))"), "lch(5.5 16.5 44)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, oklch(0.2 0.000004 180), lch(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, oklch(0.2 0.000004 180), lch(11 33 44))"), "lch(9.11318519 16.5 44)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, oklch(0.2 0.0000041 180), lch(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, oklch(0.2 0.0000041 180), lch(11 33 44))"), "lch(9.11320925 16.5 44)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, rgb(0 0 0), lch(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, rgb(0 0 0), lch(11 33 44))"), "lch(5.5 16.5 44)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, color(display-p3 0 0 0), lch(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, color(display-p3 0 0 0), lch(11 33 44))"), "lch(5.5 16.5 44)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lab(0 0 0), lch(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lab(0 0 0), lch(11 33 44))"), "lch(5.5 16.5 44)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, oklab(0 0 0), lch(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, oklab(0 0 0), lch(11 33 44))"), "lch(5.5 16.5 44)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, color(display-p3 0.18937027 0.189377662 0.189375638), lch(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, color(display-p3 0.18937027 0.189377662 0.189375638), lch(11 33 44))"), "lch(15.5 16.5 44)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, color(display-p3 0.18932064 0.18941374 0.18938824), lch(11 33 44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, color(display-p3 0.18932064 0.18941374 0.18938824), lch(11 33 44))"), "lch(15.50081587 16.50755292 112.01132542)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, hsl(0 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, hsl(0 50% 50%))"), "lch(46.42043661 59.74639249 29.95665674)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, hsl(180 0 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, hsl(180 0 50%))"), "lch(53.38896474 0 none)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, hsl(180 50% 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, hsl(180 50% 0))"), "lch(0 0 none)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, hsl(0 0 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, hsl(0 0 50%))"), "lch(53.38896474 0 none)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, hsl(180 0 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, hsl(180 0 0))"), "lch(0 0 none)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, hsl(0 50% 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, hsl(0 50% 0))"), "lch(0 0 none)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, hsl(0 0 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, hsl(0 0 0))"), "lch(0 0 none)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, hsl(180 0.001% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, hsl(180 0.001% 50%))"), "lch(53.38896474 0 none)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, hsl(180 0.0011% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, hsl(180 0.0011% 50%))"), "lch(53.38927006 0 none)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, hwb(0 25% 25%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, hwb(0 25% 25%))"), "lch(46.42043661 59.74639249 29.95665674)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, hwb(180 100% 25%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, hwb(180 100% 25%))"), "lch(82.04578167 0 none)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, hwb(180 25% 100%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, hwb(180 25% 100%))"), "lch(21.24673129 0 none)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, hwb(0 100% 25%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, hwb(0 100% 25%))"), "lch(82.04578167 0 none)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, hwb(180 100% 100%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, hwb(180 100% 100%))"), "lch(53.38896474 0 none)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, hwb(0 25% 100%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, hwb(0 25% 100%))"), "lch(21.24673129 0 none)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, hwb(0 100% 100%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, hwb(0 100% 100%))"), "lch(53.38896474 0 none)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, hwb(180 99.999% 0%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, hwb(180 99.999% 0%))"), "lch(99.99912038 0 none)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, hwb(180 99.96% 0%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, hwb(180 99.96% 0%))"), "lch(99.99217316 0.03700168 199.69671723)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(0 20 180))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(0 20 180))"), "lch(0 20 180)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(20 0 180))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(20 0 180))"), "lch(20 0 180)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(20 20 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(20 20 0))"), "lch(20 20 0)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(0 0 180))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(0 0 180))"), "lch(0 0 180)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(20 0 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(20 0 0))"), "lch(20 0 0)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(0 20 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(0 20 0))"), "lch(0 20 0)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(0 0 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(0 0 0))"), "lch(0 0 0)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(20 0.0015 180))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(20 0.0015 180))"), "lch(20 0.0015 180)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, lch(20 0.00151 180))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lch(20 0.00151 180))"), "lch(20 0.00151 180)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, oklch(0 0.2 180))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, oklch(0 0.2 180))"), "lch(0.00996014 2.6503948 181.20369565)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, oklch(0.2 0 180))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, oklch(0.2 0 180))"), "lch(7.22637037 0 none)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, oklch(0.2 0.2 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, oklch(0.2 0.2 0))"), "lch(5.10873217 59.48824051 1.24207317)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, oklch(0 0 180))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, oklch(0 0 180))"), "lch(0 0 none)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, oklch(0.2 0 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, oklch(0.2 0 0))"), "lch(7.22637037 0 none)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, oklch(0 0.2 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, oklch(0 0.2 0))"), "lch(-0.00996014 2.6503948 1.20369565)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, oklch(0 0 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, oklch(0 0 0))"), "lch(0 0 none)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, oklch(0.2 0.000004 180))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, oklch(0.2 0.000004 180))"), "lch(7.22637037 0 none)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, oklch(0.2 0.0000041 180))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, oklch(0.2 0.0000041 180))"), "lch(7.22641849 0 none)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, rgb(0 0 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, rgb(0 0 0))"), "lch(0 0 none)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, color(display-p3 0 0 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, color(display-p3 0 0 0))"), "lch(0 0 none)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, lab(0 0 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, lab(0 0 0))"), "lch(0 0 none)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, oklab(0 0 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, oklab(0 0 0))"), "lch(0 0 none)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in lch, color(display-p3 0.18937027 0.189377662 0.189375638))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, color(display-p3 0.18937027 0.189377662 0.189375638))"), "lch(20 0 none)", 0.0006);
  });
  it("[fuzzy_test_computed_color] color-mix(in lch, color(display-p3 0.18932064 0.18941374 0.18938824))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in lch, color(display-p3 0.18932064 0.18941374 0.18938824))"), "lch(20.00163173 0.01510584 180.02265083)", 0.0006);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from hsl(0 50% 50%) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from hsl(0 50% 50%) l c h)"), "oklch(0.55233858 0.16366995 24.21253898)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from hsl(180 0 50%) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from hsl(180 0 50%) l c h)"), "oklch(0.59818073 0 none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from hsl(180 50% 0) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from hsl(180 50% 0) l c h)"), "oklch(0 0 none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from hsl(0 0 50%) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from hsl(0 0 50%) l c h)"), "oklch(0.59818073 0 none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from hsl(180 0 0) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from hsl(180 0 0) l c h)"), "oklch(0 0 none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from hsl(0 50% 0) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from hsl(0 50% 0) l c h)"), "oklch(0 0 none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from hsl(0 0 0) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from hsl(0 0 0) l c h)"), "oklch(0 0 none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from hsl(180 0.001% 50%) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from hsl(180 0.001% 50%) l c h)"), "oklch(0.59818073 0 none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from hsl(180 0.0011% 50%) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from hsl(180 0.0011% 50%) l c h)"), "oklch(0.59818306 0 none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from hsl(180 0.001% 50%) l calc(c * 1000) h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from hsl(180 0.001% 50%) l calc(c * 1000) h)"), "oklch(0.59818073 0 none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from hsl(180 0.0011% 50%) l calc(c * 1000) h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from hsl(180 0.0011% 50%) l calc(c * 1000) h)"), "oklch(0.59818306 0 none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from hwb(0 25% 25%) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from hwb(0 25% 25%) l c h)"), "oklch(0.55233858 0.16366995 24.21253898)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from hwb(180 100% 25%) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from hwb(180 100% 25%) l c h)"), "oklch(0.84522226 0 none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from hwb(180 25% 100%) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from hwb(180 25% 100%) l c h)"), "oklch(0.32109251 0 none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from hwb(0 100% 25%) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from hwb(0 100% 25%) l c h)"), "oklch(0.84522226 0 none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from hwb(180 100% 100%) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from hwb(180 100% 100%) l c h)"), "oklch(0.59818073 0 none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from hwb(0 25% 100%) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from hwb(0 25% 100%) l c h)"), "oklch(0.32109251 0 none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from hwb(0 100% 100%) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from hwb(0 100% 100%) l c h)"), "oklch(0.59818073 0 none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from hwb(180 99.999% 0%) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from hwb(180 99.999% 0%) l c h)"), "oklch(0.99999242 0 none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from hwb(180 99.96% 0%) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from hwb(180 99.96% 0%) l c h)"), "oklch(0.9999228 0.00010809 197.15662501)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from hwb(180 99.999% 0%) l calc(c * 1000) h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from hwb(180 99.999% 0%) l calc(c * 1000) h)"), "oklch(0.99999242 0 none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from hwb(180 99.96% 0%) l calc(c * 1000) h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from hwb(180 99.96% 0%) l calc(c * 1000) h)"), "oklch(0.9999228 0.10809394 197.15662501)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from lch(0 20 180) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from lch(0 20 180) l c h)"), "oklch(0 0.26412556 175.27132911)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from lch(20 0 180) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from lch(20 0 180) l c h)"), "oklch(0.31034483 0 none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from lch(20 20 0) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from lch(20 20 0) l c h)"), "oklch(0.31697196 0.06085528 359.39300302)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from lch(0 0 180) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from lch(0 0 180) l c h)"), "oklch(0 0 none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from lch(20 0 0) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from lch(20 0 0) l c h)"), "oklch(0.31034483 0 none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from lch(0 20 0) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from lch(0 20 0) l c h)"), "oklch(0.05666101 0.26412556 355.27132911)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from lch(0 0 0) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from lch(0 0 0) l c h)"), "oklch(0 0 none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from lch(20 0.0015 180) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from lch(20 0.0015 180) l c h)"), "oklch(0.31034483 0 none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from lch(20 0.01 180) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from lch(20 0.01 180) l c h)"), "oklch(0.31034162 0.00002954 179.50905119)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from lch(20 0.0015 180) l calc(c * 1000) h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from lch(20 0.0015 180) l calc(c * 1000) h)"), "oklch(0.31034483 0 none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from lch(20 0.01 180) l calc(c * 1000) h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from lch(20 0.01 180) l calc(c * 1000) h)"), "oklch(0.31034162 0.02954142 179.50905119)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0 0.2 180) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0 0.2 180) l c h)"), "oklch(0 0.2 180)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.2 0 180) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.2 0 180) l c h)"), "oklch(0.2 0 180)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.2 0.2 0) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.2 0.2 0) l c h)"), "oklch(0.2 0.2 0)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0 0 180) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0 0 180) l c h)"), "oklch(0 0 180)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.2 0 0) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.2 0 0) l c h)"), "oklch(0.2 0 0)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0 0.2 0) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0 0.2 0) l c h)"), "oklch(0 0.2 0)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0 0 0) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0 0 0) l c h)"), "oklch(0 0 0)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.2 0.000004 180) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.2 0.000004 180) l c h)"), "oklch(0.2 0.000004 180)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.2 0.0000041 180) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.2 0.0000041 180) l c h)"), "oklch(0.2 0.0000041 180)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.2 0.000004 180) l calc(c * 1000) h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.2 0.000004 180) l calc(c * 1000) h)"), "oklch(0.2 0.004 180)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklch(0.2 0.0000041 180) l calc(c * 1000) h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklch(0.2 0.0000041 180) l calc(c * 1000) h)"), "oklch(0.2 0.0041 180)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from rgb(0 0 0) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from rgb(0 0 0) l c h)"), "oklch(0 0 none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from color(display-p3 0 0 0) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from color(display-p3 0 0 0) l c h)"), "oklch(0 0 none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from lab(0 0 0) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from lab(0 0 0) l c h)"), "oklch(0 0 none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from oklab(0 0 0) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from oklab(0 0 0) l c h)"), "oklch(0 0 none)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from color(display-p3 0.08626827 0.08598627 0.08606127) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from color(display-p3 0.08626827 0.08598627 0.08606127) l c h)"), "oklch(0.19996544 0.00015056 359.99644831)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] oklch(from color(display-p3 0.08588134 0.08626534 0.08616334) l c h)", () => {
    assertFuzzyColor(assert, resolve("oklch(from color(display-p3 0.08588134 0.08626534 0.08616334) l c h)"), "oklch(0.20004795 0.00020486 179.97939799)", 0.0003);
  });
  it.skip("[fuzzy_test_computed_color] color(from oklch(0.5 0 180) display-p3 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from oklch(0.5 0 180) display-p3 r g b)"), "color(display-p3 0.38857286 0.38857286 0.38857286)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from oklch(0.5 0.000004 180) display-p3 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from oklch(0.5 0.000004 180) display-p3 r g b)"), "color(display-p3 0.38857286 0.38857286 0.38857286)", FUZZY_EPSILON);
  });
  it.skip("[fuzzy_test_computed_color] color(from oklch(0.5 0.0000041 180) display-p3 r g b)", () => {
    assertFuzzyColor(assert, resolve("color(from oklch(0.5 0.0000041 180) display-p3 r g b)"), "color(display-p3 0.38856619 0.38857585 0.38857329)", FUZZY_EPSILON);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, hsl(0 50% 50%), oklch(0.11 0.33 0.44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, hsl(0 50% 50%), oklch(0.11 0.33 0.44))"), "oklch(0.33116929 0.24683498 12.32626949)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, hsl(180 0 50%), oklch(0.11 0.33 0.44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, hsl(180 0 50%), oklch(0.11 0.33 0.44))"), "oklch(0.35409037 0.165 0.44)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, hsl(180 50% 0), oklch(0.11 0.33 0.44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, hsl(180 50% 0), oklch(0.11 0.33 0.44))"), "oklch(0.055 0.165 0.44)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, hsl(0 0 50%), oklch(0.11 0.33 0.44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, hsl(0 0 50%), oklch(0.11 0.33 0.44))"), "oklch(0.35409037 0.165 0.44)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, hsl(180 0 0), oklch(0.11 0.33 0.44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, hsl(180 0 0), oklch(0.11 0.33 0.44))"), "oklch(0.055 0.165 0.44)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, hsl(0 50% 0), oklch(0.11 0.33 0.44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, hsl(0 50% 0), oklch(0.11 0.33 0.44))"), "oklch(0.055 0.165 0.44)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, hsl(0 0 0), oklch(0.11 0.33 0.44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, hsl(0 0 0), oklch(0.11 0.33 0.44))"), "oklch(0.055 0.165 0.44)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, hsl(180 0.001% 50%), oklch(0.11 0.33 0.44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, hsl(180 0.001% 50%), oklch(0.11 0.33 0.44))"), "oklch(0.35409037 0.165 0.44)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, hsl(180 0.0011% 50%), oklch(0.11 0.33 0.44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, hsl(180 0.0011% 50%), oklch(0.11 0.33 0.44))"), "oklch(0.35409153 0.165 0.44)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, hwb(0 25% 25%), oklch(0.11 0.33 0.44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, hwb(0 25% 25%), oklch(0.11 0.33 0.44))"), "oklch(0.33116929 0.24683498 12.32626949)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, hwb(180 100% 25%), oklch(0.11 0.33 0.44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, hwb(180 100% 25%), oklch(0.11 0.33 0.44))"), "oklch(0.47761113 0.165 0.44)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, hwb(180 25% 100%), oklch(0.11 0.33 0.44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, hwb(180 25% 100%), oklch(0.11 0.33 0.44))"), "oklch(0.21554626 0.165 0.44)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, hwb(0 100% 25%), oklch(0.11 0.33 0.44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, hwb(0 100% 25%), oklch(0.11 0.33 0.44))"), "oklch(0.47761113 0.165 0.44)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, hwb(180 100% 100%), oklch(0.11 0.33 0.44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, hwb(180 100% 100%), oklch(0.11 0.33 0.44))"), "oklch(0.35409037 0.165 0.44)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, hwb(0 25% 100%), oklch(0.11 0.33 0.44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, hwb(0 25% 100%), oklch(0.11 0.33 0.44))"), "oklch(0.21554626 0.165 0.44)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, hwb(0 100% 100%), oklch(0.11 0.33 0.44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, hwb(0 100% 100%), oklch(0.11 0.33 0.44))"), "oklch(0.35409037 0.165 0.44)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, hwb(180 99.999% 0%), oklch(0.11 0.33 0.44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, hwb(180 99.999% 0%), oklch(0.11 0.33 0.44))"), "oklch(0.55499621 0.165 0.44)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, hwb(180 99.96% 0%), oklch(0.11 0.33 0.44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, hwb(180 99.96% 0%), oklch(0.11 0.33 0.44))"), "oklch(0.5549614 0.16505405 278.79831251)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, lch(0 20 180), oklch(0.11 0.33 0.44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, lch(0 20 180), oklch(0.11 0.33 0.44))"), "oklch(0.02666949 0.29706278 87.85566456)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, lch(20 0 180), oklch(0.11 0.33 0.44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, lch(20 0 180), oklch(0.11 0.33 0.44))"), "oklch(0.21017241 0.165 0.44)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, lch(20 20 0), oklch(0.11 0.33 0.44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, lch(20 20 0), oklch(0.11 0.33 0.44))"), "oklch(0.21348598 0.19542764 359.91650151)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, lch(0 0 180), oklch(0.11 0.33 0.44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, lch(0 0 180), oklch(0.11 0.33 0.44))"), "oklch(0.055 0.165 0.44)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, lch(20 0 0), oklch(0.11 0.33 0.44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, lch(20 0 0), oklch(0.11 0.33 0.44))"), "oklch(0.21017241 0.165 0.44)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, lch(0 20 0), oklch(0.11 0.33 0.44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, lch(0 20 0), oklch(0.11 0.33 0.44))"), "oklch(0.08333051 0.29706278 357.85566456)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, lch(0 0 0), oklch(0.11 0.33 0.44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, lch(0 0 0), oklch(0.11 0.33 0.44))"), "oklch(0.055 0.165 0.44)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, lch(20 0.0015 180), oklch(0.11 0.33 0.44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, lch(20 0.0015 180), oklch(0.11 0.33 0.44))"), "oklch(0.21017241 0.165 0.44)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, lch(20 0.00151 180), oklch(0.11 0.33 0.44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, lch(20 0.00151 180), oklch(0.11 0.33 0.44))"), "oklch(0.21017217 0.16500223 89.97450216)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0 0.2 180), oklch(0.11 0.33 0.44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0 0.2 180), oklch(0.11 0.33 0.44))"), "oklch(0.055 0.265 90.22)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0.2 0 180), oklch(0.11 0.33 0.44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.2 0 180), oklch(0.11 0.33 0.44))"), "oklch(0.155 0.165 90.22)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0.2 0.2 0), oklch(0.11 0.33 0.44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.2 0.2 0), oklch(0.11 0.33 0.44))"), "oklch(0.155 0.265 0.22)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0 0 180), oklch(0.11 0.33 0.44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0 0 180), oklch(0.11 0.33 0.44))"), "oklch(0.055 0.165 90.22)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0.2 0 0), oklch(0.11 0.33 0.44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.2 0 0), oklch(0.11 0.33 0.44))"), "oklch(0.155 0.165 0.22)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0 0.2 0), oklch(0.11 0.33 0.44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0 0.2 0), oklch(0.11 0.33 0.44))"), "oklch(0.055 0.265 0.22)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0 0 0), oklch(0.11 0.33 0.44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0 0 0), oklch(0.11 0.33 0.44))"), "oklch(0.055 0.165 0.22)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0.2 0.000004 180), oklch(0.11 0.33 0.44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.2 0.000004 180), oklch(0.11 0.33 0.44))"), "oklch(0.155 0.165002 90.22)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0.2 0.0000041 180), oklch(0.11 0.33 0.44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.2 0.0000041 180), oklch(0.11 0.33 0.44))"), "oklch(0.155 0.16500205 90.22)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, rgb(0 0 0), oklch(0.11 0.33 0.44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, rgb(0 0 0), oklch(0.11 0.33 0.44))"), "oklch(0.055 0.165 0.44)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, color(display-p3 0 0 0), oklch(0.11 0.33 0.44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, color(display-p3 0 0 0), oklch(0.11 0.33 0.44))"), "oklch(0.055 0.165 0.44)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, lab(0 0 0), oklch(0.11 0.33 0.44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, lab(0 0 0), oklch(0.11 0.33 0.44))"), "oklch(0.055 0.165 0.44)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklab(0 0 0), oklch(0.11 0.33 0.44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklab(0 0 0), oklch(0.11 0.33 0.44))"), "oklch(0.055 0.165 0.44)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, color(display-p3 0.08626827 0.08598627 0.08606127), oklch(0.11 0.33 0.44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, color(display-p3 0.08626827 0.08598627 0.08606127), oklch(0.11 0.33 0.44))"), "oklch(0.15498272 0.16507528 0.21822416)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, color(display-p3 0.08588134 0.08626534 0.08616334), oklch(0.11 0.33 0.44))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, color(display-p3 0.08588134 0.08626534 0.08616334), oklch(0.11 0.33 0.44))"), "oklch(0.15502398 0.16510243 90.209699)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, hsl(0 50% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, hsl(0 50% 50%))"), "oklch(0.55233858 0.16366995 24.21253898)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, hsl(180 0 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, hsl(180 0 50%))"), "oklch(0.59818073 0 none)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, hsl(180 50% 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, hsl(180 50% 0))"), "oklch(0 0 none)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, hsl(0 0 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, hsl(0 0 50%))"), "oklch(0.59818073 0 none)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, hsl(180 0 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, hsl(180 0 0))"), "oklch(0 0 none)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, hsl(0 50% 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, hsl(0 50% 0))"), "oklch(0 0 none)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, hsl(0 0 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, hsl(0 0 0))"), "oklch(0 0 none)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, hsl(180 0.001% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, hsl(180 0.001% 50%))"), "oklch(0.59818073 0 none)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, hsl(180 0.0011% 50%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, hsl(180 0.0011% 50%))"), "oklch(0.59818306 0 none)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, hwb(0 25% 25%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, hwb(0 25% 25%))"), "oklch(0.55233858 0.16366995 24.21253898)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, hwb(180 100% 25%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, hwb(180 100% 25%))"), "oklch(0.84522226 0 none)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, hwb(180 25% 100%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, hwb(180 25% 100%))"), "oklch(0.32109251 0 none)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, hwb(0 100% 25%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, hwb(0 100% 25%))"), "oklch(0.84522226 0 none)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, hwb(180 100% 100%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, hwb(180 100% 100%))"), "oklch(0.59818073 0 none)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, hwb(0 25% 100%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, hwb(0 25% 100%))"), "oklch(0.32109251 0 none)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, hwb(0 100% 100%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, hwb(0 100% 100%))"), "oklch(0.59818073 0 none)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, hwb(180 99.999% 0%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, hwb(180 99.999% 0%))"), "oklch(0.99999242 0 none)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, hwb(180 99.96% 0%))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, hwb(180 99.96% 0%))"), "oklch(0.9999228 0.00010809 197.15662501)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, lch(0 20 180))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, lch(0 20 180))"), "oklch(-0.05666101 0.26412556 175.27132911)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, lch(20 0 180))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, lch(20 0 180))"), "oklch(0.31034483 0 none)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, lch(20 20 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, lch(20 20 0))"), "oklch(0.31697196 0.06085528 359.39300302)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, lch(0 0 180))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, lch(0 0 180))"), "oklch(0 0 none)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, lch(20 0 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, lch(20 0 0))"), "oklch(0.31034483 0 none)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, lch(0 20 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, lch(0 20 0))"), "oklch(0.05666101 0.26412556 355.27132911)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, lch(0 0 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, lch(0 0 0))"), "oklch(0 0 none)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, lch(20 0.0015 180))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, lch(20 0.0015 180))"), "oklch(0.31034483 0 none)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, lch(20 0.01 180))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, lch(20 0.01 180))"), "oklch(0.31034162 0.00002954 179.50905119)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0 0.2 180))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0 0.2 180))"), "oklch(0 0.2 180)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0.2 0 180))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.2 0 180))"), "oklch(0.2 0 180)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0.2 0.2 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.2 0.2 0))"), "oklch(0.2 0.2 0)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0 0 180))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0 0 180))"), "oklch(0 0 180)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0.2 0 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.2 0 0))"), "oklch(0.2 0 0)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0 0.2 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0 0.2 0))"), "oklch(0 0.2 0)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0 0 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0 0 0))"), "oklch(0 0 0)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0.2 0.000004 180))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.2 0.000004 180))"), "oklch(0.2 0.000004 180)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, oklch(0.2 0.0000041 180))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklch(0.2 0.0000041 180))"), "oklch(0.2 0.0000041 180)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, rgb(0 0 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, rgb(0 0 0))"), "oklch(0 0 none)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, color(display-p3 0 0 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, color(display-p3 0 0 0))"), "oklch(0 0 none)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, lab(0 0 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, lab(0 0 0))"), "oklch(0 0 none)", 0.0005);
  });
  it.skip("[fuzzy_test_computed_color] color-mix(in oklch, oklab(0 0 0))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, oklab(0 0 0))"), "oklch(0 0 none)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, color(display-p3 0.08626827 0.08598627 0.08606127))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, color(display-p3 0.08626827 0.08598627 0.08606127))"), "oklch(0.19996544 0.00015056 359.99644831)", 0.0005);
  });
  it("[fuzzy_test_computed_color] color-mix(in oklch, color(display-p3 0.08588134 0.08626534 0.08616334))", () => {
    assertFuzzyColor(assert, resolve("color-mix(in oklch, color(display-p3 0.08588134 0.08626534 0.08616334))"), "oklch(0.20004795 0.00020486 179.97939799)", 0.0005);
  });
});
