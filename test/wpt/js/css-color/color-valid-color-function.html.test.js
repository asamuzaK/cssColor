/**
 * Auto-generated from WPT css/css-color/parsing/
 */
import { assert, describe, it } from 'vitest';
import { resolve } from '../../../../src/index.js';

describe('WPT (css-color): color-valid-color-function.html', () => {
  it("[test_valid_value] color(srgb 0% 0% 0%)", () => {
    assert.strictEqual(resolve("color(srgb 0% 0% 0%)", {"format":"specifiedValue"}), "color(srgb 0 0 0)");
  });
  it("[test_valid_value] color(srgb 10% 10% 10%)", () => {
    assert.strictEqual(resolve("color(srgb 10% 10% 10%)", {"format":"specifiedValue"}), "color(srgb 0.1 0.1 0.1)");
  });
  it("[test_valid_value] color(srgb .2 .2 25%)", () => {
    assert.strictEqual(resolve("color(srgb .2 .2 25%)", {"format":"specifiedValue"}), "color(srgb 0.2 0.2 0.25)");
  });
  it("[test_valid_value] color(srgb 0 0 0 / 1)", () => {
    assert.strictEqual(resolve("color(srgb 0 0 0 / 1)", {"format":"specifiedValue"}), "color(srgb 0 0 0)");
  });
  it("[test_valid_value] color(srgb 0% 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("color(srgb 0% 0 0 / 0.5)", {"format":"specifiedValue"}), "color(srgb 0 0 0 / 0.5)");
  });
  it("[test_valid_value] color(srgb 20% 0 10/0.5)", () => {
    assert.strictEqual(resolve("color(srgb 20% 0 10/0.5)", {"format":"specifiedValue"}), "color(srgb 0.2 0 10 / 0.5)");
  });
  it("[test_valid_value] color(srgb 20% 0 10/50%)", () => {
    assert.strictEqual(resolve("color(srgb 20% 0 10/50%)", {"format":"specifiedValue"}), "color(srgb 0.2 0 10 / 0.5)");
  });
  it("[test_valid_value] color(srgb 400% 0 10/50%)", () => {
    assert.strictEqual(resolve("color(srgb 400% 0 10/50%)", {"format":"specifiedValue"}), "color(srgb 4 0 10 / 0.5)");
  });
  it("[test_valid_value] color(srgb 50% -160 160)", () => {
    assert.strictEqual(resolve("color(srgb 50% -160 160)", {"format":"specifiedValue"}), "color(srgb 0.5 -160 160)");
  });
  it("[test_valid_value] color(srgb 50% -200 200)", () => {
    assert.strictEqual(resolve("color(srgb 50% -200 200)", {"format":"specifiedValue"}), "color(srgb 0.5 -200 200)");
  });
  it("[test_valid_value] color(srgb 0 0 0 / -10%)", () => {
    assert.strictEqual(resolve("color(srgb 0 0 0 / -10%)", {"format":"specifiedValue"}), "color(srgb 0 0 0 / 0)");
  });
  it("[test_valid_value] color(srgb 0 0 0 / 110%)", () => {
    assert.strictEqual(resolve("color(srgb 0 0 0 / 110%)", {"format":"specifiedValue"}), "color(srgb 0 0 0)");
  });
  it("[test_valid_value] color(srgb 0 0 0 / 300%)", () => {
    assert.strictEqual(resolve("color(srgb 0 0 0 / 300%)", {"format":"specifiedValue"}), "color(srgb 0 0 0)");
  });
  it("[test_valid_value] color(srgb 200 200 200)", () => {
    assert.strictEqual(resolve("color(srgb 200 200 200)", {"format":"specifiedValue"}), "color(srgb 200 200 200)");
  });
  it("[test_valid_value] color(srgb 200 200 200 / 200)", () => {
    assert.strictEqual(resolve("color(srgb 200 200 200 / 200)", {"format":"specifiedValue"}), "color(srgb 200 200 200)");
  });
  it("[test_valid_value] color(srgb -200 -200 -200)", () => {
    assert.strictEqual(resolve("color(srgb -200 -200 -200)", {"format":"specifiedValue"}), "color(srgb -200 -200 -200)");
  });
  it("[test_valid_value] color(srgb -200 -200 -200 / -200)", () => {
    assert.strictEqual(resolve("color(srgb -200 -200 -200 / -200)", {"format":"specifiedValue"}), "color(srgb -200 -200 -200 / 0)");
  });
  it("[test_valid_value] color(srgb 200% 200% 200%)", () => {
    assert.strictEqual(resolve("color(srgb 200% 200% 200%)", {"format":"specifiedValue"}), "color(srgb 2 2 2)");
  });
  it("[test_valid_value] color(srgb 200% 200% 200% / 200%)", () => {
    assert.strictEqual(resolve("color(srgb 200% 200% 200% / 200%)", {"format":"specifiedValue"}), "color(srgb 2 2 2)");
  });
  it("[test_valid_value] color(srgb -200% -200% -200% / -200%)", () => {
    assert.strictEqual(resolve("color(srgb -200% -200% -200% / -200%)", {"format":"specifiedValue"}), "color(srgb -2 -2 -2 / 0)");
  });
  it("[test_valid_value] color(srgb calc(0.5 + 1) calc(0.5 - 1) calc(0.5) / calc(-0.5 + 1))", () => {
    assert.strictEqual(resolve("color(srgb calc(0.5 + 1) calc(0.5 - 1) calc(0.5) / calc(-0.5 + 1))", {"format":"specifiedValue"}), "color(srgb calc(1.5) calc(-0.5) calc(0.5) / calc(0.5))");
  });
  it("[test_valid_value] color(srgb calc(50% * 3) calc(-150% / 3) calc(50%) / calc(-50% * 3))", () => {
    assert.strictEqual(resolve("color(srgb calc(50% * 3) calc(-150% / 3) calc(50%) / calc(-50% * 3))", {"format":"specifiedValue"}), "color(srgb calc(150%) calc(-50%) calc(50%) / calc(-150%))");
  });
  it("[test_valid_value] color(srgb calc(50%) 50% 0.5)", () => {
    assert.strictEqual(resolve("color(srgb calc(50%) 50% 0.5)", {"format":"specifiedValue"}), "color(srgb calc(50%) 0.5 0.5)");
  });
  it("[test_valid_value] color(srgb none none none / none)", () => {
    assert.strictEqual(resolve("color(srgb none none none / none)", {"format":"specifiedValue"}), "color(srgb none none none / none)");
  });
  it("[test_valid_value] color(srgb none none none)", () => {
    assert.strictEqual(resolve("color(srgb none none none)", {"format":"specifiedValue"}), "color(srgb none none none)");
  });
  it("[test_valid_value] color(srgb 10% none none / none)", () => {
    assert.strictEqual(resolve("color(srgb 10% none none / none)", {"format":"specifiedValue"}), "color(srgb 0.1 none none / none)");
  });
  it("[test_valid_value] color(srgb none none none / 0.5)", () => {
    assert.strictEqual(resolve("color(srgb none none none / 0.5)", {"format":"specifiedValue"}), "color(srgb none none none / 0.5)");
  });
  it("[test_valid_value] color(srgb 0 0 0 / none)", () => {
    assert.strictEqual(resolve("color(srgb 0 0 0 / none)", {"format":"specifiedValue"}), "color(srgb 0 0 0 / none)");
  });
  it("[test_valid_value] color(srgb 0 calc(infinity) 0)", () => {
    assert.strictEqual(resolve("color(srgb 0 calc(infinity) 0)", {"format":"specifiedValue"}), "color(srgb 0 calc(infinity) 0)");
  });
  it("[test_valid_value] color(srgb 0 calc(-infinity) 0)", () => {
    assert.strictEqual(resolve("color(srgb 0 calc(-infinity) 0)", {"format":"specifiedValue"}), "color(srgb 0 calc(-infinity) 0)");
  });
  it("[test_valid_value] color(srgb calc(NaN) 0 0)", () => {
    assert.strictEqual(resolve("color(srgb calc(NaN) 0 0)", {"format":"specifiedValue"}), "color(srgb calc(NaN) 0 0)");
  });
  it("[test_valid_value] color(srgb calc(0 / 0) 0 0)", () => {
    assert.strictEqual(resolve("color(srgb calc(0 / 0) 0 0)", {"format":"specifiedValue"}), "color(srgb calc(NaN) 0 0)");
  });
  it("[test_valid_value] color(srgb calc(50% + (sign(1em - 10px) * 10%)) 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("color(srgb calc(50% + (sign(1em - 10px) * 10%)) 0 0 / 0.5)", {"format":"specifiedValue"}), "color(srgb calc(50% + (10% * sign(1em - 10px))) 0 0 / 0.5)");
  });
  it("[test_valid_value] color(srgb 0.5 0 0 / calc(50% + (sign(1em - 10px) * 10%)))", () => {
    assert.strictEqual(resolve("color(srgb 0.5 0 0 / calc(50% + (sign(1em - 10px) * 10%)))", {"format":"specifiedValue"}), "color(srgb 0.5 0 0 / calc(50% + (10% * sign(1em - 10px))))");
  });
  it("[test_valid_value] color(srgb-linear 0% 0% 0%)", () => {
    assert.strictEqual(resolve("color(srgb-linear 0% 0% 0%)", {"format":"specifiedValue"}), "color(srgb-linear 0 0 0)");
  });
  it("[test_valid_value] color(srgb-linear 10% 10% 10%)", () => {
    assert.strictEqual(resolve("color(srgb-linear 10% 10% 10%)", {"format":"specifiedValue"}), "color(srgb-linear 0.1 0.1 0.1)");
  });
  it("[test_valid_value] color(srgb-linear .2 .2 25%)", () => {
    assert.strictEqual(resolve("color(srgb-linear .2 .2 25%)", {"format":"specifiedValue"}), "color(srgb-linear 0.2 0.2 0.25)");
  });
  it("[test_valid_value] color(srgb-linear 0 0 0 / 1)", () => {
    assert.strictEqual(resolve("color(srgb-linear 0 0 0 / 1)", {"format":"specifiedValue"}), "color(srgb-linear 0 0 0)");
  });
  it("[test_valid_value] color(srgb-linear 0% 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("color(srgb-linear 0% 0 0 / 0.5)", {"format":"specifiedValue"}), "color(srgb-linear 0 0 0 / 0.5)");
  });
  it("[test_valid_value] color(srgb-linear 20% 0 10/0.5)", () => {
    assert.strictEqual(resolve("color(srgb-linear 20% 0 10/0.5)", {"format":"specifiedValue"}), "color(srgb-linear 0.2 0 10 / 0.5)");
  });
  it("[test_valid_value] color(srgb-linear 20% 0 10/50%)", () => {
    assert.strictEqual(resolve("color(srgb-linear 20% 0 10/50%)", {"format":"specifiedValue"}), "color(srgb-linear 0.2 0 10 / 0.5)");
  });
  it("[test_valid_value] color(srgb-linear 400% 0 10/50%)", () => {
    assert.strictEqual(resolve("color(srgb-linear 400% 0 10/50%)", {"format":"specifiedValue"}), "color(srgb-linear 4 0 10 / 0.5)");
  });
  it("[test_valid_value] color(srgb-linear 50% -160 160)", () => {
    assert.strictEqual(resolve("color(srgb-linear 50% -160 160)", {"format":"specifiedValue"}), "color(srgb-linear 0.5 -160 160)");
  });
  it("[test_valid_value] color(srgb-linear 50% -200 200)", () => {
    assert.strictEqual(resolve("color(srgb-linear 50% -200 200)", {"format":"specifiedValue"}), "color(srgb-linear 0.5 -200 200)");
  });
  it("[test_valid_value] color(srgb-linear 0 0 0 / -10%)", () => {
    assert.strictEqual(resolve("color(srgb-linear 0 0 0 / -10%)", {"format":"specifiedValue"}), "color(srgb-linear 0 0 0 / 0)");
  });
  it("[test_valid_value] color(srgb-linear 0 0 0 / 110%)", () => {
    assert.strictEqual(resolve("color(srgb-linear 0 0 0 / 110%)", {"format":"specifiedValue"}), "color(srgb-linear 0 0 0)");
  });
  it("[test_valid_value] color(srgb-linear 0 0 0 / 300%)", () => {
    assert.strictEqual(resolve("color(srgb-linear 0 0 0 / 300%)", {"format":"specifiedValue"}), "color(srgb-linear 0 0 0)");
  });
  it("[test_valid_value] color(srgb-linear 200 200 200)", () => {
    assert.strictEqual(resolve("color(srgb-linear 200 200 200)", {"format":"specifiedValue"}), "color(srgb-linear 200 200 200)");
  });
  it("[test_valid_value] color(srgb-linear 200 200 200 / 200)", () => {
    assert.strictEqual(resolve("color(srgb-linear 200 200 200 / 200)", {"format":"specifiedValue"}), "color(srgb-linear 200 200 200)");
  });
  it("[test_valid_value] color(srgb-linear -200 -200 -200)", () => {
    assert.strictEqual(resolve("color(srgb-linear -200 -200 -200)", {"format":"specifiedValue"}), "color(srgb-linear -200 -200 -200)");
  });
  it("[test_valid_value] color(srgb-linear -200 -200 -200 / -200)", () => {
    assert.strictEqual(resolve("color(srgb-linear -200 -200 -200 / -200)", {"format":"specifiedValue"}), "color(srgb-linear -200 -200 -200 / 0)");
  });
  it("[test_valid_value] color(srgb-linear 200% 200% 200%)", () => {
    assert.strictEqual(resolve("color(srgb-linear 200% 200% 200%)", {"format":"specifiedValue"}), "color(srgb-linear 2 2 2)");
  });
  it("[test_valid_value] color(srgb-linear 200% 200% 200% / 200%)", () => {
    assert.strictEqual(resolve("color(srgb-linear 200% 200% 200% / 200%)", {"format":"specifiedValue"}), "color(srgb-linear 2 2 2)");
  });
  it("[test_valid_value] color(srgb-linear -200% -200% -200% / -200%)", () => {
    assert.strictEqual(resolve("color(srgb-linear -200% -200% -200% / -200%)", {"format":"specifiedValue"}), "color(srgb-linear -2 -2 -2 / 0)");
  });
  it("[test_valid_value] color(srgb-linear calc(0.5 + 1) calc(0.5 - 1) calc(0.5) / calc(-0.5 + 1))", () => {
    assert.strictEqual(resolve("color(srgb-linear calc(0.5 + 1) calc(0.5 - 1) calc(0.5) / calc(-0.5 + 1))", {"format":"specifiedValue"}), "color(srgb-linear calc(1.5) calc(-0.5) calc(0.5) / calc(0.5))");
  });
  it("[test_valid_value] color(srgb-linear calc(50% * 3) calc(-150% / 3) calc(50%) / calc(-50% * 3))", () => {
    assert.strictEqual(resolve("color(srgb-linear calc(50% * 3) calc(-150% / 3) calc(50%) / calc(-50% * 3))", {"format":"specifiedValue"}), "color(srgb-linear calc(150%) calc(-50%) calc(50%) / calc(-150%))");
  });
  it("[test_valid_value] color(srgb-linear calc(50%) 50% 0.5)", () => {
    assert.strictEqual(resolve("color(srgb-linear calc(50%) 50% 0.5)", {"format":"specifiedValue"}), "color(srgb-linear calc(50%) 0.5 0.5)");
  });
  it("[test_valid_value] color(srgb-linear none none none / none)", () => {
    assert.strictEqual(resolve("color(srgb-linear none none none / none)", {"format":"specifiedValue"}), "color(srgb-linear none none none / none)");
  });
  it("[test_valid_value] color(srgb-linear none none none)", () => {
    assert.strictEqual(resolve("color(srgb-linear none none none)", {"format":"specifiedValue"}), "color(srgb-linear none none none)");
  });
  it("[test_valid_value] color(srgb-linear 10% none none / none)", () => {
    assert.strictEqual(resolve("color(srgb-linear 10% none none / none)", {"format":"specifiedValue"}), "color(srgb-linear 0.1 none none / none)");
  });
  it("[test_valid_value] color(srgb-linear none none none / 0.5)", () => {
    assert.strictEqual(resolve("color(srgb-linear none none none / 0.5)", {"format":"specifiedValue"}), "color(srgb-linear none none none / 0.5)");
  });
  it("[test_valid_value] color(srgb-linear 0 0 0 / none)", () => {
    assert.strictEqual(resolve("color(srgb-linear 0 0 0 / none)", {"format":"specifiedValue"}), "color(srgb-linear 0 0 0 / none)");
  });
  it("[test_valid_value] color(srgb-linear 0 calc(infinity) 0)", () => {
    assert.strictEqual(resolve("color(srgb-linear 0 calc(infinity) 0)", {"format":"specifiedValue"}), "color(srgb-linear 0 calc(infinity) 0)");
  });
  it("[test_valid_value] color(srgb-linear 0 calc(-infinity) 0)", () => {
    assert.strictEqual(resolve("color(srgb-linear 0 calc(-infinity) 0)", {"format":"specifiedValue"}), "color(srgb-linear 0 calc(-infinity) 0)");
  });
  it("[test_valid_value] color(srgb-linear calc(NaN) 0 0)", () => {
    assert.strictEqual(resolve("color(srgb-linear calc(NaN) 0 0)", {"format":"specifiedValue"}), "color(srgb-linear calc(NaN) 0 0)");
  });
  it("[test_valid_value] color(srgb-linear calc(0 / 0) 0 0)", () => {
    assert.strictEqual(resolve("color(srgb-linear calc(0 / 0) 0 0)", {"format":"specifiedValue"}), "color(srgb-linear calc(NaN) 0 0)");
  });
  it("[test_valid_value] color(srgb-linear calc(50% + (sign(1em - 10px) * 10%)) 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("color(srgb-linear calc(50% + (sign(1em - 10px) * 10%)) 0 0 / 0.5)", {"format":"specifiedValue"}), "color(srgb-linear calc(50% + (10% * sign(1em - 10px))) 0 0 / 0.5)");
  });
  it("[test_valid_value] color(srgb-linear 0.5 0 0 / calc(50% + (sign(1em - 10px) * 10%)))", () => {
    assert.strictEqual(resolve("color(srgb-linear 0.5 0 0 / calc(50% + (sign(1em - 10px) * 10%)))", {"format":"specifiedValue"}), "color(srgb-linear 0.5 0 0 / calc(50% + (10% * sign(1em - 10px))))");
  });
  it("[test_valid_value] color(a98-rgb 0% 0% 0%)", () => {
    assert.strictEqual(resolve("color(a98-rgb 0% 0% 0%)", {"format":"specifiedValue"}), "color(a98-rgb 0 0 0)");
  });
  it("[test_valid_value] color(a98-rgb 10% 10% 10%)", () => {
    assert.strictEqual(resolve("color(a98-rgb 10% 10% 10%)", {"format":"specifiedValue"}), "color(a98-rgb 0.1 0.1 0.1)");
  });
  it("[test_valid_value] color(a98-rgb .2 .2 25%)", () => {
    assert.strictEqual(resolve("color(a98-rgb .2 .2 25%)", {"format":"specifiedValue"}), "color(a98-rgb 0.2 0.2 0.25)");
  });
  it("[test_valid_value] color(a98-rgb 0 0 0 / 1)", () => {
    assert.strictEqual(resolve("color(a98-rgb 0 0 0 / 1)", {"format":"specifiedValue"}), "color(a98-rgb 0 0 0)");
  });
  it("[test_valid_value] color(a98-rgb 0% 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("color(a98-rgb 0% 0 0 / 0.5)", {"format":"specifiedValue"}), "color(a98-rgb 0 0 0 / 0.5)");
  });
  it("[test_valid_value] color(a98-rgb 20% 0 10/0.5)", () => {
    assert.strictEqual(resolve("color(a98-rgb 20% 0 10/0.5)", {"format":"specifiedValue"}), "color(a98-rgb 0.2 0 10 / 0.5)");
  });
  it("[test_valid_value] color(a98-rgb 20% 0 10/50%)", () => {
    assert.strictEqual(resolve("color(a98-rgb 20% 0 10/50%)", {"format":"specifiedValue"}), "color(a98-rgb 0.2 0 10 / 0.5)");
  });
  it("[test_valid_value] color(a98-rgb 400% 0 10/50%)", () => {
    assert.strictEqual(resolve("color(a98-rgb 400% 0 10/50%)", {"format":"specifiedValue"}), "color(a98-rgb 4 0 10 / 0.5)");
  });
  it("[test_valid_value] color(a98-rgb 50% -160 160)", () => {
    assert.strictEqual(resolve("color(a98-rgb 50% -160 160)", {"format":"specifiedValue"}), "color(a98-rgb 0.5 -160 160)");
  });
  it("[test_valid_value] color(a98-rgb 50% -200 200)", () => {
    assert.strictEqual(resolve("color(a98-rgb 50% -200 200)", {"format":"specifiedValue"}), "color(a98-rgb 0.5 -200 200)");
  });
  it("[test_valid_value] color(a98-rgb 0 0 0 / -10%)", () => {
    assert.strictEqual(resolve("color(a98-rgb 0 0 0 / -10%)", {"format":"specifiedValue"}), "color(a98-rgb 0 0 0 / 0)");
  });
  it("[test_valid_value] color(a98-rgb 0 0 0 / 110%)", () => {
    assert.strictEqual(resolve("color(a98-rgb 0 0 0 / 110%)", {"format":"specifiedValue"}), "color(a98-rgb 0 0 0)");
  });
  it("[test_valid_value] color(a98-rgb 0 0 0 / 300%)", () => {
    assert.strictEqual(resolve("color(a98-rgb 0 0 0 / 300%)", {"format":"specifiedValue"}), "color(a98-rgb 0 0 0)");
  });
  it("[test_valid_value] color(a98-rgb 200 200 200)", () => {
    assert.strictEqual(resolve("color(a98-rgb 200 200 200)", {"format":"specifiedValue"}), "color(a98-rgb 200 200 200)");
  });
  it("[test_valid_value] color(a98-rgb 200 200 200 / 200)", () => {
    assert.strictEqual(resolve("color(a98-rgb 200 200 200 / 200)", {"format":"specifiedValue"}), "color(a98-rgb 200 200 200)");
  });
  it("[test_valid_value] color(a98-rgb -200 -200 -200)", () => {
    assert.strictEqual(resolve("color(a98-rgb -200 -200 -200)", {"format":"specifiedValue"}), "color(a98-rgb -200 -200 -200)");
  });
  it("[test_valid_value] color(a98-rgb -200 -200 -200 / -200)", () => {
    assert.strictEqual(resolve("color(a98-rgb -200 -200 -200 / -200)", {"format":"specifiedValue"}), "color(a98-rgb -200 -200 -200 / 0)");
  });
  it("[test_valid_value] color(a98-rgb 200% 200% 200%)", () => {
    assert.strictEqual(resolve("color(a98-rgb 200% 200% 200%)", {"format":"specifiedValue"}), "color(a98-rgb 2 2 2)");
  });
  it("[test_valid_value] color(a98-rgb 200% 200% 200% / 200%)", () => {
    assert.strictEqual(resolve("color(a98-rgb 200% 200% 200% / 200%)", {"format":"specifiedValue"}), "color(a98-rgb 2 2 2)");
  });
  it("[test_valid_value] color(a98-rgb -200% -200% -200% / -200%)", () => {
    assert.strictEqual(resolve("color(a98-rgb -200% -200% -200% / -200%)", {"format":"specifiedValue"}), "color(a98-rgb -2 -2 -2 / 0)");
  });
  it("[test_valid_value] color(a98-rgb calc(0.5 + 1) calc(0.5 - 1) calc(0.5) / calc(-0.5 + 1))", () => {
    assert.strictEqual(resolve("color(a98-rgb calc(0.5 + 1) calc(0.5 - 1) calc(0.5) / calc(-0.5 + 1))", {"format":"specifiedValue"}), "color(a98-rgb calc(1.5) calc(-0.5) calc(0.5) / calc(0.5))");
  });
  it("[test_valid_value] color(a98-rgb calc(50% * 3) calc(-150% / 3) calc(50%) / calc(-50% * 3))", () => {
    assert.strictEqual(resolve("color(a98-rgb calc(50% * 3) calc(-150% / 3) calc(50%) / calc(-50% * 3))", {"format":"specifiedValue"}), "color(a98-rgb calc(150%) calc(-50%) calc(50%) / calc(-150%))");
  });
  it("[test_valid_value] color(a98-rgb calc(50%) 50% 0.5)", () => {
    assert.strictEqual(resolve("color(a98-rgb calc(50%) 50% 0.5)", {"format":"specifiedValue"}), "color(a98-rgb calc(50%) 0.5 0.5)");
  });
  it("[test_valid_value] color(a98-rgb none none none / none)", () => {
    assert.strictEqual(resolve("color(a98-rgb none none none / none)", {"format":"specifiedValue"}), "color(a98-rgb none none none / none)");
  });
  it("[test_valid_value] color(a98-rgb none none none)", () => {
    assert.strictEqual(resolve("color(a98-rgb none none none)", {"format":"specifiedValue"}), "color(a98-rgb none none none)");
  });
  it("[test_valid_value] color(a98-rgb 10% none none / none)", () => {
    assert.strictEqual(resolve("color(a98-rgb 10% none none / none)", {"format":"specifiedValue"}), "color(a98-rgb 0.1 none none / none)");
  });
  it("[test_valid_value] color(a98-rgb none none none / 0.5)", () => {
    assert.strictEqual(resolve("color(a98-rgb none none none / 0.5)", {"format":"specifiedValue"}), "color(a98-rgb none none none / 0.5)");
  });
  it("[test_valid_value] color(a98-rgb 0 0 0 / none)", () => {
    assert.strictEqual(resolve("color(a98-rgb 0 0 0 / none)", {"format":"specifiedValue"}), "color(a98-rgb 0 0 0 / none)");
  });
  it("[test_valid_value] color(a98-rgb 0 calc(infinity) 0)", () => {
    assert.strictEqual(resolve("color(a98-rgb 0 calc(infinity) 0)", {"format":"specifiedValue"}), "color(a98-rgb 0 calc(infinity) 0)");
  });
  it("[test_valid_value] color(a98-rgb 0 calc(-infinity) 0)", () => {
    assert.strictEqual(resolve("color(a98-rgb 0 calc(-infinity) 0)", {"format":"specifiedValue"}), "color(a98-rgb 0 calc(-infinity) 0)");
  });
  it("[test_valid_value] color(a98-rgb calc(NaN) 0 0)", () => {
    assert.strictEqual(resolve("color(a98-rgb calc(NaN) 0 0)", {"format":"specifiedValue"}), "color(a98-rgb calc(NaN) 0 0)");
  });
  it("[test_valid_value] color(a98-rgb calc(0 / 0) 0 0)", () => {
    assert.strictEqual(resolve("color(a98-rgb calc(0 / 0) 0 0)", {"format":"specifiedValue"}), "color(a98-rgb calc(NaN) 0 0)");
  });
  it("[test_valid_value] color(a98-rgb calc(50% + (sign(1em - 10px) * 10%)) 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("color(a98-rgb calc(50% + (sign(1em - 10px) * 10%)) 0 0 / 0.5)", {"format":"specifiedValue"}), "color(a98-rgb calc(50% + (10% * sign(1em - 10px))) 0 0 / 0.5)");
  });
  it("[test_valid_value] color(a98-rgb 0.5 0 0 / calc(50% + (sign(1em - 10px) * 10%)))", () => {
    assert.strictEqual(resolve("color(a98-rgb 0.5 0 0 / calc(50% + (sign(1em - 10px) * 10%)))", {"format":"specifiedValue"}), "color(a98-rgb 0.5 0 0 / calc(50% + (10% * sign(1em - 10px))))");
  });
  it("[test_valid_value] color(rec2020 0% 0% 0%)", () => {
    assert.strictEqual(resolve("color(rec2020 0% 0% 0%)", {"format":"specifiedValue"}), "color(rec2020 0 0 0)");
  });
  it("[test_valid_value] color(rec2020 10% 10% 10%)", () => {
    assert.strictEqual(resolve("color(rec2020 10% 10% 10%)", {"format":"specifiedValue"}), "color(rec2020 0.1 0.1 0.1)");
  });
  it("[test_valid_value] color(rec2020 .2 .2 25%)", () => {
    assert.strictEqual(resolve("color(rec2020 .2 .2 25%)", {"format":"specifiedValue"}), "color(rec2020 0.2 0.2 0.25)");
  });
  it("[test_valid_value] color(rec2020 0 0 0 / 1)", () => {
    assert.strictEqual(resolve("color(rec2020 0 0 0 / 1)", {"format":"specifiedValue"}), "color(rec2020 0 0 0)");
  });
  it("[test_valid_value] color(rec2020 0% 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("color(rec2020 0% 0 0 / 0.5)", {"format":"specifiedValue"}), "color(rec2020 0 0 0 / 0.5)");
  });
  it("[test_valid_value] color(rec2020 20% 0 10/0.5)", () => {
    assert.strictEqual(resolve("color(rec2020 20% 0 10/0.5)", {"format":"specifiedValue"}), "color(rec2020 0.2 0 10 / 0.5)");
  });
  it("[test_valid_value] color(rec2020 20% 0 10/50%)", () => {
    assert.strictEqual(resolve("color(rec2020 20% 0 10/50%)", {"format":"specifiedValue"}), "color(rec2020 0.2 0 10 / 0.5)");
  });
  it("[test_valid_value] color(rec2020 400% 0 10/50%)", () => {
    assert.strictEqual(resolve("color(rec2020 400% 0 10/50%)", {"format":"specifiedValue"}), "color(rec2020 4 0 10 / 0.5)");
  });
  it("[test_valid_value] color(rec2020 50% -160 160)", () => {
    assert.strictEqual(resolve("color(rec2020 50% -160 160)", {"format":"specifiedValue"}), "color(rec2020 0.5 -160 160)");
  });
  it("[test_valid_value] color(rec2020 50% -200 200)", () => {
    assert.strictEqual(resolve("color(rec2020 50% -200 200)", {"format":"specifiedValue"}), "color(rec2020 0.5 -200 200)");
  });
  it("[test_valid_value] color(rec2020 0 0 0 / -10%)", () => {
    assert.strictEqual(resolve("color(rec2020 0 0 0 / -10%)", {"format":"specifiedValue"}), "color(rec2020 0 0 0 / 0)");
  });
  it("[test_valid_value] color(rec2020 0 0 0 / 110%)", () => {
    assert.strictEqual(resolve("color(rec2020 0 0 0 / 110%)", {"format":"specifiedValue"}), "color(rec2020 0 0 0)");
  });
  it("[test_valid_value] color(rec2020 0 0 0 / 300%)", () => {
    assert.strictEqual(resolve("color(rec2020 0 0 0 / 300%)", {"format":"specifiedValue"}), "color(rec2020 0 0 0)");
  });
  it("[test_valid_value] color(rec2020 200 200 200)", () => {
    assert.strictEqual(resolve("color(rec2020 200 200 200)", {"format":"specifiedValue"}), "color(rec2020 200 200 200)");
  });
  it("[test_valid_value] color(rec2020 200 200 200 / 200)", () => {
    assert.strictEqual(resolve("color(rec2020 200 200 200 / 200)", {"format":"specifiedValue"}), "color(rec2020 200 200 200)");
  });
  it("[test_valid_value] color(rec2020 -200 -200 -200)", () => {
    assert.strictEqual(resolve("color(rec2020 -200 -200 -200)", {"format":"specifiedValue"}), "color(rec2020 -200 -200 -200)");
  });
  it("[test_valid_value] color(rec2020 -200 -200 -200 / -200)", () => {
    assert.strictEqual(resolve("color(rec2020 -200 -200 -200 / -200)", {"format":"specifiedValue"}), "color(rec2020 -200 -200 -200 / 0)");
  });
  it("[test_valid_value] color(rec2020 200% 200% 200%)", () => {
    assert.strictEqual(resolve("color(rec2020 200% 200% 200%)", {"format":"specifiedValue"}), "color(rec2020 2 2 2)");
  });
  it("[test_valid_value] color(rec2020 200% 200% 200% / 200%)", () => {
    assert.strictEqual(resolve("color(rec2020 200% 200% 200% / 200%)", {"format":"specifiedValue"}), "color(rec2020 2 2 2)");
  });
  it("[test_valid_value] color(rec2020 -200% -200% -200% / -200%)", () => {
    assert.strictEqual(resolve("color(rec2020 -200% -200% -200% / -200%)", {"format":"specifiedValue"}), "color(rec2020 -2 -2 -2 / 0)");
  });
  it("[test_valid_value] color(rec2020 calc(0.5 + 1) calc(0.5 - 1) calc(0.5) / calc(-0.5 + 1))", () => {
    assert.strictEqual(resolve("color(rec2020 calc(0.5 + 1) calc(0.5 - 1) calc(0.5) / calc(-0.5 + 1))", {"format":"specifiedValue"}), "color(rec2020 calc(1.5) calc(-0.5) calc(0.5) / calc(0.5))");
  });
  it("[test_valid_value] color(rec2020 calc(50% * 3) calc(-150% / 3) calc(50%) / calc(-50% * 3))", () => {
    assert.strictEqual(resolve("color(rec2020 calc(50% * 3) calc(-150% / 3) calc(50%) / calc(-50% * 3))", {"format":"specifiedValue"}), "color(rec2020 calc(150%) calc(-50%) calc(50%) / calc(-150%))");
  });
  it("[test_valid_value] color(rec2020 calc(50%) 50% 0.5)", () => {
    assert.strictEqual(resolve("color(rec2020 calc(50%) 50% 0.5)", {"format":"specifiedValue"}), "color(rec2020 calc(50%) 0.5 0.5)");
  });
  it("[test_valid_value] color(rec2020 none none none / none)", () => {
    assert.strictEqual(resolve("color(rec2020 none none none / none)", {"format":"specifiedValue"}), "color(rec2020 none none none / none)");
  });
  it("[test_valid_value] color(rec2020 none none none)", () => {
    assert.strictEqual(resolve("color(rec2020 none none none)", {"format":"specifiedValue"}), "color(rec2020 none none none)");
  });
  it("[test_valid_value] color(rec2020 10% none none / none)", () => {
    assert.strictEqual(resolve("color(rec2020 10% none none / none)", {"format":"specifiedValue"}), "color(rec2020 0.1 none none / none)");
  });
  it("[test_valid_value] color(rec2020 none none none / 0.5)", () => {
    assert.strictEqual(resolve("color(rec2020 none none none / 0.5)", {"format":"specifiedValue"}), "color(rec2020 none none none / 0.5)");
  });
  it("[test_valid_value] color(rec2020 0 0 0 / none)", () => {
    assert.strictEqual(resolve("color(rec2020 0 0 0 / none)", {"format":"specifiedValue"}), "color(rec2020 0 0 0 / none)");
  });
  it("[test_valid_value] color(rec2020 0 calc(infinity) 0)", () => {
    assert.strictEqual(resolve("color(rec2020 0 calc(infinity) 0)", {"format":"specifiedValue"}), "color(rec2020 0 calc(infinity) 0)");
  });
  it("[test_valid_value] color(rec2020 0 calc(-infinity) 0)", () => {
    assert.strictEqual(resolve("color(rec2020 0 calc(-infinity) 0)", {"format":"specifiedValue"}), "color(rec2020 0 calc(-infinity) 0)");
  });
  it("[test_valid_value] color(rec2020 calc(NaN) 0 0)", () => {
    assert.strictEqual(resolve("color(rec2020 calc(NaN) 0 0)", {"format":"specifiedValue"}), "color(rec2020 calc(NaN) 0 0)");
  });
  it("[test_valid_value] color(rec2020 calc(0 / 0) 0 0)", () => {
    assert.strictEqual(resolve("color(rec2020 calc(0 / 0) 0 0)", {"format":"specifiedValue"}), "color(rec2020 calc(NaN) 0 0)");
  });
  it("[test_valid_value] color(rec2020 calc(50% + (sign(1em - 10px) * 10%)) 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("color(rec2020 calc(50% + (sign(1em - 10px) * 10%)) 0 0 / 0.5)", {"format":"specifiedValue"}), "color(rec2020 calc(50% + (10% * sign(1em - 10px))) 0 0 / 0.5)");
  });
  it("[test_valid_value] color(rec2020 0.5 0 0 / calc(50% + (sign(1em - 10px) * 10%)))", () => {
    assert.strictEqual(resolve("color(rec2020 0.5 0 0 / calc(50% + (sign(1em - 10px) * 10%)))", {"format":"specifiedValue"}), "color(rec2020 0.5 0 0 / calc(50% + (10% * sign(1em - 10px))))");
  });
  it("[test_valid_value] color(prophoto-rgb 0% 0% 0%)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 0% 0% 0%)", {"format":"specifiedValue"}), "color(prophoto-rgb 0 0 0)");
  });
  it("[test_valid_value] color(prophoto-rgb 10% 10% 10%)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 10% 10% 10%)", {"format":"specifiedValue"}), "color(prophoto-rgb 0.1 0.1 0.1)");
  });
  it("[test_valid_value] color(prophoto-rgb .2 .2 25%)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb .2 .2 25%)", {"format":"specifiedValue"}), "color(prophoto-rgb 0.2 0.2 0.25)");
  });
  it("[test_valid_value] color(prophoto-rgb 0 0 0 / 1)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 0 0 0 / 1)", {"format":"specifiedValue"}), "color(prophoto-rgb 0 0 0)");
  });
  it("[test_valid_value] color(prophoto-rgb 0% 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 0% 0 0 / 0.5)", {"format":"specifiedValue"}), "color(prophoto-rgb 0 0 0 / 0.5)");
  });
  it("[test_valid_value] color(prophoto-rgb 20% 0 10/0.5)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 20% 0 10/0.5)", {"format":"specifiedValue"}), "color(prophoto-rgb 0.2 0 10 / 0.5)");
  });
  it("[test_valid_value] color(prophoto-rgb 20% 0 10/50%)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 20% 0 10/50%)", {"format":"specifiedValue"}), "color(prophoto-rgb 0.2 0 10 / 0.5)");
  });
  it("[test_valid_value] color(prophoto-rgb 400% 0 10/50%)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 400% 0 10/50%)", {"format":"specifiedValue"}), "color(prophoto-rgb 4 0 10 / 0.5)");
  });
  it("[test_valid_value] color(prophoto-rgb 50% -160 160)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 50% -160 160)", {"format":"specifiedValue"}), "color(prophoto-rgb 0.5 -160 160)");
  });
  it("[test_valid_value] color(prophoto-rgb 50% -200 200)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 50% -200 200)", {"format":"specifiedValue"}), "color(prophoto-rgb 0.5 -200 200)");
  });
  it("[test_valid_value] color(prophoto-rgb 0 0 0 / -10%)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 0 0 0 / -10%)", {"format":"specifiedValue"}), "color(prophoto-rgb 0 0 0 / 0)");
  });
  it("[test_valid_value] color(prophoto-rgb 0 0 0 / 110%)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 0 0 0 / 110%)", {"format":"specifiedValue"}), "color(prophoto-rgb 0 0 0)");
  });
  it("[test_valid_value] color(prophoto-rgb 0 0 0 / 300%)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 0 0 0 / 300%)", {"format":"specifiedValue"}), "color(prophoto-rgb 0 0 0)");
  });
  it("[test_valid_value] color(prophoto-rgb 200 200 200)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 200 200 200)", {"format":"specifiedValue"}), "color(prophoto-rgb 200 200 200)");
  });
  it("[test_valid_value] color(prophoto-rgb 200 200 200 / 200)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 200 200 200 / 200)", {"format":"specifiedValue"}), "color(prophoto-rgb 200 200 200)");
  });
  it("[test_valid_value] color(prophoto-rgb -200 -200 -200)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb -200 -200 -200)", {"format":"specifiedValue"}), "color(prophoto-rgb -200 -200 -200)");
  });
  it("[test_valid_value] color(prophoto-rgb -200 -200 -200 / -200)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb -200 -200 -200 / -200)", {"format":"specifiedValue"}), "color(prophoto-rgb -200 -200 -200 / 0)");
  });
  it("[test_valid_value] color(prophoto-rgb 200% 200% 200%)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 200% 200% 200%)", {"format":"specifiedValue"}), "color(prophoto-rgb 2 2 2)");
  });
  it("[test_valid_value] color(prophoto-rgb 200% 200% 200% / 200%)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 200% 200% 200% / 200%)", {"format":"specifiedValue"}), "color(prophoto-rgb 2 2 2)");
  });
  it("[test_valid_value] color(prophoto-rgb -200% -200% -200% / -200%)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb -200% -200% -200% / -200%)", {"format":"specifiedValue"}), "color(prophoto-rgb -2 -2 -2 / 0)");
  });
  it("[test_valid_value] color(prophoto-rgb calc(0.5 + 1) calc(0.5 - 1) calc(0.5) / calc(-0.5 + 1))", () => {
    assert.strictEqual(resolve("color(prophoto-rgb calc(0.5 + 1) calc(0.5 - 1) calc(0.5) / calc(-0.5 + 1))", {"format":"specifiedValue"}), "color(prophoto-rgb calc(1.5) calc(-0.5) calc(0.5) / calc(0.5))");
  });
  it("[test_valid_value] color(prophoto-rgb calc(50% * 3) calc(-150% / 3) calc(50%) / calc(-50% * 3))", () => {
    assert.strictEqual(resolve("color(prophoto-rgb calc(50% * 3) calc(-150% / 3) calc(50%) / calc(-50% * 3))", {"format":"specifiedValue"}), "color(prophoto-rgb calc(150%) calc(-50%) calc(50%) / calc(-150%))");
  });
  it("[test_valid_value] color(prophoto-rgb calc(50%) 50% 0.5)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb calc(50%) 50% 0.5)", {"format":"specifiedValue"}), "color(prophoto-rgb calc(50%) 0.5 0.5)");
  });
  it("[test_valid_value] color(prophoto-rgb none none none / none)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb none none none / none)", {"format":"specifiedValue"}), "color(prophoto-rgb none none none / none)");
  });
  it("[test_valid_value] color(prophoto-rgb none none none)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb none none none)", {"format":"specifiedValue"}), "color(prophoto-rgb none none none)");
  });
  it("[test_valid_value] color(prophoto-rgb 10% none none / none)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 10% none none / none)", {"format":"specifiedValue"}), "color(prophoto-rgb 0.1 none none / none)");
  });
  it("[test_valid_value] color(prophoto-rgb none none none / 0.5)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb none none none / 0.5)", {"format":"specifiedValue"}), "color(prophoto-rgb none none none / 0.5)");
  });
  it("[test_valid_value] color(prophoto-rgb 0 0 0 / none)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 0 0 0 / none)", {"format":"specifiedValue"}), "color(prophoto-rgb 0 0 0 / none)");
  });
  it("[test_valid_value] color(prophoto-rgb 0 calc(infinity) 0)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 0 calc(infinity) 0)", {"format":"specifiedValue"}), "color(prophoto-rgb 0 calc(infinity) 0)");
  });
  it("[test_valid_value] color(prophoto-rgb 0 calc(-infinity) 0)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 0 calc(-infinity) 0)", {"format":"specifiedValue"}), "color(prophoto-rgb 0 calc(-infinity) 0)");
  });
  it("[test_valid_value] color(prophoto-rgb calc(NaN) 0 0)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb calc(NaN) 0 0)", {"format":"specifiedValue"}), "color(prophoto-rgb calc(NaN) 0 0)");
  });
  it("[test_valid_value] color(prophoto-rgb calc(0 / 0) 0 0)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb calc(0 / 0) 0 0)", {"format":"specifiedValue"}), "color(prophoto-rgb calc(NaN) 0 0)");
  });
  it("[test_valid_value] color(prophoto-rgb calc(50% + (sign(1em - 10px) * 10%)) 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb calc(50% + (sign(1em - 10px) * 10%)) 0 0 / 0.5)", {"format":"specifiedValue"}), "color(prophoto-rgb calc(50% + (10% * sign(1em - 10px))) 0 0 / 0.5)");
  });
  it("[test_valid_value] color(prophoto-rgb 0.5 0 0 / calc(50% + (sign(1em - 10px) * 10%)))", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 0.5 0 0 / calc(50% + (sign(1em - 10px) * 10%)))", {"format":"specifiedValue"}), "color(prophoto-rgb 0.5 0 0 / calc(50% + (10% * sign(1em - 10px))))");
  });
  it("[test_valid_value] color(display-p3 0% 0% 0%)", () => {
    assert.strictEqual(resolve("color(display-p3 0% 0% 0%)", {"format":"specifiedValue"}), "color(display-p3 0 0 0)");
  });
  it("[test_valid_value] color(display-p3 10% 10% 10%)", () => {
    assert.strictEqual(resolve("color(display-p3 10% 10% 10%)", {"format":"specifiedValue"}), "color(display-p3 0.1 0.1 0.1)");
  });
  it("[test_valid_value] color(display-p3 .2 .2 25%)", () => {
    assert.strictEqual(resolve("color(display-p3 .2 .2 25%)", {"format":"specifiedValue"}), "color(display-p3 0.2 0.2 0.25)");
  });
  it("[test_valid_value] color(display-p3 0 0 0 / 1)", () => {
    assert.strictEqual(resolve("color(display-p3 0 0 0 / 1)", {"format":"specifiedValue"}), "color(display-p3 0 0 0)");
  });
  it("[test_valid_value] color(display-p3 0% 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("color(display-p3 0% 0 0 / 0.5)", {"format":"specifiedValue"}), "color(display-p3 0 0 0 / 0.5)");
  });
  it("[test_valid_value] color(display-p3 20% 0 10/0.5)", () => {
    assert.strictEqual(resolve("color(display-p3 20% 0 10/0.5)", {"format":"specifiedValue"}), "color(display-p3 0.2 0 10 / 0.5)");
  });
  it("[test_valid_value] color(display-p3 20% 0 10/50%)", () => {
    assert.strictEqual(resolve("color(display-p3 20% 0 10/50%)", {"format":"specifiedValue"}), "color(display-p3 0.2 0 10 / 0.5)");
  });
  it("[test_valid_value] color(display-p3 400% 0 10/50%)", () => {
    assert.strictEqual(resolve("color(display-p3 400% 0 10/50%)", {"format":"specifiedValue"}), "color(display-p3 4 0 10 / 0.5)");
  });
  it("[test_valid_value] color(display-p3 50% -160 160)", () => {
    assert.strictEqual(resolve("color(display-p3 50% -160 160)", {"format":"specifiedValue"}), "color(display-p3 0.5 -160 160)");
  });
  it("[test_valid_value] color(display-p3 50% -200 200)", () => {
    assert.strictEqual(resolve("color(display-p3 50% -200 200)", {"format":"specifiedValue"}), "color(display-p3 0.5 -200 200)");
  });
  it("[test_valid_value] color(display-p3 0 0 0 / -10%)", () => {
    assert.strictEqual(resolve("color(display-p3 0 0 0 / -10%)", {"format":"specifiedValue"}), "color(display-p3 0 0 0 / 0)");
  });
  it("[test_valid_value] color(display-p3 0 0 0 / 110%)", () => {
    assert.strictEqual(resolve("color(display-p3 0 0 0 / 110%)", {"format":"specifiedValue"}), "color(display-p3 0 0 0)");
  });
  it("[test_valid_value] color(display-p3 0 0 0 / 300%)", () => {
    assert.strictEqual(resolve("color(display-p3 0 0 0 / 300%)", {"format":"specifiedValue"}), "color(display-p3 0 0 0)");
  });
  it("[test_valid_value] color(display-p3 200 200 200)", () => {
    assert.strictEqual(resolve("color(display-p3 200 200 200)", {"format":"specifiedValue"}), "color(display-p3 200 200 200)");
  });
  it("[test_valid_value] color(display-p3 200 200 200 / 200)", () => {
    assert.strictEqual(resolve("color(display-p3 200 200 200 / 200)", {"format":"specifiedValue"}), "color(display-p3 200 200 200)");
  });
  it("[test_valid_value] color(display-p3 -200 -200 -200)", () => {
    assert.strictEqual(resolve("color(display-p3 -200 -200 -200)", {"format":"specifiedValue"}), "color(display-p3 -200 -200 -200)");
  });
  it("[test_valid_value] color(display-p3 -200 -200 -200 / -200)", () => {
    assert.strictEqual(resolve("color(display-p3 -200 -200 -200 / -200)", {"format":"specifiedValue"}), "color(display-p3 -200 -200 -200 / 0)");
  });
  it("[test_valid_value] color(display-p3 200% 200% 200%)", () => {
    assert.strictEqual(resolve("color(display-p3 200% 200% 200%)", {"format":"specifiedValue"}), "color(display-p3 2 2 2)");
  });
  it("[test_valid_value] color(display-p3 200% 200% 200% / 200%)", () => {
    assert.strictEqual(resolve("color(display-p3 200% 200% 200% / 200%)", {"format":"specifiedValue"}), "color(display-p3 2 2 2)");
  });
  it("[test_valid_value] color(display-p3 -200% -200% -200% / -200%)", () => {
    assert.strictEqual(resolve("color(display-p3 -200% -200% -200% / -200%)", {"format":"specifiedValue"}), "color(display-p3 -2 -2 -2 / 0)");
  });
  it("[test_valid_value] color(display-p3 calc(0.5 + 1) calc(0.5 - 1) calc(0.5) / calc(-0.5 + 1))", () => {
    assert.strictEqual(resolve("color(display-p3 calc(0.5 + 1) calc(0.5 - 1) calc(0.5) / calc(-0.5 + 1))", {"format":"specifiedValue"}), "color(display-p3 calc(1.5) calc(-0.5) calc(0.5) / calc(0.5))");
  });
  it("[test_valid_value] color(display-p3 calc(50% * 3) calc(-150% / 3) calc(50%) / calc(-50% * 3))", () => {
    assert.strictEqual(resolve("color(display-p3 calc(50% * 3) calc(-150% / 3) calc(50%) / calc(-50% * 3))", {"format":"specifiedValue"}), "color(display-p3 calc(150%) calc(-50%) calc(50%) / calc(-150%))");
  });
  it("[test_valid_value] color(display-p3 calc(50%) 50% 0.5)", () => {
    assert.strictEqual(resolve("color(display-p3 calc(50%) 50% 0.5)", {"format":"specifiedValue"}), "color(display-p3 calc(50%) 0.5 0.5)");
  });
  it("[test_valid_value] color(display-p3 none none none / none)", () => {
    assert.strictEqual(resolve("color(display-p3 none none none / none)", {"format":"specifiedValue"}), "color(display-p3 none none none / none)");
  });
  it("[test_valid_value] color(display-p3 none none none)", () => {
    assert.strictEqual(resolve("color(display-p3 none none none)", {"format":"specifiedValue"}), "color(display-p3 none none none)");
  });
  it("[test_valid_value] color(display-p3 10% none none / none)", () => {
    assert.strictEqual(resolve("color(display-p3 10% none none / none)", {"format":"specifiedValue"}), "color(display-p3 0.1 none none / none)");
  });
  it("[test_valid_value] color(display-p3 none none none / 0.5)", () => {
    assert.strictEqual(resolve("color(display-p3 none none none / 0.5)", {"format":"specifiedValue"}), "color(display-p3 none none none / 0.5)");
  });
  it("[test_valid_value] color(display-p3 0 0 0 / none)", () => {
    assert.strictEqual(resolve("color(display-p3 0 0 0 / none)", {"format":"specifiedValue"}), "color(display-p3 0 0 0 / none)");
  });
  it("[test_valid_value] color(display-p3 0 calc(infinity) 0)", () => {
    assert.strictEqual(resolve("color(display-p3 0 calc(infinity) 0)", {"format":"specifiedValue"}), "color(display-p3 0 calc(infinity) 0)");
  });
  it("[test_valid_value] color(display-p3 0 calc(-infinity) 0)", () => {
    assert.strictEqual(resolve("color(display-p3 0 calc(-infinity) 0)", {"format":"specifiedValue"}), "color(display-p3 0 calc(-infinity) 0)");
  });
  it("[test_valid_value] color(display-p3 calc(NaN) 0 0)", () => {
    assert.strictEqual(resolve("color(display-p3 calc(NaN) 0 0)", {"format":"specifiedValue"}), "color(display-p3 calc(NaN) 0 0)");
  });
  it("[test_valid_value] color(display-p3 calc(0 / 0) 0 0)", () => {
    assert.strictEqual(resolve("color(display-p3 calc(0 / 0) 0 0)", {"format":"specifiedValue"}), "color(display-p3 calc(NaN) 0 0)");
  });
  it("[test_valid_value] color(display-p3 calc(50% + (sign(1em - 10px) * 10%)) 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("color(display-p3 calc(50% + (sign(1em - 10px) * 10%)) 0 0 / 0.5)", {"format":"specifiedValue"}), "color(display-p3 calc(50% + (10% * sign(1em - 10px))) 0 0 / 0.5)");
  });
  it("[test_valid_value] color(display-p3 0.5 0 0 / calc(50% + (sign(1em - 10px) * 10%)))", () => {
    assert.strictEqual(resolve("color(display-p3 0.5 0 0 / calc(50% + (sign(1em - 10px) * 10%)))", {"format":"specifiedValue"}), "color(display-p3 0.5 0 0 / calc(50% + (10% * sign(1em - 10px))))");
  });
  it("[test_valid_value] color(display-p3-linear 0% 0% 0%)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 0% 0% 0%)", {"format":"specifiedValue"}), "color(display-p3-linear 0 0 0)");
  });
  it("[test_valid_value] color(display-p3-linear 10% 10% 10%)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 10% 10% 10%)", {"format":"specifiedValue"}), "color(display-p3-linear 0.1 0.1 0.1)");
  });
  it("[test_valid_value] color(display-p3-linear .2 .2 25%)", () => {
    assert.strictEqual(resolve("color(display-p3-linear .2 .2 25%)", {"format":"specifiedValue"}), "color(display-p3-linear 0.2 0.2 0.25)");
  });
  it("[test_valid_value] color(display-p3-linear 0 0 0 / 1)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 0 0 0 / 1)", {"format":"specifiedValue"}), "color(display-p3-linear 0 0 0)");
  });
  it("[test_valid_value] color(display-p3-linear 0% 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 0% 0 0 / 0.5)", {"format":"specifiedValue"}), "color(display-p3-linear 0 0 0 / 0.5)");
  });
  it("[test_valid_value] color(display-p3-linear 20% 0 10/0.5)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 20% 0 10/0.5)", {"format":"specifiedValue"}), "color(display-p3-linear 0.2 0 10 / 0.5)");
  });
  it("[test_valid_value] color(display-p3-linear 20% 0 10/50%)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 20% 0 10/50%)", {"format":"specifiedValue"}), "color(display-p3-linear 0.2 0 10 / 0.5)");
  });
  it("[test_valid_value] color(display-p3-linear 400% 0 10/50%)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 400% 0 10/50%)", {"format":"specifiedValue"}), "color(display-p3-linear 4 0 10 / 0.5)");
  });
  it("[test_valid_value] color(display-p3-linear 50% -160 160)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 50% -160 160)", {"format":"specifiedValue"}), "color(display-p3-linear 0.5 -160 160)");
  });
  it("[test_valid_value] color(display-p3-linear 50% -200 200)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 50% -200 200)", {"format":"specifiedValue"}), "color(display-p3-linear 0.5 -200 200)");
  });
  it("[test_valid_value] color(display-p3-linear 0 0 0 / -10%)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 0 0 0 / -10%)", {"format":"specifiedValue"}), "color(display-p3-linear 0 0 0 / 0)");
  });
  it("[test_valid_value] color(display-p3-linear 0 0 0 / 110%)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 0 0 0 / 110%)", {"format":"specifiedValue"}), "color(display-p3-linear 0 0 0)");
  });
  it("[test_valid_value] color(display-p3-linear 0 0 0 / 300%)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 0 0 0 / 300%)", {"format":"specifiedValue"}), "color(display-p3-linear 0 0 0)");
  });
  it("[test_valid_value] color(display-p3-linear 200 200 200)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 200 200 200)", {"format":"specifiedValue"}), "color(display-p3-linear 200 200 200)");
  });
  it("[test_valid_value] color(display-p3-linear 200 200 200 / 200)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 200 200 200 / 200)", {"format":"specifiedValue"}), "color(display-p3-linear 200 200 200)");
  });
  it("[test_valid_value] color(display-p3-linear -200 -200 -200)", () => {
    assert.strictEqual(resolve("color(display-p3-linear -200 -200 -200)", {"format":"specifiedValue"}), "color(display-p3-linear -200 -200 -200)");
  });
  it("[test_valid_value] color(display-p3-linear -200 -200 -200 / -200)", () => {
    assert.strictEqual(resolve("color(display-p3-linear -200 -200 -200 / -200)", {"format":"specifiedValue"}), "color(display-p3-linear -200 -200 -200 / 0)");
  });
  it("[test_valid_value] color(display-p3-linear 200% 200% 200%)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 200% 200% 200%)", {"format":"specifiedValue"}), "color(display-p3-linear 2 2 2)");
  });
  it("[test_valid_value] color(display-p3-linear 200% 200% 200% / 200%)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 200% 200% 200% / 200%)", {"format":"specifiedValue"}), "color(display-p3-linear 2 2 2)");
  });
  it("[test_valid_value] color(display-p3-linear -200% -200% -200% / -200%)", () => {
    assert.strictEqual(resolve("color(display-p3-linear -200% -200% -200% / -200%)", {"format":"specifiedValue"}), "color(display-p3-linear -2 -2 -2 / 0)");
  });
  it("[test_valid_value] color(display-p3-linear calc(0.5 + 1) calc(0.5 - 1) calc(0.5) / calc(-0.5 + 1))", () => {
    assert.strictEqual(resolve("color(display-p3-linear calc(0.5 + 1) calc(0.5 - 1) calc(0.5) / calc(-0.5 + 1))", {"format":"specifiedValue"}), "color(display-p3-linear calc(1.5) calc(-0.5) calc(0.5) / calc(0.5))");
  });
  it("[test_valid_value] color(display-p3-linear calc(50% * 3) calc(-150% / 3) calc(50%) / calc(-50% * 3))", () => {
    assert.strictEqual(resolve("color(display-p3-linear calc(50% * 3) calc(-150% / 3) calc(50%) / calc(-50% * 3))", {"format":"specifiedValue"}), "color(display-p3-linear calc(150%) calc(-50%) calc(50%) / calc(-150%))");
  });
  it("[test_valid_value] color(display-p3-linear calc(50%) 50% 0.5)", () => {
    assert.strictEqual(resolve("color(display-p3-linear calc(50%) 50% 0.5)", {"format":"specifiedValue"}), "color(display-p3-linear calc(50%) 0.5 0.5)");
  });
  it("[test_valid_value] color(display-p3-linear none none none / none)", () => {
    assert.strictEqual(resolve("color(display-p3-linear none none none / none)", {"format":"specifiedValue"}), "color(display-p3-linear none none none / none)");
  });
  it("[test_valid_value] color(display-p3-linear none none none)", () => {
    assert.strictEqual(resolve("color(display-p3-linear none none none)", {"format":"specifiedValue"}), "color(display-p3-linear none none none)");
  });
  it("[test_valid_value] color(display-p3-linear 10% none none / none)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 10% none none / none)", {"format":"specifiedValue"}), "color(display-p3-linear 0.1 none none / none)");
  });
  it("[test_valid_value] color(display-p3-linear none none none / 0.5)", () => {
    assert.strictEqual(resolve("color(display-p3-linear none none none / 0.5)", {"format":"specifiedValue"}), "color(display-p3-linear none none none / 0.5)");
  });
  it("[test_valid_value] color(display-p3-linear 0 0 0 / none)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 0 0 0 / none)", {"format":"specifiedValue"}), "color(display-p3-linear 0 0 0 / none)");
  });
  it("[test_valid_value] color(display-p3-linear 0 calc(infinity) 0)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 0 calc(infinity) 0)", {"format":"specifiedValue"}), "color(display-p3-linear 0 calc(infinity) 0)");
  });
  it("[test_valid_value] color(display-p3-linear 0 calc(-infinity) 0)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 0 calc(-infinity) 0)", {"format":"specifiedValue"}), "color(display-p3-linear 0 calc(-infinity) 0)");
  });
  it("[test_valid_value] color(display-p3-linear calc(NaN) 0 0)", () => {
    assert.strictEqual(resolve("color(display-p3-linear calc(NaN) 0 0)", {"format":"specifiedValue"}), "color(display-p3-linear calc(NaN) 0 0)");
  });
  it("[test_valid_value] color(display-p3-linear calc(0 / 0) 0 0)", () => {
    assert.strictEqual(resolve("color(display-p3-linear calc(0 / 0) 0 0)", {"format":"specifiedValue"}), "color(display-p3-linear calc(NaN) 0 0)");
  });
  it("[test_valid_value] color(display-p3-linear calc(50% + (sign(1em - 10px) * 10%)) 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("color(display-p3-linear calc(50% + (sign(1em - 10px) * 10%)) 0 0 / 0.5)", {"format":"specifiedValue"}), "color(display-p3-linear calc(50% + (10% * sign(1em - 10px))) 0 0 / 0.5)");
  });
  it("[test_valid_value] color(display-p3-linear 0.5 0 0 / calc(50% + (sign(1em - 10px) * 10%)))", () => {
    assert.strictEqual(resolve("color(display-p3-linear 0.5 0 0 / calc(50% + (sign(1em - 10px) * 10%)))", {"format":"specifiedValue"}), "color(display-p3-linear 0.5 0 0 / calc(50% + (10% * sign(1em - 10px))))");
  });
  it("[test_valid_value] color(xyz 0% 0% 0%)", () => {
    assert.strictEqual(resolve("color(xyz 0% 0% 0%)", {"format":"specifiedValue"}), "color(xyz-d65 0 0 0)");
  });
  it("[test_valid_value] color(xyz 10% 10% 10%)", () => {
    assert.strictEqual(resolve("color(xyz 10% 10% 10%)", {"format":"specifiedValue"}), "color(xyz-d65 0.1 0.1 0.1)");
  });
  it("[test_valid_value] color(xyz .2 .2 25%)", () => {
    assert.strictEqual(resolve("color(xyz .2 .2 25%)", {"format":"specifiedValue"}), "color(xyz-d65 0.2 0.2 0.25)");
  });
  it("[test_valid_value] color(xyz 0 0 0 / 1)", () => {
    assert.strictEqual(resolve("color(xyz 0 0 0 / 1)", {"format":"specifiedValue"}), "color(xyz-d65 0 0 0)");
  });
  it("[test_valid_value] color(xyz 0% 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("color(xyz 0% 0 0 / 0.5)", {"format":"specifiedValue"}), "color(xyz-d65 0 0 0 / 0.5)");
  });
  it("[test_valid_value] color(xyz 20% 0 10/0.5)", () => {
    assert.strictEqual(resolve("color(xyz 20% 0 10/0.5)", {"format":"specifiedValue"}), "color(xyz-d65 0.2 0 10 / 0.5)");
  });
  it("[test_valid_value] color(xyz 20% 0 10/50%)", () => {
    assert.strictEqual(resolve("color(xyz 20% 0 10/50%)", {"format":"specifiedValue"}), "color(xyz-d65 0.2 0 10 / 0.5)");
  });
  it("[test_valid_value] color(xyz 400% 0 10/50%)", () => {
    assert.strictEqual(resolve("color(xyz 400% 0 10/50%)", {"format":"specifiedValue"}), "color(xyz-d65 4 0 10 / 0.5)");
  });
  it("[test_valid_value] color(xyz 50% -160 160)", () => {
    assert.strictEqual(resolve("color(xyz 50% -160 160)", {"format":"specifiedValue"}), "color(xyz-d65 0.5 -160 160)");
  });
  it("[test_valid_value] color(xyz 50% -200 200)", () => {
    assert.strictEqual(resolve("color(xyz 50% -200 200)", {"format":"specifiedValue"}), "color(xyz-d65 0.5 -200 200)");
  });
  it("[test_valid_value] color(xyz 0 0 0 / -10%)", () => {
    assert.strictEqual(resolve("color(xyz 0 0 0 / -10%)", {"format":"specifiedValue"}), "color(xyz-d65 0 0 0 / 0)");
  });
  it("[test_valid_value] color(xyz 0 0 0 / 110%)", () => {
    assert.strictEqual(resolve("color(xyz 0 0 0 / 110%)", {"format":"specifiedValue"}), "color(xyz-d65 0 0 0)");
  });
  it("[test_valid_value] color(xyz 0 0 0 / 300%)", () => {
    assert.strictEqual(resolve("color(xyz 0 0 0 / 300%)", {"format":"specifiedValue"}), "color(xyz-d65 0 0 0)");
  });
  it("[test_valid_value] color(xyz 200 200 200)", () => {
    assert.strictEqual(resolve("color(xyz 200 200 200)", {"format":"specifiedValue"}), "color(xyz-d65 200 200 200)");
  });
  it("[test_valid_value] color(xyz 200 200 200 / 200)", () => {
    assert.strictEqual(resolve("color(xyz 200 200 200 / 200)", {"format":"specifiedValue"}), "color(xyz-d65 200 200 200)");
  });
  it("[test_valid_value] color(xyz -200 -200 -200)", () => {
    assert.strictEqual(resolve("color(xyz -200 -200 -200)", {"format":"specifiedValue"}), "color(xyz-d65 -200 -200 -200)");
  });
  it("[test_valid_value] color(xyz -200 -200 -200 / -200)", () => {
    assert.strictEqual(resolve("color(xyz -200 -200 -200 / -200)", {"format":"specifiedValue"}), "color(xyz-d65 -200 -200 -200 / 0)");
  });
  it("[test_valid_value] color(xyz 200% 200% 200%)", () => {
    assert.strictEqual(resolve("color(xyz 200% 200% 200%)", {"format":"specifiedValue"}), "color(xyz-d65 2 2 2)");
  });
  it("[test_valid_value] color(xyz 200% 200% 200% / 200%)", () => {
    assert.strictEqual(resolve("color(xyz 200% 200% 200% / 200%)", {"format":"specifiedValue"}), "color(xyz-d65 2 2 2)");
  });
  it("[test_valid_value] color(xyz -200% -200% -200% / -200%)", () => {
    assert.strictEqual(resolve("color(xyz -200% -200% -200% / -200%)", {"format":"specifiedValue"}), "color(xyz-d65 -2 -2 -2 / 0)");
  });
  it("[test_valid_value] color(xyz calc(0.5 + 1) calc(0.5 - 1) calc(0.5) / calc(-0.5 + 1))", () => {
    assert.strictEqual(resolve("color(xyz calc(0.5 + 1) calc(0.5 - 1) calc(0.5) / calc(-0.5 + 1))", {"format":"specifiedValue"}), "color(xyz-d65 calc(1.5) calc(-0.5) calc(0.5) / calc(0.5))");
  });
  it("[test_valid_value] color(xyz calc(50% * 3) calc(-150% / 3) calc(50%) / calc(-50% * 3))", () => {
    assert.strictEqual(resolve("color(xyz calc(50% * 3) calc(-150% / 3) calc(50%) / calc(-50% * 3))", {"format":"specifiedValue"}), "color(xyz-d65 calc(150%) calc(-50%) calc(50%) / calc(-150%))");
  });
  it("[test_valid_value] color(xyz calc(50%) 50% 0.5)", () => {
    assert.strictEqual(resolve("color(xyz calc(50%) 50% 0.5)", {"format":"specifiedValue"}), "color(xyz-d65 calc(50%) 0.5 0.5)");
  });
  it("[test_valid_value] color(xyz none none none / none)", () => {
    assert.strictEqual(resolve("color(xyz none none none / none)", {"format":"specifiedValue"}), "color(xyz-d65 none none none / none)");
  });
  it("[test_valid_value] color(xyz none none none)", () => {
    assert.strictEqual(resolve("color(xyz none none none)", {"format":"specifiedValue"}), "color(xyz-d65 none none none)");
  });
  it("[test_valid_value] color(xyz 10% none none / none)", () => {
    assert.strictEqual(resolve("color(xyz 10% none none / none)", {"format":"specifiedValue"}), "color(xyz-d65 0.1 none none / none)");
  });
  it("[test_valid_value] color(xyz none none none / 0.5)", () => {
    assert.strictEqual(resolve("color(xyz none none none / 0.5)", {"format":"specifiedValue"}), "color(xyz-d65 none none none / 0.5)");
  });
  it("[test_valid_value] color(xyz 0 0 0 / none)", () => {
    assert.strictEqual(resolve("color(xyz 0 0 0 / none)", {"format":"specifiedValue"}), "color(xyz-d65 0 0 0 / none)");
  });
  it("[test_valid_value] color(xyz 0 calc(infinity) 0)", () => {
    assert.strictEqual(resolve("color(xyz 0 calc(infinity) 0)", {"format":"specifiedValue"}), "color(xyz-d65 0 calc(infinity) 0)");
  });
  it("[test_valid_value] color(xyz 0 calc(-infinity) 0)", () => {
    assert.strictEqual(resolve("color(xyz 0 calc(-infinity) 0)", {"format":"specifiedValue"}), "color(xyz-d65 0 calc(-infinity) 0)");
  });
  it("[test_valid_value] color(xyz calc(NaN) 0 0)", () => {
    assert.strictEqual(resolve("color(xyz calc(NaN) 0 0)", {"format":"specifiedValue"}), "color(xyz-d65 calc(NaN) 0 0)");
  });
  it("[test_valid_value] color(xyz calc(0 / 0) 0 0)", () => {
    assert.strictEqual(resolve("color(xyz calc(0 / 0) 0 0)", {"format":"specifiedValue"}), "color(xyz-d65 calc(NaN) 0 0)");
  });
  it("[test_valid_value] color(xyz calc(50% + (sign(1em - 10px) * 10%)) 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("color(xyz calc(50% + (sign(1em - 10px) * 10%)) 0 0 / 0.5)", {"format":"specifiedValue"}), "color(xyz-d65 calc(50% + (10% * sign(1em - 10px))) 0 0 / 0.5)");
  });
  it("[test_valid_value] color(xyz 0.5 0 0 / calc(50% + (sign(1em - 10px) * 10%)))", () => {
    assert.strictEqual(resolve("color(xyz 0.5 0 0 / calc(50% + (sign(1em - 10px) * 10%)))", {"format":"specifiedValue"}), "color(xyz-d65 0.5 0 0 / calc(50% + (10% * sign(1em - 10px))))");
  });
  it("[test_valid_value] color(xyz-d50 0% 0% 0%)", () => {
    assert.strictEqual(resolve("color(xyz-d50 0% 0% 0%)", {"format":"specifiedValue"}), "color(xyz-d50 0 0 0)");
  });
  it("[test_valid_value] color(xyz-d50 10% 10% 10%)", () => {
    assert.strictEqual(resolve("color(xyz-d50 10% 10% 10%)", {"format":"specifiedValue"}), "color(xyz-d50 0.1 0.1 0.1)");
  });
  it("[test_valid_value] color(xyz-d50 .2 .2 25%)", () => {
    assert.strictEqual(resolve("color(xyz-d50 .2 .2 25%)", {"format":"specifiedValue"}), "color(xyz-d50 0.2 0.2 0.25)");
  });
  it("[test_valid_value] color(xyz-d50 0 0 0 / 1)", () => {
    assert.strictEqual(resolve("color(xyz-d50 0 0 0 / 1)", {"format":"specifiedValue"}), "color(xyz-d50 0 0 0)");
  });
  it("[test_valid_value] color(xyz-d50 0% 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("color(xyz-d50 0% 0 0 / 0.5)", {"format":"specifiedValue"}), "color(xyz-d50 0 0 0 / 0.5)");
  });
  it("[test_valid_value] color(xyz-d50 20% 0 10/0.5)", () => {
    assert.strictEqual(resolve("color(xyz-d50 20% 0 10/0.5)", {"format":"specifiedValue"}), "color(xyz-d50 0.2 0 10 / 0.5)");
  });
  it("[test_valid_value] color(xyz-d50 20% 0 10/50%)", () => {
    assert.strictEqual(resolve("color(xyz-d50 20% 0 10/50%)", {"format":"specifiedValue"}), "color(xyz-d50 0.2 0 10 / 0.5)");
  });
  it("[test_valid_value] color(xyz-d50 400% 0 10/50%)", () => {
    assert.strictEqual(resolve("color(xyz-d50 400% 0 10/50%)", {"format":"specifiedValue"}), "color(xyz-d50 4 0 10 / 0.5)");
  });
  it("[test_valid_value] color(xyz-d50 50% -160 160)", () => {
    assert.strictEqual(resolve("color(xyz-d50 50% -160 160)", {"format":"specifiedValue"}), "color(xyz-d50 0.5 -160 160)");
  });
  it("[test_valid_value] color(xyz-d50 50% -200 200)", () => {
    assert.strictEqual(resolve("color(xyz-d50 50% -200 200)", {"format":"specifiedValue"}), "color(xyz-d50 0.5 -200 200)");
  });
  it("[test_valid_value] color(xyz-d50 0 0 0 / -10%)", () => {
    assert.strictEqual(resolve("color(xyz-d50 0 0 0 / -10%)", {"format":"specifiedValue"}), "color(xyz-d50 0 0 0 / 0)");
  });
  it("[test_valid_value] color(xyz-d50 0 0 0 / 110%)", () => {
    assert.strictEqual(resolve("color(xyz-d50 0 0 0 / 110%)", {"format":"specifiedValue"}), "color(xyz-d50 0 0 0)");
  });
  it("[test_valid_value] color(xyz-d50 0 0 0 / 300%)", () => {
    assert.strictEqual(resolve("color(xyz-d50 0 0 0 / 300%)", {"format":"specifiedValue"}), "color(xyz-d50 0 0 0)");
  });
  it("[test_valid_value] color(xyz-d50 200 200 200)", () => {
    assert.strictEqual(resolve("color(xyz-d50 200 200 200)", {"format":"specifiedValue"}), "color(xyz-d50 200 200 200)");
  });
  it("[test_valid_value] color(xyz-d50 200 200 200 / 200)", () => {
    assert.strictEqual(resolve("color(xyz-d50 200 200 200 / 200)", {"format":"specifiedValue"}), "color(xyz-d50 200 200 200)");
  });
  it("[test_valid_value] color(xyz-d50 -200 -200 -200)", () => {
    assert.strictEqual(resolve("color(xyz-d50 -200 -200 -200)", {"format":"specifiedValue"}), "color(xyz-d50 -200 -200 -200)");
  });
  it("[test_valid_value] color(xyz-d50 -200 -200 -200 / -200)", () => {
    assert.strictEqual(resolve("color(xyz-d50 -200 -200 -200 / -200)", {"format":"specifiedValue"}), "color(xyz-d50 -200 -200 -200 / 0)");
  });
  it("[test_valid_value] color(xyz-d50 200% 200% 200%)", () => {
    assert.strictEqual(resolve("color(xyz-d50 200% 200% 200%)", {"format":"specifiedValue"}), "color(xyz-d50 2 2 2)");
  });
  it("[test_valid_value] color(xyz-d50 200% 200% 200% / 200%)", () => {
    assert.strictEqual(resolve("color(xyz-d50 200% 200% 200% / 200%)", {"format":"specifiedValue"}), "color(xyz-d50 2 2 2)");
  });
  it("[test_valid_value] color(xyz-d50 -200% -200% -200% / -200%)", () => {
    assert.strictEqual(resolve("color(xyz-d50 -200% -200% -200% / -200%)", {"format":"specifiedValue"}), "color(xyz-d50 -2 -2 -2 / 0)");
  });
  it("[test_valid_value] color(xyz-d50 calc(0.5 + 1) calc(0.5 - 1) calc(0.5) / calc(-0.5 + 1))", () => {
    assert.strictEqual(resolve("color(xyz-d50 calc(0.5 + 1) calc(0.5 - 1) calc(0.5) / calc(-0.5 + 1))", {"format":"specifiedValue"}), "color(xyz-d50 calc(1.5) calc(-0.5) calc(0.5) / calc(0.5))");
  });
  it("[test_valid_value] color(xyz-d50 calc(50% * 3) calc(-150% / 3) calc(50%) / calc(-50% * 3))", () => {
    assert.strictEqual(resolve("color(xyz-d50 calc(50% * 3) calc(-150% / 3) calc(50%) / calc(-50% * 3))", {"format":"specifiedValue"}), "color(xyz-d50 calc(150%) calc(-50%) calc(50%) / calc(-150%))");
  });
  it("[test_valid_value] color(xyz-d50 calc(50%) 50% 0.5)", () => {
    assert.strictEqual(resolve("color(xyz-d50 calc(50%) 50% 0.5)", {"format":"specifiedValue"}), "color(xyz-d50 calc(50%) 0.5 0.5)");
  });
  it("[test_valid_value] color(xyz-d50 none none none / none)", () => {
    assert.strictEqual(resolve("color(xyz-d50 none none none / none)", {"format":"specifiedValue"}), "color(xyz-d50 none none none / none)");
  });
  it("[test_valid_value] color(xyz-d50 none none none)", () => {
    assert.strictEqual(resolve("color(xyz-d50 none none none)", {"format":"specifiedValue"}), "color(xyz-d50 none none none)");
  });
  it("[test_valid_value] color(xyz-d50 10% none none / none)", () => {
    assert.strictEqual(resolve("color(xyz-d50 10% none none / none)", {"format":"specifiedValue"}), "color(xyz-d50 0.1 none none / none)");
  });
  it("[test_valid_value] color(xyz-d50 none none none / 0.5)", () => {
    assert.strictEqual(resolve("color(xyz-d50 none none none / 0.5)", {"format":"specifiedValue"}), "color(xyz-d50 none none none / 0.5)");
  });
  it("[test_valid_value] color(xyz-d50 0 0 0 / none)", () => {
    assert.strictEqual(resolve("color(xyz-d50 0 0 0 / none)", {"format":"specifiedValue"}), "color(xyz-d50 0 0 0 / none)");
  });
  it("[test_valid_value] color(xyz-d50 0 calc(infinity) 0)", () => {
    assert.strictEqual(resolve("color(xyz-d50 0 calc(infinity) 0)", {"format":"specifiedValue"}), "color(xyz-d50 0 calc(infinity) 0)");
  });
  it("[test_valid_value] color(xyz-d50 0 calc(-infinity) 0)", () => {
    assert.strictEqual(resolve("color(xyz-d50 0 calc(-infinity) 0)", {"format":"specifiedValue"}), "color(xyz-d50 0 calc(-infinity) 0)");
  });
  it("[test_valid_value] color(xyz-d50 calc(NaN) 0 0)", () => {
    assert.strictEqual(resolve("color(xyz-d50 calc(NaN) 0 0)", {"format":"specifiedValue"}), "color(xyz-d50 calc(NaN) 0 0)");
  });
  it("[test_valid_value] color(xyz-d50 calc(0 / 0) 0 0)", () => {
    assert.strictEqual(resolve("color(xyz-d50 calc(0 / 0) 0 0)", {"format":"specifiedValue"}), "color(xyz-d50 calc(NaN) 0 0)");
  });
  it("[test_valid_value] color(xyz-d50 calc(50% + (sign(1em - 10px) * 10%)) 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("color(xyz-d50 calc(50% + (sign(1em - 10px) * 10%)) 0 0 / 0.5)", {"format":"specifiedValue"}), "color(xyz-d50 calc(50% + (10% * sign(1em - 10px))) 0 0 / 0.5)");
  });
  it("[test_valid_value] color(xyz-d50 0.5 0 0 / calc(50% + (sign(1em - 10px) * 10%)))", () => {
    assert.strictEqual(resolve("color(xyz-d50 0.5 0 0 / calc(50% + (sign(1em - 10px) * 10%)))", {"format":"specifiedValue"}), "color(xyz-d50 0.5 0 0 / calc(50% + (10% * sign(1em - 10px))))");
  });
  it("[test_valid_value] color(xyz-d65 0% 0% 0%)", () => {
    assert.strictEqual(resolve("color(xyz-d65 0% 0% 0%)", {"format":"specifiedValue"}), "color(xyz-d65 0 0 0)");
  });
  it("[test_valid_value] color(xyz-d65 10% 10% 10%)", () => {
    assert.strictEqual(resolve("color(xyz-d65 10% 10% 10%)", {"format":"specifiedValue"}), "color(xyz-d65 0.1 0.1 0.1)");
  });
  it("[test_valid_value] color(xyz-d65 .2 .2 25%)", () => {
    assert.strictEqual(resolve("color(xyz-d65 .2 .2 25%)", {"format":"specifiedValue"}), "color(xyz-d65 0.2 0.2 0.25)");
  });
  it("[test_valid_value] color(xyz-d65 0 0 0 / 1)", () => {
    assert.strictEqual(resolve("color(xyz-d65 0 0 0 / 1)", {"format":"specifiedValue"}), "color(xyz-d65 0 0 0)");
  });
  it("[test_valid_value] color(xyz-d65 0% 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("color(xyz-d65 0% 0 0 / 0.5)", {"format":"specifiedValue"}), "color(xyz-d65 0 0 0 / 0.5)");
  });
  it("[test_valid_value] color(xyz-d65 20% 0 10/0.5)", () => {
    assert.strictEqual(resolve("color(xyz-d65 20% 0 10/0.5)", {"format":"specifiedValue"}), "color(xyz-d65 0.2 0 10 / 0.5)");
  });
  it("[test_valid_value] color(xyz-d65 20% 0 10/50%)", () => {
    assert.strictEqual(resolve("color(xyz-d65 20% 0 10/50%)", {"format":"specifiedValue"}), "color(xyz-d65 0.2 0 10 / 0.5)");
  });
  it("[test_valid_value] color(xyz-d65 400% 0 10/50%)", () => {
    assert.strictEqual(resolve("color(xyz-d65 400% 0 10/50%)", {"format":"specifiedValue"}), "color(xyz-d65 4 0 10 / 0.5)");
  });
  it("[test_valid_value] color(xyz-d65 50% -160 160)", () => {
    assert.strictEqual(resolve("color(xyz-d65 50% -160 160)", {"format":"specifiedValue"}), "color(xyz-d65 0.5 -160 160)");
  });
  it("[test_valid_value] color(xyz-d65 50% -200 200)", () => {
    assert.strictEqual(resolve("color(xyz-d65 50% -200 200)", {"format":"specifiedValue"}), "color(xyz-d65 0.5 -200 200)");
  });
  it("[test_valid_value] color(xyz-d65 0 0 0 / -10%)", () => {
    assert.strictEqual(resolve("color(xyz-d65 0 0 0 / -10%)", {"format":"specifiedValue"}), "color(xyz-d65 0 0 0 / 0)");
  });
  it("[test_valid_value] color(xyz-d65 0 0 0 / 110%)", () => {
    assert.strictEqual(resolve("color(xyz-d65 0 0 0 / 110%)", {"format":"specifiedValue"}), "color(xyz-d65 0 0 0)");
  });
  it("[test_valid_value] color(xyz-d65 0 0 0 / 300%)", () => {
    assert.strictEqual(resolve("color(xyz-d65 0 0 0 / 300%)", {"format":"specifiedValue"}), "color(xyz-d65 0 0 0)");
  });
  it("[test_valid_value] color(xyz-d65 200 200 200)", () => {
    assert.strictEqual(resolve("color(xyz-d65 200 200 200)", {"format":"specifiedValue"}), "color(xyz-d65 200 200 200)");
  });
  it("[test_valid_value] color(xyz-d65 200 200 200 / 200)", () => {
    assert.strictEqual(resolve("color(xyz-d65 200 200 200 / 200)", {"format":"specifiedValue"}), "color(xyz-d65 200 200 200)");
  });
  it("[test_valid_value] color(xyz-d65 -200 -200 -200)", () => {
    assert.strictEqual(resolve("color(xyz-d65 -200 -200 -200)", {"format":"specifiedValue"}), "color(xyz-d65 -200 -200 -200)");
  });
  it("[test_valid_value] color(xyz-d65 -200 -200 -200 / -200)", () => {
    assert.strictEqual(resolve("color(xyz-d65 -200 -200 -200 / -200)", {"format":"specifiedValue"}), "color(xyz-d65 -200 -200 -200 / 0)");
  });
  it("[test_valid_value] color(xyz-d65 200% 200% 200%)", () => {
    assert.strictEqual(resolve("color(xyz-d65 200% 200% 200%)", {"format":"specifiedValue"}), "color(xyz-d65 2 2 2)");
  });
  it("[test_valid_value] color(xyz-d65 200% 200% 200% / 200%)", () => {
    assert.strictEqual(resolve("color(xyz-d65 200% 200% 200% / 200%)", {"format":"specifiedValue"}), "color(xyz-d65 2 2 2)");
  });
  it("[test_valid_value] color(xyz-d65 -200% -200% -200% / -200%)", () => {
    assert.strictEqual(resolve("color(xyz-d65 -200% -200% -200% / -200%)", {"format":"specifiedValue"}), "color(xyz-d65 -2 -2 -2 / 0)");
  });
  it("[test_valid_value] color(xyz-d65 calc(0.5 + 1) calc(0.5 - 1) calc(0.5) / calc(-0.5 + 1))", () => {
    assert.strictEqual(resolve("color(xyz-d65 calc(0.5 + 1) calc(0.5 - 1) calc(0.5) / calc(-0.5 + 1))", {"format":"specifiedValue"}), "color(xyz-d65 calc(1.5) calc(-0.5) calc(0.5) / calc(0.5))");
  });
  it("[test_valid_value] color(xyz-d65 calc(50% * 3) calc(-150% / 3) calc(50%) / calc(-50% * 3))", () => {
    assert.strictEqual(resolve("color(xyz-d65 calc(50% * 3) calc(-150% / 3) calc(50%) / calc(-50% * 3))", {"format":"specifiedValue"}), "color(xyz-d65 calc(150%) calc(-50%) calc(50%) / calc(-150%))");
  });
  it("[test_valid_value] color(xyz-d65 calc(50%) 50% 0.5)", () => {
    assert.strictEqual(resolve("color(xyz-d65 calc(50%) 50% 0.5)", {"format":"specifiedValue"}), "color(xyz-d65 calc(50%) 0.5 0.5)");
  });
  it("[test_valid_value] color(xyz-d65 none none none / none)", () => {
    assert.strictEqual(resolve("color(xyz-d65 none none none / none)", {"format":"specifiedValue"}), "color(xyz-d65 none none none / none)");
  });
  it("[test_valid_value] color(xyz-d65 none none none)", () => {
    assert.strictEqual(resolve("color(xyz-d65 none none none)", {"format":"specifiedValue"}), "color(xyz-d65 none none none)");
  });
  it("[test_valid_value] color(xyz-d65 10% none none / none)", () => {
    assert.strictEqual(resolve("color(xyz-d65 10% none none / none)", {"format":"specifiedValue"}), "color(xyz-d65 0.1 none none / none)");
  });
  it("[test_valid_value] color(xyz-d65 none none none / 0.5)", () => {
    assert.strictEqual(resolve("color(xyz-d65 none none none / 0.5)", {"format":"specifiedValue"}), "color(xyz-d65 none none none / 0.5)");
  });
  it("[test_valid_value] color(xyz-d65 0 0 0 / none)", () => {
    assert.strictEqual(resolve("color(xyz-d65 0 0 0 / none)", {"format":"specifiedValue"}), "color(xyz-d65 0 0 0 / none)");
  });
  it("[test_valid_value] color(xyz-d65 0 calc(infinity) 0)", () => {
    assert.strictEqual(resolve("color(xyz-d65 0 calc(infinity) 0)", {"format":"specifiedValue"}), "color(xyz-d65 0 calc(infinity) 0)");
  });
  it("[test_valid_value] color(xyz-d65 0 calc(-infinity) 0)", () => {
    assert.strictEqual(resolve("color(xyz-d65 0 calc(-infinity) 0)", {"format":"specifiedValue"}), "color(xyz-d65 0 calc(-infinity) 0)");
  });
  it("[test_valid_value] color(xyz-d65 calc(NaN) 0 0)", () => {
    assert.strictEqual(resolve("color(xyz-d65 calc(NaN) 0 0)", {"format":"specifiedValue"}), "color(xyz-d65 calc(NaN) 0 0)");
  });
  it("[test_valid_value] color(xyz-d65 calc(0 / 0) 0 0)", () => {
    assert.strictEqual(resolve("color(xyz-d65 calc(0 / 0) 0 0)", {"format":"specifiedValue"}), "color(xyz-d65 calc(NaN) 0 0)");
  });
  it("[test_valid_value] color(xyz-d65 calc(50% + (sign(1em - 10px) * 10%)) 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("color(xyz-d65 calc(50% + (sign(1em - 10px) * 10%)) 0 0 / 0.5)", {"format":"specifiedValue"}), "color(xyz-d65 calc(50% + (10% * sign(1em - 10px))) 0 0 / 0.5)");
  });
  it("[test_valid_value] color(xyz-d65 0.5 0 0 / calc(50% + (sign(1em - 10px) * 10%)))", () => {
    assert.strictEqual(resolve("color(xyz-d65 0.5 0 0 / calc(50% + (sign(1em - 10px) * 10%)))", {"format":"specifiedValue"}), "color(xyz-d65 0.5 0 0 / calc(50% + (10% * sign(1em - 10px))))");
  });
});
