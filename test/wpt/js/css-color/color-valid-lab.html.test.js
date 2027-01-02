/**
 * Auto-generated from WPT css/css-color/parsing/
 */
import { assert, describe, it } from 'vitest';
import { resolve } from '../../../../src/index.js';

describe('WPT (css-color): color-valid-lab.html', () => {
  it("[test_valid_value] lab(0 0 0)", () => {
    assert.strictEqual(resolve("lab(0 0 0)", {"format":"specifiedValue"}), "lab(0 0 0)");
  });
  it("[test_valid_value] lab(0 0 0 / 1)", () => {
    assert.strictEqual(resolve("lab(0 0 0 / 1)", {"format":"specifiedValue"}), "lab(0 0 0)");
  });
  it("[test_valid_value] lab(0 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("lab(0 0 0 / 0.5)", {"format":"specifiedValue"}), "lab(0 0 0 / 0.5)");
  });
  it("[test_valid_value] lab(20 0 10/0.5)", () => {
    assert.strictEqual(resolve("lab(20 0 10/0.5)", {"format":"specifiedValue"}), "lab(20 0 10 / 0.5)");
  });
  it("[test_valid_value] lab(20 0 10/50%)", () => {
    assert.strictEqual(resolve("lab(20 0 10/50%)", {"format":"specifiedValue"}), "lab(20 0 10 / 0.5)");
  });
  it("[test_valid_value] lab(400 0 10/50%)", () => {
    assert.strictEqual(resolve("lab(400 0 10/50%)", {"format":"specifiedValue"}), "lab(100 0 10 / 0.5)");
  });
  it("[test_valid_value] lab(50 -160 160)", () => {
    assert.strictEqual(resolve("lab(50 -160 160)", {"format":"specifiedValue"}), "lab(50 -160 160)");
  });
  it("[test_valid_value] lab(50 -200 200)", () => {
    assert.strictEqual(resolve("lab(50 -200 200)", {"format":"specifiedValue"}), "lab(50 -200 200)");
  });
  it("[test_valid_value] lab(0 0 0 / -10%)", () => {
    assert.strictEqual(resolve("lab(0 0 0 / -10%)", {"format":"specifiedValue"}), "lab(0 0 0 / 0)");
  });
  it("[test_valid_value] lab(0 0 0 / 110%)", () => {
    assert.strictEqual(resolve("lab(0 0 0 / 110%)", {"format":"specifiedValue"}), "lab(0 0 0)");
  });
  it("[test_valid_value] lab(0 0 0 / 300%)", () => {
    assert.strictEqual(resolve("lab(0 0 0 / 300%)", {"format":"specifiedValue"}), "lab(0 0 0)");
  });
  it("[test_valid_value] lab(-40 0 0)", () => {
    assert.strictEqual(resolve("lab(-40 0 0)", {"format":"specifiedValue"}), "lab(0 0 0)");
  });
  it("[test_valid_value] lab(50 -20 0)", () => {
    assert.strictEqual(resolve("lab(50 -20 0)", {"format":"specifiedValue"}), "lab(50 -20 0)");
  });
  it("[test_valid_value] lab(50 0 -20)", () => {
    assert.strictEqual(resolve("lab(50 0 -20)", {"format":"specifiedValue"}), "lab(50 0 -20)");
  });
  it("[test_valid_value] lab(50% 50% -20%)", () => {
    assert.strictEqual(resolve("lab(50% 50% -20%)", {"format":"specifiedValue"}), "lab(50 62.5 -25)");
  });
  it("[test_valid_value] lab(50 -20% -20%)", () => {
    assert.strictEqual(resolve("lab(50 -20% -20%)", {"format":"specifiedValue"}), "lab(50 -25 -25)");
  });
  it("[test_valid_value] lab(calc(50 * 3) calc(0.5 - 1) calc(1.5) / calc(-0.5 + 1))", () => {
    assert.strictEqual(resolve("lab(calc(50 * 3) calc(0.5 - 1) calc(1.5) / calc(-0.5 + 1))", {"format":"specifiedValue"}), "lab(calc(150) calc(-0.5) calc(1.5) / calc(0.5))");
  });
  it("[test_valid_value] lab(calc(-50 * 3) calc(0.5 + 1) calc(-1.5) / calc(-0.5 * 2))", () => {
    assert.strictEqual(resolve("lab(calc(-50 * 3) calc(0.5 + 1) calc(-1.5) / calc(-0.5 * 2))", {"format":"specifiedValue"}), "lab(calc(-150) calc(1.5) calc(-1.5) / calc(-1))");
  });
  it("[test_valid_value] lab(calc(50%) 50% 0.5)", () => {
    assert.strictEqual(resolve("lab(calc(50%) 50% 0.5)", {"format":"specifiedValue"}), "lab(calc(50%) 62.5 0.5)");
  });
  it("[test_valid_value] lab(200 calc(50%) 0.5)", () => {
    assert.strictEqual(resolve("lab(200 calc(50%) 0.5)", {"format":"specifiedValue"}), "lab(100 calc(50%) 0.5)");
  });
  it("[test_valid_value] lab(-200 calc(50%) 0.5)", () => {
    assert.strictEqual(resolve("lab(-200 calc(50%) 0.5)", {"format":"specifiedValue"}), "lab(0 calc(50%) 0.5)");
  });
  it("[test_valid_value] lab(none 20 calc(0.5))", () => {
    assert.strictEqual(resolve("lab(none 20 calc(0.5))", {"format":"specifiedValue"}), "lab(none 20 calc(0.5))");
  });
  it("[test_valid_value] lab(none none none / none)", () => {
    assert.strictEqual(resolve("lab(none none none / none)", {"format":"specifiedValue"}), "lab(none none none / none)");
  });
  it("[test_valid_value] lab(none none none)", () => {
    assert.strictEqual(resolve("lab(none none none)", {"format":"specifiedValue"}), "lab(none none none)");
  });
  it("[test_valid_value] lab(20 none none / none)", () => {
    assert.strictEqual(resolve("lab(20 none none / none)", {"format":"specifiedValue"}), "lab(20 none none / none)");
  });
  it("[test_valid_value] lab(none none none / 0.5)", () => {
    assert.strictEqual(resolve("lab(none none none / 0.5)", {"format":"specifiedValue"}), "lab(none none none / 0.5)");
  });
  it("[test_valid_value] lab(0 0 0 / none)", () => {
    assert.strictEqual(resolve("lab(0 0 0 / none)", {"format":"specifiedValue"}), "lab(0 0 0 / none)");
  });
  it("[test_valid_value] lab(calc(infinity) 0 0)", () => {
    assert.strictEqual(resolve("lab(calc(infinity) 0 0)", {"format":"specifiedValue"}), "lab(calc(infinity) 0 0)");
  });
  it("[test_valid_value] lab(50 calc(infinity) 0)", () => {
    assert.strictEqual(resolve("lab(50 calc(infinity) 0)", {"format":"specifiedValue"}), "lab(50 calc(infinity) 0)");
  });
  it("[test_valid_value] lab(50 calc(-infinity) 0)", () => {
    assert.strictEqual(resolve("lab(50 calc(-infinity) 0)", {"format":"specifiedValue"}), "lab(50 calc(-infinity) 0)");
  });
  it("[test_valid_value] lab(calc(NaN) 0 0)", () => {
    assert.strictEqual(resolve("lab(calc(NaN) 0 0)", {"format":"specifiedValue"}), "lab(calc(NaN) 0 0)");
  });
  it("[test_valid_value] lab(calc(0 / 0) 0 0)", () => {
    assert.strictEqual(resolve("lab(calc(0 / 0) 0 0)", {"format":"specifiedValue"}), "lab(calc(NaN) 0 0)");
  });
  it("[test_valid_value] oklab(0 0 0)", () => {
    assert.strictEqual(resolve("oklab(0 0 0)", {"format":"specifiedValue"}), "oklab(0 0 0)");
  });
  it("[test_valid_value] oklab(0 0 0 / 1)", () => {
    assert.strictEqual(resolve("oklab(0 0 0 / 1)", {"format":"specifiedValue"}), "oklab(0 0 0)");
  });
  it("[test_valid_value] oklab(0 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("oklab(0 0 0 / 0.5)", {"format":"specifiedValue"}), "oklab(0 0 0 / 0.5)");
  });
  it("[test_valid_value] oklab(0.2 0 0.1/0.5)", () => {
    assert.strictEqual(resolve("oklab(0.2 0 0.1/0.5)", {"format":"specifiedValue"}), "oklab(0.2 0 0.1 / 0.5)");
  });
  it("[test_valid_value] oklab(0.2 0 0.1/50%)", () => {
    assert.strictEqual(resolve("oklab(0.2 0 0.1/50%)", {"format":"specifiedValue"}), "oklab(0.2 0 0.1 / 0.5)");
  });
  it("[test_valid_value] oklab(4 0 0.1/50%)", () => {
    assert.strictEqual(resolve("oklab(4 0 0.1/50%)", {"format":"specifiedValue"}), "oklab(1 0 0.1 / 0.5)");
  });
  it("[test_valid_value] oklab(0.5 -1.6 1.6)", () => {
    assert.strictEqual(resolve("oklab(0.5 -1.6 1.6)", {"format":"specifiedValue"}), "oklab(0.5 -1.6 1.6)");
  });
  it("[test_valid_value] oklab(0.5 -2 2)", () => {
    assert.strictEqual(resolve("oklab(0.5 -2 2)", {"format":"specifiedValue"}), "oklab(0.5 -2 2)");
  });
  it("[test_valid_value] oklab(0 0 0 / -10%)", () => {
    assert.strictEqual(resolve("oklab(0 0 0 / -10%)", {"format":"specifiedValue"}), "oklab(0 0 0 / 0)");
  });
  it("[test_valid_value] oklab(0 0 0 / 110%)", () => {
    assert.strictEqual(resolve("oklab(0 0 0 / 110%)", {"format":"specifiedValue"}), "oklab(0 0 0)");
  });
  it("[test_valid_value] oklab(0 0 0 / 300%)", () => {
    assert.strictEqual(resolve("oklab(0 0 0 / 300%)", {"format":"specifiedValue"}), "oklab(0 0 0)");
  });
  it("[test_valid_value] oklab(-0.4 0 0)", () => {
    assert.strictEqual(resolve("oklab(-0.4 0 0)", {"format":"specifiedValue"}), "oklab(0 0 0)");
  });
  it("[test_valid_value] oklab(0.5 -2 0)", () => {
    assert.strictEqual(resolve("oklab(0.5 -2 0)", {"format":"specifiedValue"}), "oklab(0.5 -2 0)");
  });
  it("[test_valid_value] oklab(0.5 0 -2)", () => {
    assert.strictEqual(resolve("oklab(0.5 0 -2)", {"format":"specifiedValue"}), "oklab(0.5 0 -2)");
  });
  it("[test_valid_value] oklab(50% 50% -20%)", () => {
    assert.strictEqual(resolve("oklab(50% 50% -20%)", {"format":"specifiedValue"}), "oklab(0.5 0.2 -0.08)");
  });
  it("[test_valid_value] oklab(0.5 -20% -20%)", () => {
    assert.strictEqual(resolve("oklab(0.5 -20% -20%)", {"format":"specifiedValue"}), "oklab(0.5 -0.08 -0.08)");
  });
  it("[test_valid_value] oklab(calc(0.5 * 3) calc(0.5 - 1) calc(1.5) / calc(-0.5 + 1))", () => {
    assert.strictEqual(resolve("oklab(calc(0.5 * 3) calc(0.5 - 1) calc(1.5) / calc(-0.5 + 1))", {"format":"specifiedValue"}), "oklab(calc(1.5) calc(-0.5) calc(1.5) / calc(0.5))");
  });
  it("[test_valid_value] oklab(calc(-0.5 * 3) calc(0.5 + 1) calc(-1.5) / calc(-0.5 * 2))", () => {
    assert.strictEqual(resolve("oklab(calc(-0.5 * 3) calc(0.5 + 1) calc(-1.5) / calc(-0.5 * 2))", {"format":"specifiedValue"}), "oklab(calc(-1.5) calc(1.5) calc(-1.5) / calc(-1))");
  });
  it("[test_valid_value] oklab(calc(50%) 50% 0.5)", () => {
    assert.strictEqual(resolve("oklab(calc(50%) 50% 0.5)", {"format":"specifiedValue"}), "oklab(calc(50%) 0.2 0.5)");
  });
  it("[test_valid_value] oklab(200 calc(50%) 0.5)", () => {
    assert.strictEqual(resolve("oklab(200 calc(50%) 0.5)", {"format":"specifiedValue"}), "oklab(1 calc(50%) 0.5)");
  });
  it("[test_valid_value] oklab(-200 calc(50%) 0.5)", () => {
    assert.strictEqual(resolve("oklab(-200 calc(50%) 0.5)", {"format":"specifiedValue"}), "oklab(0 calc(50%) 0.5)");
  });
  it("[test_valid_value] oklab(none 0.2 calc(0.5))", () => {
    assert.strictEqual(resolve("oklab(none 0.2 calc(0.5))", {"format":"specifiedValue"}), "oklab(none 0.2 calc(0.5))");
  });
  it("[test_valid_value] oklab(none none none / none)", () => {
    assert.strictEqual(resolve("oklab(none none none / none)", {"format":"specifiedValue"}), "oklab(none none none / none)");
  });
  it("[test_valid_value] oklab(none none none)", () => {
    assert.strictEqual(resolve("oklab(none none none)", {"format":"specifiedValue"}), "oklab(none none none)");
  });
  it("[test_valid_value] oklab(0.2 none none / none)", () => {
    assert.strictEqual(resolve("oklab(0.2 none none / none)", {"format":"specifiedValue"}), "oklab(0.2 none none / none)");
  });
  it("[test_valid_value] oklab(none none none / 0.5)", () => {
    assert.strictEqual(resolve("oklab(none none none / 0.5)", {"format":"specifiedValue"}), "oklab(none none none / 0.5)");
  });
  it("[test_valid_value] oklab(0 0 0 / none)", () => {
    assert.strictEqual(resolve("oklab(0 0 0 / none)", {"format":"specifiedValue"}), "oklab(0 0 0 / none)");
  });
  it("[test_valid_value] lab(20% -50% 90%/0.5)", () => {
    assert.strictEqual(resolve("lab(20% -50% 90%/0.5)", {"format":"specifiedValue"}), "lab(20 -62.5 112.5 / 0.5)");
  });
  it("[test_valid_value] oklab(20% 70% -80%/0.5)", () => {
    assert.strictEqual(resolve("oklab(20% 70% -80%/0.5)", {"format":"specifiedValue"}), "oklab(0.2 0.28 -0.32 / 0.5)");
  });
  it("[test_valid_value] oklab(calc(infinity) 0 0)", () => {
    assert.strictEqual(resolve("oklab(calc(infinity) 0 0)", {"format":"specifiedValue"}), "oklab(calc(infinity) 0 0)");
  });
  it("[test_valid_value] oklab(0.5 calc(infinity) 0)", () => {
    assert.strictEqual(resolve("oklab(0.5 calc(infinity) 0)", {"format":"specifiedValue"}), "oklab(0.5 calc(infinity) 0)");
  });
  it("[test_valid_value] oklab(0.5 calc(-infinity) 0)", () => {
    assert.strictEqual(resolve("oklab(0.5 calc(-infinity) 0)", {"format":"specifiedValue"}), "oklab(0.5 calc(-infinity) 0)");
  });
  it("[test_valid_value] oklab(calc(NaN) 0 0)", () => {
    assert.strictEqual(resolve("oklab(calc(NaN) 0 0)", {"format":"specifiedValue"}), "oklab(calc(NaN) 0 0)");
  });
  it("[test_valid_value] oklab(calc(0 / 0) 0 0)", () => {
    assert.strictEqual(resolve("oklab(calc(0 / 0) 0 0)", {"format":"specifiedValue"}), "oklab(calc(NaN) 0 0)");
  });
  it("[test_valid_value] lch(0 0 0deg)", () => {
    assert.strictEqual(resolve("lch(0 0 0deg)", {"format":"specifiedValue"}), "lch(0 0 0)");
  });
  it("[test_valid_value] lch(0 0 0deg / 1)", () => {
    assert.strictEqual(resolve("lch(0 0 0deg / 1)", {"format":"specifiedValue"}), "lch(0 0 0)");
  });
  it("[test_valid_value] lch(0 0 0deg / 0.5)", () => {
    assert.strictEqual(resolve("lch(0 0 0deg / 0.5)", {"format":"specifiedValue"}), "lch(0 0 0 / 0.5)");
  });
  it("[test_valid_value] lch(100 230 0deg / 0.5)", () => {
    assert.strictEqual(resolve("lch(100 230 0deg / 0.5)", {"format":"specifiedValue"}), "lch(100 230 0 / 0.5)");
  });
  it("[test_valid_value] lch(20 50 20deg/0.5)", () => {
    assert.strictEqual(resolve("lch(20 50 20deg/0.5)", {"format":"specifiedValue"}), "lch(20 50 20 / 0.5)");
  });
  it("[test_valid_value] lch(20 50 20deg/50%)", () => {
    assert.strictEqual(resolve("lch(20 50 20deg/50%)", {"format":"specifiedValue"}), "lch(20 50 20 / 0.5)");
  });
  it("[test_valid_value] lch(10 20 20deg / -10%)", () => {
    assert.strictEqual(resolve("lch(10 20 20deg / -10%)", {"format":"specifiedValue"}), "lch(10 20 20 / 0)");
  });
  it("[test_valid_value] lch(10 20 20deg / 110%)", () => {
    assert.strictEqual(resolve("lch(10 20 20deg / 110%)", {"format":"specifiedValue"}), "lch(10 20 20)");
  });
  it("[test_valid_value] lch(10 20 1.28rad)", () => {
    assert.strictEqual(resolve("lch(10 20 1.28rad)", {"format":"specifiedValue"}), "lch(10 20 73.3386)");
  });
  it("[test_valid_value] lch(10 20 380deg)", () => {
    assert.strictEqual(resolve("lch(10 20 380deg)", {"format":"specifiedValue"}), "lch(10 20 20)");
  });
  it("[test_valid_value] lch(10 20 -340deg)", () => {
    assert.strictEqual(resolve("lch(10 20 -340deg)", {"format":"specifiedValue"}), "lch(10 20 20)");
  });
  it("[test_valid_value] lch(10 20 740deg)", () => {
    assert.strictEqual(resolve("lch(10 20 740deg)", {"format":"specifiedValue"}), "lch(10 20 20)");
  });
  it("[test_valid_value] lch(10 20 -700deg)", () => {
    assert.strictEqual(resolve("lch(10 20 -700deg)", {"format":"specifiedValue"}), "lch(10 20 20)");
  });
  it("[test_valid_value] lch(-40 0 0)", () => {
    assert.strictEqual(resolve("lch(-40 0 0)", {"format":"specifiedValue"}), "lch(0 0 0)");
  });
  it("[test_valid_value] lch(20 -20 0)", () => {
    assert.strictEqual(resolve("lch(20 -20 0)", {"format":"specifiedValue"}), "lch(20 0 0)");
  });
  it("[test_valid_value] lch(0 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("lch(0 0 0 / 0.5)", {"format":"specifiedValue"}), "lch(0 0 0 / 0.5)");
  });
  it("[test_valid_value] lch(10 20 20 / 110%)", () => {
    assert.strictEqual(resolve("lch(10 20 20 / 110%)", {"format":"specifiedValue"}), "lch(10 20 20)");
  });
  it("[test_valid_value] lch(10 20 -700)", () => {
    assert.strictEqual(resolve("lch(10 20 -700)", {"format":"specifiedValue"}), "lch(10 20 20)");
  });
  it("[test_valid_value] lch(50% 50% 20)", () => {
    assert.strictEqual(resolve("lch(50% 50% 20)", {"format":"specifiedValue"}), "lch(50 75 20)");
  });
  it("[test_valid_value] lch(0.5 -20% -20)", () => {
    assert.strictEqual(resolve("lch(0.5 -20% -20)", {"format":"specifiedValue"}), "lch(0.5 0 340)");
  });
  it("[test_valid_value] lch(calc(50 * 3) calc(0.5 - 1) calc(20deg * 2) / calc(-0.5 + 1))", () => {
    assert.strictEqual(resolve("lch(calc(50 * 3) calc(0.5 - 1) calc(20deg * 2) / calc(-0.5 + 1))", {"format":"specifiedValue"}), "lch(calc(150) calc(-0.5) calc(40deg) / calc(0.5))");
  });
  it("[test_valid_value] lch(calc(-50 * 3) calc(0.5 + 1) calc(-20deg * 2) / calc(-0.5 * 2))", () => {
    assert.strictEqual(resolve("lch(calc(-50 * 3) calc(0.5 + 1) calc(-20deg * 2) / calc(-0.5 * 2))", {"format":"specifiedValue"}), "lch(calc(-150) calc(1.5) calc(-40deg) / calc(-1))");
  });
  it("[test_valid_value] lch(calc(50%) 50% 0.5)", () => {
    assert.strictEqual(resolve("lch(calc(50%) 50% 0.5)", {"format":"specifiedValue"}), "lch(calc(50%) 75 0.5)");
  });
  it("[test_valid_value] lch(200 calc(50%) 0.5)", () => {
    assert.strictEqual(resolve("lch(200 calc(50%) 0.5)", {"format":"specifiedValue"}), "lch(100 calc(50%) 0.5)");
  });
  it("[test_valid_value] lch(-200 calc(50%) 0.5)", () => {
    assert.strictEqual(resolve("lch(-200 calc(50%) 0.5)", {"format":"specifiedValue"}), "lch(0 calc(50%) 0.5)");
  });
  it("[test_valid_value] lch(calc(50%) -100 0.5)", () => {
    assert.strictEqual(resolve("lch(calc(50%) -100 0.5)", {"format":"specifiedValue"}), "lch(calc(50%) 0 0.5)");
  });
  it("[test_valid_value] lch(none 20 calc(0.5))", () => {
    assert.strictEqual(resolve("lch(none 20 calc(0.5))", {"format":"specifiedValue"}), "lch(none 20 calc(0.5))");
  });
  it("[test_valid_value] lch(none none none / none)", () => {
    assert.strictEqual(resolve("lch(none none none / none)", {"format":"specifiedValue"}), "lch(none none none / none)");
  });
  it("[test_valid_value] lch(none none none)", () => {
    assert.strictEqual(resolve("lch(none none none)", {"format":"specifiedValue"}), "lch(none none none)");
  });
  it("[test_valid_value] lch(20 none none / none)", () => {
    assert.strictEqual(resolve("lch(20 none none / none)", {"format":"specifiedValue"}), "lch(20 none none / none)");
  });
  it("[test_valid_value] lch(none none none / 0.5)", () => {
    assert.strictEqual(resolve("lch(none none none / 0.5)", {"format":"specifiedValue"}), "lch(none none none / 0.5)");
  });
  it("[test_valid_value] lch(0 0 0 / none)", () => {
    assert.strictEqual(resolve("lch(0 0 0 / none)", {"format":"specifiedValue"}), "lch(0 0 0 / none)");
  });
  it("[test_valid_value] lch(calc(infinity) 0 0)", () => {
    assert.strictEqual(resolve("lch(calc(infinity) 0 0)", {"format":"specifiedValue"}), "lch(calc(infinity) 0 0)");
  });
  it("[test_valid_value] lch(50 calc(infinity) 0)", () => {
    assert.strictEqual(resolve("lch(50 calc(infinity) 0)", {"format":"specifiedValue"}), "lch(50 calc(infinity) 0)");
  });
  it("[test_valid_value] lch(50 calc(-infinity) 0)", () => {
    assert.strictEqual(resolve("lch(50 calc(-infinity) 0)", {"format":"specifiedValue"}), "lch(50 calc(-infinity) 0)");
  });
  it("[test_valid_value] lch(50 10 calc(infinity))", () => {
    assert.strictEqual(resolve("lch(50 10 calc(infinity))", {"format":"specifiedValue"}), "lch(50 10 calc(infinity))");
  });
  it("[test_valid_value] lch(50 10 calc(-infinity))", () => {
    assert.strictEqual(resolve("lch(50 10 calc(-infinity))", {"format":"specifiedValue"}), "lch(50 10 calc(-infinity))");
  });
  it("[test_valid_value] lch(calc(NaN) 0 0)", () => {
    assert.strictEqual(resolve("lch(calc(NaN) 0 0)", {"format":"specifiedValue"}), "lch(calc(NaN) 0 0)");
  });
  it("[test_valid_value] lch(calc(0 / 0) 0 0)", () => {
    assert.strictEqual(resolve("lch(calc(0 / 0) 0 0)", {"format":"specifiedValue"}), "lch(calc(NaN) 0 0)");
  });
  it("[test_valid_value] lch(50 10 calc(0 / 0))", () => {
    assert.strictEqual(resolve("lch(50 10 calc(0 / 0))", {"format":"specifiedValue"}), "lch(50 10 calc(NaN))");
  });
  it("[test_valid_value] lch(50 10 calc(NaN))", () => {
    assert.strictEqual(resolve("lch(50 10 calc(NaN))", {"format":"specifiedValue"}), "lch(50 10 calc(NaN))");
  });
  it("[test_valid_value] oklch(0 0 0deg)", () => {
    assert.strictEqual(resolve("oklch(0 0 0deg)", {"format":"specifiedValue"}), "oklch(0 0 0)");
  });
  it("[test_valid_value] oklch(0 0 0deg / 1)", () => {
    assert.strictEqual(resolve("oklch(0 0 0deg / 1)", {"format":"specifiedValue"}), "oklch(0 0 0)");
  });
  it("[test_valid_value] oklch(0 0 0deg / 0.5)", () => {
    assert.strictEqual(resolve("oklch(0 0 0deg / 0.5)", {"format":"specifiedValue"}), "oklch(0 0 0 / 0.5)");
  });
  it("[test_valid_value] oklch(1 2.3 0deg / 0.5)", () => {
    assert.strictEqual(resolve("oklch(1 2.3 0deg / 0.5)", {"format":"specifiedValue"}), "oklch(1 2.3 0 / 0.5)");
  });
  it("[test_valid_value] oklch(0.2 0.5 20deg/0.5)", () => {
    assert.strictEqual(resolve("oklch(0.2 0.5 20deg/0.5)", {"format":"specifiedValue"}), "oklch(0.2 0.5 20 / 0.5)");
  });
  it("[test_valid_value] oklch(0.2 0.5 20deg/50%)", () => {
    assert.strictEqual(resolve("oklch(0.2 0.5 20deg/50%)", {"format":"specifiedValue"}), "oklch(0.2 0.5 20 / 0.5)");
  });
  it("[test_valid_value] oklch(0.1 0.2 20deg / -10%)", () => {
    assert.strictEqual(resolve("oklch(0.1 0.2 20deg / -10%)", {"format":"specifiedValue"}), "oklch(0.1 0.2 20 / 0)");
  });
  it("[test_valid_value] oklch(0.1 0.2 20deg / 110%)", () => {
    assert.strictEqual(resolve("oklch(0.1 0.2 20deg / 110%)", {"format":"specifiedValue"}), "oklch(0.1 0.2 20)");
  });
  it("[test_valid_value] oklch(0.1 0.2 1.28rad)", () => {
    assert.strictEqual(resolve("oklch(0.1 0.2 1.28rad)", {"format":"specifiedValue"}), "oklch(0.1 0.2 73.3386)");
  });
  it("[test_valid_value] oklch(0.1 0.2 380deg)", () => {
    assert.strictEqual(resolve("oklch(0.1 0.2 380deg)", {"format":"specifiedValue"}), "oklch(0.1 0.2 20)");
  });
  it("[test_valid_value] oklch(0.1 0.2 -340deg)", () => {
    assert.strictEqual(resolve("oklch(0.1 0.2 -340deg)", {"format":"specifiedValue"}), "oklch(0.1 0.2 20)");
  });
  it("[test_valid_value] oklch(0.1 0.2 740deg)", () => {
    assert.strictEqual(resolve("oklch(0.1 0.2 740deg)", {"format":"specifiedValue"}), "oklch(0.1 0.2 20)");
  });
  it("[test_valid_value] oklch(0.1 0.2 -700deg)", () => {
    assert.strictEqual(resolve("oklch(0.1 0.2 -700deg)", {"format":"specifiedValue"}), "oklch(0.1 0.2 20)");
  });
  it("[test_valid_value] oklch(-4 0 0)", () => {
    assert.strictEqual(resolve("oklch(-4 0 0)", {"format":"specifiedValue"}), "oklch(0 0 0)");
  });
  it("[test_valid_value] oklch(0.2 -0.2 0)", () => {
    assert.strictEqual(resolve("oklch(0.2 -0.2 0)", {"format":"specifiedValue"}), "oklch(0.2 0 0)");
  });
  it("[test_valid_value] oklch(0 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("oklch(0 0 0 / 0.5)", {"format":"specifiedValue"}), "oklch(0 0 0 / 0.5)");
  });
  it("[test_valid_value] oklch(0.1 0.2 20 / 110%)", () => {
    assert.strictEqual(resolve("oklch(0.1 0.2 20 / 110%)", {"format":"specifiedValue"}), "oklch(0.1 0.2 20)");
  });
  it("[test_valid_value] oklch(0.1 0.2 -700)", () => {
    assert.strictEqual(resolve("oklch(0.1 0.2 -700)", {"format":"specifiedValue"}), "oklch(0.1 0.2 20)");
  });
  it("[test_valid_value] oklch(50% 50% 20)", () => {
    assert.strictEqual(resolve("oklch(50% 50% 20)", {"format":"specifiedValue"}), "oklch(0.5 0.2 20)");
  });
  it("[test_valid_value] oklch(0.5 -20% -20)", () => {
    assert.strictEqual(resolve("oklch(0.5 -20% -20)", {"format":"specifiedValue"}), "oklch(0.5 0 340)");
  });
  it("[test_valid_value] oklch(calc(0.5 * 3) calc(0.5 - 1) calc(20deg * 2) / calc(-0.5 + 1))", () => {
    assert.strictEqual(resolve("oklch(calc(0.5 * 3) calc(0.5 - 1) calc(20deg * 2) / calc(-0.5 + 1))", {"format":"specifiedValue"}), "oklch(calc(1.5) calc(-0.5) calc(40deg) / calc(0.5))");
  });
  it("[test_valid_value] oklch(calc(-0.5 * 3) calc(0.5 + 1) calc(-20deg * 2) / calc(-0.5 * 2))", () => {
    assert.strictEqual(resolve("oklch(calc(-0.5 * 3) calc(0.5 + 1) calc(-20deg * 2) / calc(-0.5 * 2))", {"format":"specifiedValue"}), "oklch(calc(-1.5) calc(1.5) calc(-40deg) / calc(-1))");
  });
  it("[test_valid_value] oklch(calc(50%) 50% 0.5)", () => {
    assert.strictEqual(resolve("oklch(calc(50%) 50% 0.5)", {"format":"specifiedValue"}), "oklch(calc(50%) 0.2 0.5)");
  });
  it("[test_valid_value] oklch(200 calc(50%) 0.5)", () => {
    assert.strictEqual(resolve("oklch(200 calc(50%) 0.5)", {"format":"specifiedValue"}), "oklch(1 calc(50%) 0.5)");
  });
  it("[test_valid_value] oklch(-200 calc(50%) 0.5)", () => {
    assert.strictEqual(resolve("oklch(-200 calc(50%) 0.5)", {"format":"specifiedValue"}), "oklch(0 calc(50%) 0.5)");
  });
  it("[test_valid_value] oklch(calc(50%) -100 0.5)", () => {
    assert.strictEqual(resolve("oklch(calc(50%) -100 0.5)", {"format":"specifiedValue"}), "oklch(calc(50%) 0 0.5)");
  });
  it("[test_valid_value] oklch(none 0.2 calc(0.5))", () => {
    assert.strictEqual(resolve("oklch(none 0.2 calc(0.5))", {"format":"specifiedValue"}), "oklch(none 0.2 calc(0.5))");
  });
  it("[test_valid_value] oklch(none none none / none)", () => {
    assert.strictEqual(resolve("oklch(none none none / none)", {"format":"specifiedValue"}), "oklch(none none none / none)");
  });
  it("[test_valid_value] oklch(none none none)", () => {
    assert.strictEqual(resolve("oklch(none none none)", {"format":"specifiedValue"}), "oklch(none none none)");
  });
  it("[test_valid_value] oklch(0.2 none none / none)", () => {
    assert.strictEqual(resolve("oklch(0.2 none none / none)", {"format":"specifiedValue"}), "oklch(0.2 none none / none)");
  });
  it("[test_valid_value] oklch(none none none / 0.5)", () => {
    assert.strictEqual(resolve("oklch(none none none / 0.5)", {"format":"specifiedValue"}), "oklch(none none none / 0.5)");
  });
  it("[test_valid_value] oklch(0 0 0 / none)", () => {
    assert.strictEqual(resolve("oklch(0 0 0 / none)", {"format":"specifiedValue"}), "oklch(0 0 0 / none)");
  });
  it("[test_valid_value] lch(20% 80% 10/0.5)", () => {
    assert.strictEqual(resolve("lch(20% 80% 10/0.5)", {"format":"specifiedValue"}), "lch(20 120 10 / 0.5)");
  });
  it("[test_valid_value] oklch(20% 60% 10/0.5)", () => {
    assert.strictEqual(resolve("oklch(20% 60% 10/0.5)", {"format":"specifiedValue"}), "oklch(0.2 0.24 10 / 0.5)");
  });
  it("[test_valid_value] oklch(calc(infinity) 0 0)", () => {
    assert.strictEqual(resolve("oklch(calc(infinity) 0 0)", {"format":"specifiedValue"}), "oklch(calc(infinity) 0 0)");
  });
  it("[test_valid_value] oklch(0.5 calc(infinity) 0)", () => {
    assert.strictEqual(resolve("oklch(0.5 calc(infinity) 0)", {"format":"specifiedValue"}), "oklch(0.5 calc(infinity) 0)");
  });
  it("[test_valid_value] oklch(0.5 calc(-infinity) 0)", () => {
    assert.strictEqual(resolve("oklch(0.5 calc(-infinity) 0)", {"format":"specifiedValue"}), "oklch(0.5 calc(-infinity) 0)");
  });
  it("[test_valid_value] oklch(0.5 0.1 calc(infinity))", () => {
    assert.strictEqual(resolve("oklch(0.5 0.1 calc(infinity))", {"format":"specifiedValue"}), "oklch(0.5 0.1 calc(infinity))");
  });
  it("[test_valid_value] oklch(0.5 0.1 calc(-infinity))", () => {
    assert.strictEqual(resolve("oklch(0.5 0.1 calc(-infinity))", {"format":"specifiedValue"}), "oklch(0.5 0.1 calc(-infinity))");
  });
  it("[test_valid_value] oklch(calc(NaN) 0 0)", () => {
    assert.strictEqual(resolve("oklch(calc(NaN) 0 0)", {"format":"specifiedValue"}), "oklch(calc(NaN) 0 0)");
  });
  it("[test_valid_value] oklch(calc(0 / 0) 0 0)", () => {
    assert.strictEqual(resolve("oklch(calc(0 / 0) 0 0)", {"format":"specifiedValue"}), "oklch(calc(NaN) 0 0)");
  });
  it("[test_valid_value] oklch(0.5 0.1 calc(0 / 0))", () => {
    assert.strictEqual(resolve("oklch(0.5 0.1 calc(0 / 0))", {"format":"specifiedValue"}), "oklch(0.5 0.1 calc(NaN))");
  });
  it("[test_valid_value] oklch(0.5 0.1 calc(NaN))", () => {
    assert.strictEqual(resolve("oklch(0.5 0.1 calc(NaN))", {"format":"specifiedValue"}), "oklch(0.5 0.1 calc(NaN))");
  });
  it("[test_valid_value] lab(calc(50 + (sign(1em - 10px) * 10)) 30 50 / 50%)", () => {
    assert.strictEqual(resolve("lab(calc(50 + (sign(1em - 10px) * 10)) 30 50 / 50%)", {"format":"specifiedValue"}), "lab(calc(50 + (10 * sign(1em - 10px))) 30 50 / 0.5)");
  });
  it("[test_valid_value] oklab(calc(0.5 + (sign(1em - 10px) * 0.1)) 0.3 0.5 / 50%)", () => {
    assert.strictEqual(resolve("oklab(calc(0.5 + (sign(1em - 10px) * 0.1)) 0.3 0.5 / 50%)", {"format":"specifiedValue"}), "oklab(calc(0.5 + (0.1 * sign(1em - 10px))) 0.3 0.5 / 0.5)");
  });
  it("[test_valid_value] lab(60 30 50 / calc(50% + (sign(1em - 10px) * 10%)))", () => {
    assert.strictEqual(resolve("lab(60 30 50 / calc(50% + (sign(1em - 10px) * 10%)))", {"format":"specifiedValue"}), "lab(60 30 50 / calc(50% + (10% * sign(1em - 10px))))");
  });
  it("[test_valid_value] oklab(0.6 0.3 0.5 / calc(50% + (sign(1em - 10px) * 10%)))", () => {
    assert.strictEqual(resolve("oklab(0.6 0.3 0.5 / calc(50% + (sign(1em - 10px) * 10%)))", {"format":"specifiedValue"}), "oklab(0.6 0.3 0.5 / calc(50% + (10% * sign(1em - 10px))))");
  });
  it("[test_valid_value] lch(calc(50 + (sign(1em - 10px) * 10)) 30 50deg / 50%)", () => {
    assert.strictEqual(resolve("lch(calc(50 + (sign(1em - 10px) * 10)) 30 50deg / 50%)", {"format":"specifiedValue"}), "lch(calc(50 + (10 * sign(1em - 10px))) 30 50 / 0.5)");
  });
  it("[test_valid_value] oklch(calc(0.5 + (sign(1em - 10px) * 0.1)) 0.3 50deg / 50%)", () => {
    assert.strictEqual(resolve("oklch(calc(0.5 + (sign(1em - 10px) * 0.1)) 0.3 50deg / 50%)", {"format":"specifiedValue"}), "oklch(calc(0.5 + (0.1 * sign(1em - 10px))) 0.3 50 / 0.5)");
  });
  it("[test_valid_value] lch(60 30 50deg / calc(50% + (sign(1em - 10px) * 10%)))", () => {
    assert.strictEqual(resolve("lch(60 30 50deg / calc(50% + (sign(1em - 10px) * 10%)))", {"format":"specifiedValue"}), "lch(60 30 50 / calc(50% + (10% * sign(1em - 10px))))");
  });
  it("[test_valid_value] oklch(0.6 0.3 50deg / calc(50% + (sign(1em - 10px) * 10%)))", () => {
    assert.strictEqual(resolve("oklch(0.6 0.3 50deg / calc(50% + (sign(1em - 10px) * 10%)))", {"format":"specifiedValue"}), "oklch(0.6 0.3 50 / calc(50% + (10% * sign(1em - 10px))))");
  });
});
