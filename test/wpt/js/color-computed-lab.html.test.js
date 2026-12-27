/**
 * Auto-generated from WPT css-color/parsing
 */
import { assert, describe, it } from 'vitest';
import { resolve } from '../../../src/index.js';

describe('WPT: color-computed-lab.html', () => {
  it("[test_computed_value] lab(0 0 0)", () => {
    assert.strictEqual(resolve("lab(0 0 0)"), "lab(0 0 0)");
  });
  it("[test_computed_value] lab(0 0 0 / 1)", () => {
    assert.strictEqual(resolve("lab(0 0 0 / 1)"), "lab(0 0 0)");
  });
  it("[test_computed_value] lab(0 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("lab(0 0 0 / 0.5)"), "lab(0 0 0 / 0.5)");
  });
  it("[test_computed_value] lab(20 0 10/0.5)", () => {
    assert.strictEqual(resolve("lab(20 0 10/0.5)"), "lab(20 0 10 / 0.5)");
  });
  it("[test_computed_value] lab(20 0 10/50%)", () => {
    assert.strictEqual(resolve("lab(20 0 10/50%)"), "lab(20 0 10 / 0.5)");
  });
  it("[test_computed_value] lab(400 0 10/50%)", () => {
    assert.strictEqual(resolve("lab(400 0 10/50%)"), "lab(100 0 10 / 0.5)");
  });
  it("[test_computed_value] lab(50 -160 160)", () => {
    assert.strictEqual(resolve("lab(50 -160 160)"), "lab(50 -160 160)");
  });
  it("[test_computed_value] lab(50 -200 200)", () => {
    assert.strictEqual(resolve("lab(50 -200 200)"), "lab(50 -200 200)");
  });
  it("[test_computed_value] lab(0 0 0 / -10%)", () => {
    assert.strictEqual(resolve("lab(0 0 0 / -10%)"), "lab(0 0 0 / 0)");
  });
  it("[test_computed_value] lab(0 0 0 / 110%)", () => {
    assert.strictEqual(resolve("lab(0 0 0 / 110%)"), "lab(0 0 0)");
  });
  it("[test_computed_value] lab(0 0 0 / 300%)", () => {
    assert.strictEqual(resolve("lab(0 0 0 / 300%)"), "lab(0 0 0)");
  });
  it("[test_computed_value] lab(-40 0 0)", () => {
    assert.strictEqual(resolve("lab(-40 0 0)"), "lab(0 0 0)");
  });
  it("[test_computed_value] lab(50 -20 0)", () => {
    assert.strictEqual(resolve("lab(50 -20 0)"), "lab(50 -20 0)");
  });
  it("[test_computed_value] lab(50 0 -20)", () => {
    assert.strictEqual(resolve("lab(50 0 -20)"), "lab(50 0 -20)");
  });
  it.skip("[test_computed_value] lab(calc(50 * 3) calc(0.5 - 1) calc(1.5) / calc(-0.5 + 1))", () => {
    assert.strictEqual(resolve("lab(calc(50 * 3) calc(0.5 - 1) calc(1.5) / calc(-0.5 + 1))"), "lab(100 -0.5 1.5 / 0.5)");
  });
  it.skip("[test_computed_value] lab(calc(-50 * 3) calc(0.5 + 1) calc(-1.5) / calc(-0.5 * 2))", () => {
    assert.strictEqual(resolve("lab(calc(-50 * 3) calc(0.5 + 1) calc(-1.5) / calc(-0.5 * 2))"), "lab(0 1.5 -1.5 / 0)");
  });
  it.skip("[test_computed_value] lab(none none none / none)", () => {
    assert.strictEqual(resolve("lab(none none none / none)"), "lab(none none none / none)");
  });
  it.skip("[test_computed_value] lab(none none none)", () => {
    assert.strictEqual(resolve("lab(none none none)"), "lab(none none none)");
  });
  it.skip("[test_computed_value] lab(20 none none / none)", () => {
    assert.strictEqual(resolve("lab(20 none none / none)"), "lab(20 none none / none)");
  });
  it.skip("[test_computed_value] lab(none none none / 0.5)", () => {
    assert.strictEqual(resolve("lab(none none none / 0.5)"), "lab(none none none / 0.5)");
  });
  it.skip("[test_computed_value] lab(0 0 0 / none)", () => {
    assert.strictEqual(resolve("lab(0 0 0 / none)"), "lab(0 0 0 / none)");
  });
  it.skip("[test_computed_value] lab(calc(NaN) 0 0)", () => {
    assert.strictEqual(resolve("lab(calc(NaN) 0 0)"), "lab(0 0 0)");
  });
  it.skip("[test_computed_value] lab(calc(0 / 0) 0 0)", () => {
    assert.strictEqual(resolve("lab(calc(0 / 0) 0 0)"), "lab(0 0 0)");
  });
  it("[test_computed_value] oklab(0 0 0)", () => {
    assert.strictEqual(resolve("oklab(0 0 0)"), "oklab(0 0 0)");
  });
  it("[test_computed_value] oklab(0 0 0 / 1)", () => {
    assert.strictEqual(resolve("oklab(0 0 0 / 1)"), "oklab(0 0 0)");
  });
  it("[test_computed_value] oklab(0 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("oklab(0 0 0 / 0.5)"), "oklab(0 0 0 / 0.5)");
  });
  it("[test_computed_value] oklab(0.2 0 0.1/0.5)", () => {
    assert.strictEqual(resolve("oklab(0.2 0 0.1/0.5)"), "oklab(0.2 0 0.1 / 0.5)");
  });
  it("[test_computed_value] oklab(0.2 0 0.1/50%)", () => {
    assert.strictEqual(resolve("oklab(0.2 0 0.1/50%)"), "oklab(0.2 0 0.1 / 0.5)");
  });
  it("[test_computed_value] oklab(4 0 0.1/50%)", () => {
    assert.strictEqual(resolve("oklab(4 0 0.1/50%)"), "oklab(1 0 0.1 / 0.5)");
  });
  it("[test_computed_value] oklab(0.5 -1.6 1.6)", () => {
    assert.strictEqual(resolve("oklab(0.5 -1.6 1.6)"), "oklab(0.5 -1.6 1.6)");
  });
  it("[test_computed_value] oklab(0.5 -2 2)", () => {
    assert.strictEqual(resolve("oklab(0.5 -2 2)"), "oklab(0.5 -2 2)");
  });
  it("[test_computed_value] oklab(0 0 0 / -10%)", () => {
    assert.strictEqual(resolve("oklab(0 0 0 / -10%)"), "oklab(0 0 0 / 0)");
  });
  it("[test_computed_value] oklab(0 0 0 / 110%)", () => {
    assert.strictEqual(resolve("oklab(0 0 0 / 110%)"), "oklab(0 0 0)");
  });
  it("[test_computed_value] oklab(0 0 0 / 300%)", () => {
    assert.strictEqual(resolve("oklab(0 0 0 / 300%)"), "oklab(0 0 0)");
  });
  it("[test_computed_value] oklab(-0.4 0 0)", () => {
    assert.strictEqual(resolve("oklab(-0.4 0 0)"), "oklab(0 0 0)");
  });
  it("[test_computed_value] oklab(0.5 -0.2 0)", () => {
    assert.strictEqual(resolve("oklab(0.5 -0.2 0)"), "oklab(0.5 -0.2 0)");
  });
  it("[test_computed_value] oklab(0.5 0 -0.2)", () => {
    assert.strictEqual(resolve("oklab(0.5 0 -0.2)"), "oklab(0.5 0 -0.2)");
  });
  it.skip("[test_computed_value] oklab(calc(0.5 * 3) calc(0.5 - 1) calc(1.5) / calc(-0.5 + 1))", () => {
    assert.strictEqual(resolve("oklab(calc(0.5 * 3) calc(0.5 - 1) calc(1.5) / calc(-0.5 + 1))"), "oklab(1 -0.5 1.5 / 0.5)");
  });
  it.skip("[test_computed_value] oklab(calc(-0.5 * 3) calc(0.5 + 1) calc(-1.5) / calc(-0.5 * 2))", () => {
    assert.strictEqual(resolve("oklab(calc(-0.5 * 3) calc(0.5 + 1) calc(-1.5) / calc(-0.5 * 2))"), "oklab(0 1.5 -1.5 / 0)");
  });
  it.skip("[test_computed_value] oklab(none none none / none)", () => {
    assert.strictEqual(resolve("oklab(none none none / none)"), "oklab(none none none / none)");
  });
  it.skip("[test_computed_value] oklab(none none none)", () => {
    assert.strictEqual(resolve("oklab(none none none)"), "oklab(none none none)");
  });
  it.skip("[test_computed_value] oklab(0.2 none none / none)", () => {
    assert.strictEqual(resolve("oklab(0.2 none none / none)"), "oklab(0.2 none none / none)");
  });
  it.skip("[test_computed_value] oklab(none none none / 0.5)", () => {
    assert.strictEqual(resolve("oklab(none none none / 0.5)"), "oklab(none none none / 0.5)");
  });
  it.skip("[test_computed_value] oklab(0 0 0 / none)", () => {
    assert.strictEqual(resolve("oklab(0 0 0 / none)"), "oklab(0 0 0 / none)");
  });
  it("[test_computed_value] lab(20% -50% 90%/0.5)", () => {
    assert.strictEqual(resolve("lab(20% -50% 90%/0.5)"), "lab(20 -62.5 112.5 / 0.5)");
  });
  it("[test_computed_value] oklab(20% 70% -80%/0.5)", () => {
    assert.strictEqual(resolve("oklab(20% 70% -80%/0.5)"), "oklab(0.2 0.28 -0.32 / 0.5)");
  });
  it.skip("[test_computed_value] oklab(calc(NaN) 0 0)", () => {
    assert.strictEqual(resolve("oklab(calc(NaN) 0 0)"), "oklab(0 0 0)");
  });
  it.skip("[test_computed_value] oklab(calc(0 / 0) 0 0)", () => {
    assert.strictEqual(resolve("oklab(calc(0 / 0) 0 0)"), "oklab(0 0 0)");
  });
  it("[test_computed_value] lch(0 0 0deg)", () => {
    assert.strictEqual(resolve("lch(0 0 0deg)"), "lch(0 0 0)");
  });
  it("[test_computed_value] lch(0 0 0deg / 1)", () => {
    assert.strictEqual(resolve("lch(0 0 0deg / 1)"), "lch(0 0 0)");
  });
  it("[test_computed_value] lch(0 0 0deg / 0.5)", () => {
    assert.strictEqual(resolve("lch(0 0 0deg / 0.5)"), "lch(0 0 0 / 0.5)");
  });
  it("[test_computed_value] lch(100 230 0deg / 0.5)", () => {
    assert.strictEqual(resolve("lch(100 230 0deg / 0.5)"), "lch(100 230 0 / 0.5)");
  });
  it("[test_computed_value] lch(20 50 20deg/0.5)", () => {
    assert.strictEqual(resolve("lch(20 50 20deg/0.5)"), "lch(20 50 20 / 0.5)");
  });
  it("[test_computed_value] lch(20 50 20deg/50%)", () => {
    assert.strictEqual(resolve("lch(20 50 20deg/50%)"), "lch(20 50 20 / 0.5)");
  });
  it("[test_computed_value] lch(10 20 20deg / -10%)", () => {
    assert.strictEqual(resolve("lch(10 20 20deg / -10%)"), "lch(10 20 20 / 0)");
  });
  it("[test_computed_value] lch(10 20 20deg / 110%)", () => {
    assert.strictEqual(resolve("lch(10 20 20deg / 110%)"), "lch(10 20 20)");
  });
  it("[test_computed_value] lch(10 20 1.28rad)", () => {
    assert.strictEqual(resolve("lch(10 20 1.28rad)"), "lch(10 20 73.3386)");
  });
  it("[test_computed_value] lch(10 20 380deg)", () => {
    assert.strictEqual(resolve("lch(10 20 380deg)"), "lch(10 20 20)");
  });
  it("[test_computed_value] lch(10 20 -340deg)", () => {
    assert.strictEqual(resolve("lch(10 20 -340deg)"), "lch(10 20 20)");
  });
  it("[test_computed_value] lch(10 20 740deg)", () => {
    assert.strictEqual(resolve("lch(10 20 740deg)"), "lch(10 20 20)");
  });
  it("[test_computed_value] lch(10 20 -700deg)", () => {
    assert.strictEqual(resolve("lch(10 20 -700deg)"), "lch(10 20 20)");
  });
  it("[test_computed_value] lch(-40 0 0)", () => {
    assert.strictEqual(resolve("lch(-40 0 0)"), "lch(0 0 0)");
  });
  it("[test_computed_value] lch(20 -20 0)", () => {
    assert.strictEqual(resolve("lch(20 -20 0)"), "lch(20 0 0)");
  });
  it("[test_computed_value] lch(0 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("lch(0 0 0 / 0.5)"), "lch(0 0 0 / 0.5)");
  });
  it("[test_computed_value] lch(10 20 20 / 110%)", () => {
    assert.strictEqual(resolve("lch(10 20 20 / 110%)"), "lch(10 20 20)");
  });
  it("[test_computed_value] lch(10 20 -700)", () => {
    assert.strictEqual(resolve("lch(10 20 -700)"), "lch(10 20 20)");
  });
  it.skip("[test_computed_value] lch(calc(50 * 3) calc(0.5 - 1) calc(20deg * 2) / calc(-0.5 + 1))", () => {
    assert.strictEqual(resolve("lch(calc(50 * 3) calc(0.5 - 1) calc(20deg * 2) / calc(-0.5 + 1))"), "lch(100 0 40 / 0.5)");
  });
  it.skip("[test_computed_value] lch(calc(-50 * 3) calc(0.5 + 1) calc(-20deg * 2) / calc(-0.5 * 2))", () => {
    assert.strictEqual(resolve("lch(calc(-50 * 3) calc(0.5 + 1) calc(-20deg * 2) / calc(-0.5 * 2))"), "lch(0 1.5 320 / 0)");
  });
  it.skip("[test_computed_value] lch(none none none / none)", () => {
    assert.strictEqual(resolve("lch(none none none / none)"), "lch(none none none / none)");
  });
  it.skip("[test_computed_value] lch(none none none)", () => {
    assert.strictEqual(resolve("lch(none none none)"), "lch(none none none)");
  });
  it.skip("[test_computed_value] lch(20 none none / none)", () => {
    assert.strictEqual(resolve("lch(20 none none / none)"), "lch(20 none none / none)");
  });
  it.skip("[test_computed_value] lch(none none none / 0.5)", () => {
    assert.strictEqual(resolve("lch(none none none / 0.5)"), "lch(none none none / 0.5)");
  });
  it.skip("[test_computed_value] lch(0 0 0 / none)", () => {
    assert.strictEqual(resolve("lch(0 0 0 / none)"), "lch(0 0 0 / none)");
  });
  it.skip("[test_computed_value] lch(calc(infinity) 0 0)", () => {
    assert.strictEqual(resolve("lch(calc(infinity) 0 0)"), "lch(100 0 0)");
  });
  it.skip("[test_computed_value] lch(calc(-infinity) 0 0)", () => {
    assert.strictEqual(resolve("lch(calc(-infinity) 0 0)"), "lch(0 0 0)");
  });
  it.skip("[test_computed_value] lch(50 calc(infinity) 0)", () => {
    assert.strictEqual(resolve("lch(50 calc(infinity) 0)"), "lch(50 calc(infinity) 0)");
  });
  it.skip("[test_computed_value] lch(50 calc(-infinity) 0)", () => {
    assert.strictEqual(resolve("lch(50 calc(-infinity) 0)"), "lch(50 0 0)");
  });
  it.skip("[test_computed_value] lch(50 10 calc(infinity))", () => {
    assert.strictEqual(resolve("lch(50 10 calc(infinity))"), "lch(50 10 0)");
  });
  it.skip("[test_computed_value] lch(50 10 calc(-infinity))", () => {
    assert.strictEqual(resolve("lch(50 10 calc(-infinity))"), "lch(50 10 0)");
  });
  it.skip("[test_computed_value] lch(calc(NaN) 0 0)", () => {
    assert.strictEqual(resolve("lch(calc(NaN) 0 0)"), "lch(0 0 0)");
  });
  it.skip("[test_computed_value] lch(calc(0 / 0) 0 0)", () => {
    assert.strictEqual(resolve("lch(calc(0 / 0) 0 0)"), "lch(0 0 0)");
  });
  it.skip("[test_computed_value] lch(50 10 calc(0 / 0))", () => {
    assert.strictEqual(resolve("lch(50 10 calc(0 / 0))"), "lch(50 10 0)");
  });
  it.skip("[test_computed_value] lch(50 10 calc(NaN))", () => {
    assert.strictEqual(resolve("lch(50 10 calc(NaN))"), "lch(50 10 0)");
  });
  it("[test_computed_value] oklch(0 0 0deg)", () => {
    assert.strictEqual(resolve("oklch(0 0 0deg)"), "oklch(0 0 0)");
  });
  it("[test_computed_value] oklch(0 0 0deg / 1)", () => {
    assert.strictEqual(resolve("oklch(0 0 0deg / 1)"), "oklch(0 0 0)");
  });
  it("[test_computed_value] oklch(0 0 0deg / 0.5)", () => {
    assert.strictEqual(resolve("oklch(0 0 0deg / 0.5)"), "oklch(0 0 0 / 0.5)");
  });
  it("[test_computed_value] oklch(1 2.3 0deg / 0.5)", () => {
    assert.strictEqual(resolve("oklch(1 2.3 0deg / 0.5)"), "oklch(1 2.3 0 / 0.5)");
  });
  it("[test_computed_value] oklch(0.2 0.5 20deg/0.5)", () => {
    assert.strictEqual(resolve("oklch(0.2 0.5 20deg/0.5)"), "oklch(0.2 0.5 20 / 0.5)");
  });
  it("[test_computed_value] oklch(0.2 0.5 20deg/50%)", () => {
    assert.strictEqual(resolve("oklch(0.2 0.5 20deg/50%)"), "oklch(0.2 0.5 20 / 0.5)");
  });
  it("[test_computed_value] oklch(0.1 0.2 20deg / -10%)", () => {
    assert.strictEqual(resolve("oklch(0.1 0.2 20deg / -10%)"), "oklch(0.1 0.2 20 / 0)");
  });
  it("[test_computed_value] oklch(0.1 0.2 20deg / 110%)", () => {
    assert.strictEqual(resolve("oklch(0.1 0.2 20deg / 110%)"), "oklch(0.1 0.2 20)");
  });
  it("[test_computed_value] oklch(0.1 0.2 1.28rad)", () => {
    assert.strictEqual(resolve("oklch(0.1 0.2 1.28rad)"), "oklch(0.1 0.2 73.3386)");
  });
  it("[test_computed_value] oklch(0.1 0.2 380deg)", () => {
    assert.strictEqual(resolve("oklch(0.1 0.2 380deg)"), "oklch(0.1 0.2 20)");
  });
  it("[test_computed_value] oklch(0.1 0.2 -340deg)", () => {
    assert.strictEqual(resolve("oklch(0.1 0.2 -340deg)"), "oklch(0.1 0.2 20)");
  });
  it("[test_computed_value] oklch(0.1 0.2 740deg)", () => {
    assert.strictEqual(resolve("oklch(0.1 0.2 740deg)"), "oklch(0.1 0.2 20)");
  });
  it("[test_computed_value] oklch(0.1 0.2 -700deg)", () => {
    assert.strictEqual(resolve("oklch(0.1 0.2 -700deg)"), "oklch(0.1 0.2 20)");
  });
  it("[test_computed_value] oklch(-0.4 0 0)", () => {
    assert.strictEqual(resolve("oklch(-0.4 0 0)"), "oklch(0 0 0)");
  });
  it("[test_computed_value] oklch(0.2 -0.2 0)", () => {
    assert.strictEqual(resolve("oklch(0.2 -0.2 0)"), "oklch(0.2 0 0)");
  });
  it("[test_computed_value] oklch(0 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("oklch(0 0 0 / 0.5)"), "oklch(0 0 0 / 0.5)");
  });
  it("[test_computed_value] oklch(0.1 0.2 20 / 110%)", () => {
    assert.strictEqual(resolve("oklch(0.1 0.2 20 / 110%)"), "oklch(0.1 0.2 20)");
  });
  it("[test_computed_value] oklch(0.1 0.2 -700)", () => {
    assert.strictEqual(resolve("oklch(0.1 0.2 -700)"), "oklch(0.1 0.2 20)");
  });
  it.skip("[test_computed_value] oklch(calc(0.5 * 3) calc(0.5 - 1) calc(20deg * 2) / calc(-0.5 + 1))", () => {
    assert.strictEqual(resolve("oklch(calc(0.5 * 3) calc(0.5 - 1) calc(20deg * 2) / calc(-0.5 + 1))"), "oklch(1 0 40 / 0.5)");
  });
  it.skip("[test_computed_value] oklch(calc(-0.5 * 3) calc(0.5 + 1) calc(-20deg * 2) / calc(-0.5 * 2))", () => {
    assert.strictEqual(resolve("oklch(calc(-0.5 * 3) calc(0.5 + 1) calc(-20deg * 2) / calc(-0.5 * 2))"), "oklch(0 1.5 320 / 0)");
  });
  it.skip("[test_computed_value] oklch(none none none / none)", () => {
    assert.strictEqual(resolve("oklch(none none none / none)"), "oklch(none none none / none)");
  });
  it.skip("[test_computed_value] oklch(none none none)", () => {
    assert.strictEqual(resolve("oklch(none none none)"), "oklch(none none none)");
  });
  it.skip("[test_computed_value] oklch(0.2 none none / none)", () => {
    assert.strictEqual(resolve("oklch(0.2 none none / none)"), "oklch(0.2 none none / none)");
  });
  it.skip("[test_computed_value] oklch(none none none / 0.5)", () => {
    assert.strictEqual(resolve("oklch(none none none / 0.5)"), "oklch(none none none / 0.5)");
  });
  it.skip("[test_computed_value] oklch(0 0 0 / none)", () => {
    assert.strictEqual(resolve("oklch(0 0 0 / none)"), "oklch(0 0 0 / none)");
  });
  it("[test_computed_value] lch(20% 80% 10/0.5)", () => {
    assert.strictEqual(resolve("lch(20% 80% 10/0.5)"), "lch(20 120 10 / 0.5)");
  });
  it("[test_computed_value] oklch(20% 60% 10/0.5)", () => {
    assert.strictEqual(resolve("oklch(20% 60% 10/0.5)"), "oklch(0.2 0.24 10 / 0.5)");
  });
  it.skip("[test_computed_value] oklch(calc(infinity) 0 0)", () => {
    assert.strictEqual(resolve("oklch(calc(infinity) 0 0)"), "oklch(1 0 0)");
  });
  it.skip("[test_computed_value] oklch(calc(-infinity) 0 0)", () => {
    assert.strictEqual(resolve("oklch(calc(-infinity) 0 0)"), "oklch(0 0 0)");
  });
  it.skip("[test_computed_value] oklch(0.5 calc(infinity) 0)", () => {
    assert.strictEqual(resolve("oklch(0.5 calc(infinity) 0)"), "oklch(0.5 calc(infinity) 0)");
  });
  it.skip("[test_computed_value] oklch(0.5 calc(-infinity) 0)", () => {
    assert.strictEqual(resolve("oklch(0.5 calc(-infinity) 0)"), "oklch(0.5 0 0)");
  });
  it.skip("[test_computed_value] oklch(0.5 0.1 calc(infinity))", () => {
    assert.strictEqual(resolve("oklch(0.5 0.1 calc(infinity))"), "oklch(0.5 0.1 0)");
  });
  it.skip("[test_computed_value] oklch(0.5 0.1 calc(-infinity))", () => {
    assert.strictEqual(resolve("oklch(0.5 0.1 calc(-infinity))"), "oklch(0.5 0.1 0)");
  });
  it.skip("[test_computed_value] oklch(calc(NaN) 0 0)", () => {
    assert.strictEqual(resolve("oklch(calc(NaN) 0 0)"), "oklch(0 0 0)");
  });
  it.skip("[test_computed_value] oklch(calc(0 / 0) 0 0)", () => {
    assert.strictEqual(resolve("oklch(calc(0 / 0) 0 0)"), "oklch(0 0 0)");
  });
  it.skip("[test_computed_value] oklch(0.5 0.1 calc(0 / 0))", () => {
    assert.strictEqual(resolve("oklch(0.5 0.1 calc(0 / 0))"), "oklch(0.5 0.1 0)");
  });
  it.skip("[test_computed_value] oklch(0.5 0.1 calc(NaN))", () => {
    assert.strictEqual(resolve("oklch(0.5 0.1 calc(NaN))"), "oklch(0.5 0.1 0)");
  });
  it.skip("[test_computed_value] lab(calc(50 + (sign(1em - 10px) * 10)) 30 50 / 50%)", () => {
    assert.strictEqual(resolve("lab(calc(50 + (sign(1em - 10px) * 10)) 30 50 / 50%)"), "lab(60 30 50 / 0.5)");
  });
  it.skip("[test_computed_value] oklab(calc(0.5 + (sign(1em - 10px) * 0.1)) 0.3 0.5 / 50%)", () => {
    assert.strictEqual(resolve("oklab(calc(0.5 + (sign(1em - 10px) * 0.1)) 0.3 0.5 / 50%)"), "oklab(0.6 0.3 0.5 / 0.5)");
  });
  it.skip("[test_computed_value] lab(60 30 50 / calc(50% + (sign(1em - 10px) * 10%)))", () => {
    assert.strictEqual(resolve("lab(60 30 50 / calc(50% + (sign(1em - 10px) * 10%)))"), "lab(60 30 50 / 0.6)");
  });
  it.skip("[test_computed_value] oklab(0.6 0.3 0.5 / calc(50% + (sign(1em - 10px) * 10%)))", () => {
    assert.strictEqual(resolve("oklab(0.6 0.3 0.5 / calc(50% + (sign(1em - 10px) * 10%)))"), "oklab(0.6 0.3 0.5 / 0.6)");
  });
  it.skip("[test_computed_value] lch(calc(50 + (sign(1em - 10px) * 10)) 30 50deg / 50%)", () => {
    assert.strictEqual(resolve("lch(calc(50 + (sign(1em - 10px) * 10)) 30 50deg / 50%)"), "lch(60 30 50 / 0.5)");
  });
  it.skip("[test_computed_value] oklch(calc(0.5 + (sign(1em - 10px) * 0.1)) 0.3 50deg / 50%)", () => {
    assert.strictEqual(resolve("oklch(calc(0.5 + (sign(1em - 10px) * 0.1)) 0.3 50deg / 50%)"), "oklch(0.6 0.3 50 / 0.5)");
  });
  it.skip("[test_computed_value] lch(60 30 50deg / calc(50% + (sign(1em - 10px) * 10%)))", () => {
    assert.strictEqual(resolve("lch(60 30 50deg / calc(50% + (sign(1em - 10px) * 10%)))"), "lch(60 30 50 / 0.6)");
  });
  it.skip("[test_computed_value] oklch(0.6 0.3 50deg / calc(50% + (sign(1em - 10px) * 10%)))", () => {
    assert.strictEqual(resolve("oklch(0.6 0.3 50deg / calc(50% + (sign(1em - 10px) * 10%)))"), "oklch(0.6 0.3 50 / 0.6)");
  });
  it.skip("[test_computed_value] lab(calc(50 + (sign(2cqw - 10px) * 10)) 30 50 / 0.51)", () => {
    assert.strictEqual(resolve("lab(calc(50 + (sign(2cqw - 10px) * 10)) 30 50 / 0.51)"), "lab(60 30 50 / 0.51)");
  });
  it.skip("[test_computed_value] oklab(calc(0.5 + (sign(2cqw - 10px) * 0.1)) 0.3 0.5 / 0.51)", () => {
    assert.strictEqual(resolve("oklab(calc(0.5 + (sign(2cqw - 10px) * 0.1)) 0.3 0.5 / 0.51)"), "oklab(0.6 0.3 0.5 / 0.51)");
  });
  it.skip("[test_computed_value] lch(calc(50 + (sign(2cqw - 10px) * 10)) 30 50 / 0.51)", () => {
    assert.strictEqual(resolve("lch(calc(50 + (sign(2cqw - 10px) * 10)) 30 50 / 0.51)"), "lch(60 30 50 / 0.51)");
  });
  it.skip("[test_computed_value] oklch(calc(0.5 + (sign(2cqw - 10px) * 0.1)) 0.3 50 / 0.51)", () => {
    assert.strictEqual(resolve("oklch(calc(0.5 + (sign(2cqw - 10px) * 0.1)) 0.3 50 / 0.51)"), "oklch(0.6 0.3 50 / 0.51)");
  });
  it.skip("[test_computed_value] lab(calc(50 + (sign(2cqw - 10px) * 10)) 30 50 / 0.52)", () => {
    assert.strictEqual(resolve("lab(calc(50 + (sign(2cqw - 10px) * 10)) 30 50 / 0.52)"), "lab(40 30 50 / 0.52)");
  });
  it.skip("[test_computed_value] oklab(calc(0.5 + (sign(2cqw - 10px) * 0.1)) 0.3 0.5 / 0.52)", () => {
    assert.strictEqual(resolve("oklab(calc(0.5 + (sign(2cqw - 10px) * 0.1)) 0.3 0.5 / 0.52)"), "oklab(0.4 0.3 0.5 / 0.52)");
  });
  it.skip("[test_computed_value] lch(calc(50 + (sign(2cqw - 10px) * 10)) 30 50 / 0.52)", () => {
    assert.strictEqual(resolve("lch(calc(50 + (sign(2cqw - 10px) * 10)) 30 50 / 0.52)"), "lch(40 30 50 / 0.52)");
  });
  it.skip("[test_computed_value] oklch(calc(0.5 + (sign(2cqw - 10px) * 0.1)) 0.3 50 / 0.52)", () => {
    assert.strictEqual(resolve("oklch(calc(0.5 + (sign(2cqw - 10px) * 0.1)) 0.3 50 / 0.52)"), "oklch(0.4 0.3 50 / 0.52)");
  });
});
