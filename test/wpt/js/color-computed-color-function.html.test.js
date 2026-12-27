/**
 * Auto-generated from WPT css-color/parsing
 */
import { assert, describe, it } from 'vitest';
import { resolve } from '../../../src/index.js';

describe('WPT: color-computed-color-function.html', () => {
  it("[test_computed_value] color(srgb 0% 0% 0%)", () => {
    assert.strictEqual(resolve("color(srgb 0% 0% 0%)"), "color(srgb 0 0 0)");
  });
  it("[test_computed_value] color(srgb 10% 10% 10%)", () => {
    assert.strictEqual(resolve("color(srgb 10% 10% 10%)"), "color(srgb 0.1 0.1 0.1)");
  });
  it("[test_computed_value] color(srgb .2 .2 25%)", () => {
    assert.strictEqual(resolve("color(srgb .2 .2 25%)"), "color(srgb 0.2 0.2 0.25)");
  });
  it("[test_computed_value] color(srgb 0 0 0 / 1)", () => {
    assert.strictEqual(resolve("color(srgb 0 0 0 / 1)"), "color(srgb 0 0 0)");
  });
  it("[test_computed_value] color(srgb 0% 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("color(srgb 0% 0 0 / 0.5)"), "color(srgb 0 0 0 / 0.5)");
  });
  it("[test_computed_value] color(srgb 20% 0 10/0.5)", () => {
    assert.strictEqual(resolve("color(srgb 20% 0 10/0.5)"), "color(srgb 0.2 0 10 / 0.5)");
  });
  it("[test_computed_value] color(srgb 20% 0 10/50%)", () => {
    assert.strictEqual(resolve("color(srgb 20% 0 10/50%)"), "color(srgb 0.2 0 10 / 0.5)");
  });
  it("[test_computed_value] color(srgb 400% 0 10/50%)", () => {
    assert.strictEqual(resolve("color(srgb 400% 0 10/50%)"), "color(srgb 4 0 10 / 0.5)");
  });
  it("[test_computed_value] color(srgb 50% -160 160)", () => {
    assert.strictEqual(resolve("color(srgb 50% -160 160)"), "color(srgb 0.5 -160 160)");
  });
  it("[test_computed_value] color(srgb 50% -200 200)", () => {
    assert.strictEqual(resolve("color(srgb 50% -200 200)"), "color(srgb 0.5 -200 200)");
  });
  it("[test_computed_value] color(srgb 0 0 0 / -10%)", () => {
    assert.strictEqual(resolve("color(srgb 0 0 0 / -10%)"), "color(srgb 0 0 0 / 0)");
  });
  it("[test_computed_value] color(srgb 0 0 0 / 110%)", () => {
    assert.strictEqual(resolve("color(srgb 0 0 0 / 110%)"), "color(srgb 0 0 0)");
  });
  it("[test_computed_value] color(srgb 0 0 0 / 300%)", () => {
    assert.strictEqual(resolve("color(srgb 0 0 0 / 300%)"), "color(srgb 0 0 0)");
  });
  it("[test_computed_value] color(srgb 200 200 200)", () => {
    assert.strictEqual(resolve("color(srgb 200 200 200)"), "color(srgb 200 200 200)");
  });
  it("[test_computed_value] color(srgb 200 200 200 / 200)", () => {
    assert.strictEqual(resolve("color(srgb 200 200 200 / 200)"), "color(srgb 200 200 200)");
  });
  it("[test_computed_value] color(srgb -200 -200 -200)", () => {
    assert.strictEqual(resolve("color(srgb -200 -200 -200)"), "color(srgb -200 -200 -200)");
  });
  it("[test_computed_value] color(srgb -200 -200 -200 / -200)", () => {
    assert.strictEqual(resolve("color(srgb -200 -200 -200 / -200)"), "color(srgb -200 -200 -200 / 0)");
  });
  it("[test_computed_value] color(srgb 200% 200% 200%)", () => {
    assert.strictEqual(resolve("color(srgb 200% 200% 200%)"), "color(srgb 2 2 2)");
  });
  it("[test_computed_value] color(srgb 200% 200% 200% / 200%)", () => {
    assert.strictEqual(resolve("color(srgb 200% 200% 200% / 200%)"), "color(srgb 2 2 2)");
  });
  it("[test_computed_value] color(srgb -200% -200% -200% / -200%)", () => {
    assert.strictEqual(resolve("color(srgb -200% -200% -200% / -200%)"), "color(srgb -2 -2 -2 / 0)");
  });
  it.skip("[test_computed_value] color(srgb calc(0.5 + 1) calc(0.5 - 1) calc(0.5) / calc(-0.5 + 1))", () => {
    assert.strictEqual(resolve("color(srgb calc(0.5 + 1) calc(0.5 - 1) calc(0.5) / calc(-0.5 + 1))"), "color(srgb 1.5 -0.5 0.5 / 0.5)");
  });
  it.skip("[test_computed_value] color(srgb calc(50% * 3) calc(-150% / 3) calc(50%) / calc(-50% * 3))", () => {
    assert.strictEqual(resolve("color(srgb calc(50% * 3) calc(-150% / 3) calc(50%) / calc(-50% * 3))"), "color(srgb 1.5 -0.5 0.5 / 0)");
  });
  it.skip("[test_computed_value] color(srgb none none none / none)", () => {
    assert.strictEqual(resolve("color(srgb none none none / none)"), "color(srgb none none none / none)");
  });
  it.skip("[test_computed_value] color(srgb none none none)", () => {
    assert.strictEqual(resolve("color(srgb none none none)"), "color(srgb none none none)");
  });
  it.skip("[test_computed_value] color(srgb 10% none none / none)", () => {
    assert.strictEqual(resolve("color(srgb 10% none none / none)"), "color(srgb 0.1 none none / none)");
  });
  it.skip("[test_computed_value] color(srgb none none none / 0.5)", () => {
    assert.strictEqual(resolve("color(srgb none none none / 0.5)"), "color(srgb none none none / 0.5)");
  });
  it.skip("[test_computed_value] color(srgb 0 0 0 / none)", () => {
    assert.strictEqual(resolve("color(srgb 0 0 0 / none)"), "color(srgb 0 0 0 / none)");
  });
  it.skip("[test_computed_value] color(srgb calc(NaN) 0 0)", () => {
    assert.strictEqual(resolve("color(srgb calc(NaN) 0 0)"), "color(srgb 0 0 0)");
  });
  it.skip("[test_computed_value] color(srgb calc(0 / 0) 0 0)", () => {
    assert.strictEqual(resolve("color(srgb calc(0 / 0) 0 0)"), "color(srgb 0 0 0)");
  });
  it.skip("[test_computed_value] color(srgb calc(50% + (sign(1em - 10px) * 10%)) 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("color(srgb calc(50% + (sign(1em - 10px) * 10%)) 0 0 / 0.5)"), "color(srgb 0.6 0 0 / 0.5)");
  });
  it.skip("[test_computed_value] color(srgb 0.5 0 0 / calc(50% + (sign(1em - 10px) * 10%)))", () => {
    assert.strictEqual(resolve("color(srgb 0.5 0 0 / calc(50% + (sign(1em - 10px) * 10%)))"), "color(srgb 0.5 0 0 / 0.6)");
  });
  it("[test_computed_value] color(srgb-linear 0% 0% 0%)", () => {
    assert.strictEqual(resolve("color(srgb-linear 0% 0% 0%)"), "color(srgb-linear 0 0 0)");
  });
  it("[test_computed_value] color(srgb-linear 10% 10% 10%)", () => {
    assert.strictEqual(resolve("color(srgb-linear 10% 10% 10%)"), "color(srgb-linear 0.1 0.1 0.1)");
  });
  it("[test_computed_value] color(srgb-linear .2 .2 25%)", () => {
    assert.strictEqual(resolve("color(srgb-linear .2 .2 25%)"), "color(srgb-linear 0.2 0.2 0.25)");
  });
  it("[test_computed_value] color(srgb-linear 0 0 0 / 1)", () => {
    assert.strictEqual(resolve("color(srgb-linear 0 0 0 / 1)"), "color(srgb-linear 0 0 0)");
  });
  it("[test_computed_value] color(srgb-linear 0% 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("color(srgb-linear 0% 0 0 / 0.5)"), "color(srgb-linear 0 0 0 / 0.5)");
  });
  it("[test_computed_value] color(srgb-linear 20% 0 10/0.5)", () => {
    assert.strictEqual(resolve("color(srgb-linear 20% 0 10/0.5)"), "color(srgb-linear 0.2 0 10 / 0.5)");
  });
  it("[test_computed_value] color(srgb-linear 20% 0 10/50%)", () => {
    assert.strictEqual(resolve("color(srgb-linear 20% 0 10/50%)"), "color(srgb-linear 0.2 0 10 / 0.5)");
  });
  it("[test_computed_value] color(srgb-linear 400% 0 10/50%)", () => {
    assert.strictEqual(resolve("color(srgb-linear 400% 0 10/50%)"), "color(srgb-linear 4 0 10 / 0.5)");
  });
  it("[test_computed_value] color(srgb-linear 50% -160 160)", () => {
    assert.strictEqual(resolve("color(srgb-linear 50% -160 160)"), "color(srgb-linear 0.5 -160 160)");
  });
  it("[test_computed_value] color(srgb-linear 50% -200 200)", () => {
    assert.strictEqual(resolve("color(srgb-linear 50% -200 200)"), "color(srgb-linear 0.5 -200 200)");
  });
  it("[test_computed_value] color(srgb-linear 0 0 0 / -10%)", () => {
    assert.strictEqual(resolve("color(srgb-linear 0 0 0 / -10%)"), "color(srgb-linear 0 0 0 / 0)");
  });
  it("[test_computed_value] color(srgb-linear 0 0 0 / 110%)", () => {
    assert.strictEqual(resolve("color(srgb-linear 0 0 0 / 110%)"), "color(srgb-linear 0 0 0)");
  });
  it("[test_computed_value] color(srgb-linear 0 0 0 / 300%)", () => {
    assert.strictEqual(resolve("color(srgb-linear 0 0 0 / 300%)"), "color(srgb-linear 0 0 0)");
  });
  it("[test_computed_value] color(srgb-linear 200 200 200)", () => {
    assert.strictEqual(resolve("color(srgb-linear 200 200 200)"), "color(srgb-linear 200 200 200)");
  });
  it("[test_computed_value] color(srgb-linear 200 200 200 / 200)", () => {
    assert.strictEqual(resolve("color(srgb-linear 200 200 200 / 200)"), "color(srgb-linear 200 200 200)");
  });
  it("[test_computed_value] color(srgb-linear -200 -200 -200)", () => {
    assert.strictEqual(resolve("color(srgb-linear -200 -200 -200)"), "color(srgb-linear -200 -200 -200)");
  });
  it("[test_computed_value] color(srgb-linear -200 -200 -200 / -200)", () => {
    assert.strictEqual(resolve("color(srgb-linear -200 -200 -200 / -200)"), "color(srgb-linear -200 -200 -200 / 0)");
  });
  it("[test_computed_value] color(srgb-linear 200% 200% 200%)", () => {
    assert.strictEqual(resolve("color(srgb-linear 200% 200% 200%)"), "color(srgb-linear 2 2 2)");
  });
  it("[test_computed_value] color(srgb-linear 200% 200% 200% / 200%)", () => {
    assert.strictEqual(resolve("color(srgb-linear 200% 200% 200% / 200%)"), "color(srgb-linear 2 2 2)");
  });
  it("[test_computed_value] color(srgb-linear -200% -200% -200% / -200%)", () => {
    assert.strictEqual(resolve("color(srgb-linear -200% -200% -200% / -200%)"), "color(srgb-linear -2 -2 -2 / 0)");
  });
  it.skip("[test_computed_value] color(srgb-linear calc(0.5 + 1) calc(0.5 - 1) calc(0.5) / calc(-0.5 + 1))", () => {
    assert.strictEqual(resolve("color(srgb-linear calc(0.5 + 1) calc(0.5 - 1) calc(0.5) / calc(-0.5 + 1))"), "color(srgb-linear 1.5 -0.5 0.5 / 0.5)");
  });
  it.skip("[test_computed_value] color(srgb-linear calc(50% * 3) calc(-150% / 3) calc(50%) / calc(-50% * 3))", () => {
    assert.strictEqual(resolve("color(srgb-linear calc(50% * 3) calc(-150% / 3) calc(50%) / calc(-50% * 3))"), "color(srgb-linear 1.5 -0.5 0.5 / 0)");
  });
  it.skip("[test_computed_value] color(srgb-linear none none none / none)", () => {
    assert.strictEqual(resolve("color(srgb-linear none none none / none)"), "color(srgb-linear none none none / none)");
  });
  it.skip("[test_computed_value] color(srgb-linear none none none)", () => {
    assert.strictEqual(resolve("color(srgb-linear none none none)"), "color(srgb-linear none none none)");
  });
  it.skip("[test_computed_value] color(srgb-linear 10% none none / none)", () => {
    assert.strictEqual(resolve("color(srgb-linear 10% none none / none)"), "color(srgb-linear 0.1 none none / none)");
  });
  it.skip("[test_computed_value] color(srgb-linear none none none / 0.5)", () => {
    assert.strictEqual(resolve("color(srgb-linear none none none / 0.5)"), "color(srgb-linear none none none / 0.5)");
  });
  it.skip("[test_computed_value] color(srgb-linear 0 0 0 / none)", () => {
    assert.strictEqual(resolve("color(srgb-linear 0 0 0 / none)"), "color(srgb-linear 0 0 0 / none)");
  });
  it.skip("[test_computed_value] color(srgb-linear calc(NaN) 0 0)", () => {
    assert.strictEqual(resolve("color(srgb-linear calc(NaN) 0 0)"), "color(srgb-linear 0 0 0)");
  });
  it.skip("[test_computed_value] color(srgb-linear calc(0 / 0) 0 0)", () => {
    assert.strictEqual(resolve("color(srgb-linear calc(0 / 0) 0 0)"), "color(srgb-linear 0 0 0)");
  });
  it.skip("[test_computed_value] color(srgb-linear calc(50% + (sign(1em - 10px) * 10%)) 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("color(srgb-linear calc(50% + (sign(1em - 10px) * 10%)) 0 0 / 0.5)"), "color(srgb-linear 0.6 0 0 / 0.5)");
  });
  it.skip("[test_computed_value] color(srgb-linear 0.5 0 0 / calc(50% + (sign(1em - 10px) * 10%)))", () => {
    assert.strictEqual(resolve("color(srgb-linear 0.5 0 0 / calc(50% + (sign(1em - 10px) * 10%)))"), "color(srgb-linear 0.5 0 0 / 0.6)");
  });
  it("[test_computed_value] color(a98-rgb 0% 0% 0%)", () => {
    assert.strictEqual(resolve("color(a98-rgb 0% 0% 0%)"), "color(a98-rgb 0 0 0)");
  });
  it("[test_computed_value] color(a98-rgb 10% 10% 10%)", () => {
    assert.strictEqual(resolve("color(a98-rgb 10% 10% 10%)"), "color(a98-rgb 0.1 0.1 0.1)");
  });
  it("[test_computed_value] color(a98-rgb .2 .2 25%)", () => {
    assert.strictEqual(resolve("color(a98-rgb .2 .2 25%)"), "color(a98-rgb 0.2 0.2 0.25)");
  });
  it("[test_computed_value] color(a98-rgb 0 0 0 / 1)", () => {
    assert.strictEqual(resolve("color(a98-rgb 0 0 0 / 1)"), "color(a98-rgb 0 0 0)");
  });
  it("[test_computed_value] color(a98-rgb 0% 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("color(a98-rgb 0% 0 0 / 0.5)"), "color(a98-rgb 0 0 0 / 0.5)");
  });
  it("[test_computed_value] color(a98-rgb 20% 0 10/0.5)", () => {
    assert.strictEqual(resolve("color(a98-rgb 20% 0 10/0.5)"), "color(a98-rgb 0.2 0 10 / 0.5)");
  });
  it("[test_computed_value] color(a98-rgb 20% 0 10/50%)", () => {
    assert.strictEqual(resolve("color(a98-rgb 20% 0 10/50%)"), "color(a98-rgb 0.2 0 10 / 0.5)");
  });
  it("[test_computed_value] color(a98-rgb 400% 0 10/50%)", () => {
    assert.strictEqual(resolve("color(a98-rgb 400% 0 10/50%)"), "color(a98-rgb 4 0 10 / 0.5)");
  });
  it("[test_computed_value] color(a98-rgb 50% -160 160)", () => {
    assert.strictEqual(resolve("color(a98-rgb 50% -160 160)"), "color(a98-rgb 0.5 -160 160)");
  });
  it("[test_computed_value] color(a98-rgb 50% -200 200)", () => {
    assert.strictEqual(resolve("color(a98-rgb 50% -200 200)"), "color(a98-rgb 0.5 -200 200)");
  });
  it("[test_computed_value] color(a98-rgb 0 0 0 / -10%)", () => {
    assert.strictEqual(resolve("color(a98-rgb 0 0 0 / -10%)"), "color(a98-rgb 0 0 0 / 0)");
  });
  it("[test_computed_value] color(a98-rgb 0 0 0 / 110%)", () => {
    assert.strictEqual(resolve("color(a98-rgb 0 0 0 / 110%)"), "color(a98-rgb 0 0 0)");
  });
  it("[test_computed_value] color(a98-rgb 0 0 0 / 300%)", () => {
    assert.strictEqual(resolve("color(a98-rgb 0 0 0 / 300%)"), "color(a98-rgb 0 0 0)");
  });
  it("[test_computed_value] color(a98-rgb 200 200 200)", () => {
    assert.strictEqual(resolve("color(a98-rgb 200 200 200)"), "color(a98-rgb 200 200 200)");
  });
  it("[test_computed_value] color(a98-rgb 200 200 200 / 200)", () => {
    assert.strictEqual(resolve("color(a98-rgb 200 200 200 / 200)"), "color(a98-rgb 200 200 200)");
  });
  it("[test_computed_value] color(a98-rgb -200 -200 -200)", () => {
    assert.strictEqual(resolve("color(a98-rgb -200 -200 -200)"), "color(a98-rgb -200 -200 -200)");
  });
  it("[test_computed_value] color(a98-rgb -200 -200 -200 / -200)", () => {
    assert.strictEqual(resolve("color(a98-rgb -200 -200 -200 / -200)"), "color(a98-rgb -200 -200 -200 / 0)");
  });
  it("[test_computed_value] color(a98-rgb 200% 200% 200%)", () => {
    assert.strictEqual(resolve("color(a98-rgb 200% 200% 200%)"), "color(a98-rgb 2 2 2)");
  });
  it("[test_computed_value] color(a98-rgb 200% 200% 200% / 200%)", () => {
    assert.strictEqual(resolve("color(a98-rgb 200% 200% 200% / 200%)"), "color(a98-rgb 2 2 2)");
  });
  it("[test_computed_value] color(a98-rgb -200% -200% -200% / -200%)", () => {
    assert.strictEqual(resolve("color(a98-rgb -200% -200% -200% / -200%)"), "color(a98-rgb -2 -2 -2 / 0)");
  });
  it.skip("[test_computed_value] color(a98-rgb calc(0.5 + 1) calc(0.5 - 1) calc(0.5) / calc(-0.5 + 1))", () => {
    assert.strictEqual(resolve("color(a98-rgb calc(0.5 + 1) calc(0.5 - 1) calc(0.5) / calc(-0.5 + 1))"), "color(a98-rgb 1.5 -0.5 0.5 / 0.5)");
  });
  it.skip("[test_computed_value] color(a98-rgb calc(50% * 3) calc(-150% / 3) calc(50%) / calc(-50% * 3))", () => {
    assert.strictEqual(resolve("color(a98-rgb calc(50% * 3) calc(-150% / 3) calc(50%) / calc(-50% * 3))"), "color(a98-rgb 1.5 -0.5 0.5 / 0)");
  });
  it.skip("[test_computed_value] color(a98-rgb none none none / none)", () => {
    assert.strictEqual(resolve("color(a98-rgb none none none / none)"), "color(a98-rgb none none none / none)");
  });
  it.skip("[test_computed_value] color(a98-rgb none none none)", () => {
    assert.strictEqual(resolve("color(a98-rgb none none none)"), "color(a98-rgb none none none)");
  });
  it.skip("[test_computed_value] color(a98-rgb 10% none none / none)", () => {
    assert.strictEqual(resolve("color(a98-rgb 10% none none / none)"), "color(a98-rgb 0.1 none none / none)");
  });
  it.skip("[test_computed_value] color(a98-rgb none none none / 0.5)", () => {
    assert.strictEqual(resolve("color(a98-rgb none none none / 0.5)"), "color(a98-rgb none none none / 0.5)");
  });
  it.skip("[test_computed_value] color(a98-rgb 0 0 0 / none)", () => {
    assert.strictEqual(resolve("color(a98-rgb 0 0 0 / none)"), "color(a98-rgb 0 0 0 / none)");
  });
  it.skip("[test_computed_value] color(a98-rgb calc(NaN) 0 0)", () => {
    assert.strictEqual(resolve("color(a98-rgb calc(NaN) 0 0)"), "color(a98-rgb 0 0 0)");
  });
  it.skip("[test_computed_value] color(a98-rgb calc(0 / 0) 0 0)", () => {
    assert.strictEqual(resolve("color(a98-rgb calc(0 / 0) 0 0)"), "color(a98-rgb 0 0 0)");
  });
  it.skip("[test_computed_value] color(a98-rgb calc(50% + (sign(1em - 10px) * 10%)) 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("color(a98-rgb calc(50% + (sign(1em - 10px) * 10%)) 0 0 / 0.5)"), "color(a98-rgb 0.6 0 0 / 0.5)");
  });
  it.skip("[test_computed_value] color(a98-rgb 0.5 0 0 / calc(50% + (sign(1em - 10px) * 10%)))", () => {
    assert.strictEqual(resolve("color(a98-rgb 0.5 0 0 / calc(50% + (sign(1em - 10px) * 10%)))"), "color(a98-rgb 0.5 0 0 / 0.6)");
  });
  it("[test_computed_value] color(rec2020 0% 0% 0%)", () => {
    assert.strictEqual(resolve("color(rec2020 0% 0% 0%)"), "color(rec2020 0 0 0)");
  });
  it("[test_computed_value] color(rec2020 10% 10% 10%)", () => {
    assert.strictEqual(resolve("color(rec2020 10% 10% 10%)"), "color(rec2020 0.1 0.1 0.1)");
  });
  it("[test_computed_value] color(rec2020 .2 .2 25%)", () => {
    assert.strictEqual(resolve("color(rec2020 .2 .2 25%)"), "color(rec2020 0.2 0.2 0.25)");
  });
  it("[test_computed_value] color(rec2020 0 0 0 / 1)", () => {
    assert.strictEqual(resolve("color(rec2020 0 0 0 / 1)"), "color(rec2020 0 0 0)");
  });
  it("[test_computed_value] color(rec2020 0% 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("color(rec2020 0% 0 0 / 0.5)"), "color(rec2020 0 0 0 / 0.5)");
  });
  it("[test_computed_value] color(rec2020 20% 0 10/0.5)", () => {
    assert.strictEqual(resolve("color(rec2020 20% 0 10/0.5)"), "color(rec2020 0.2 0 10 / 0.5)");
  });
  it("[test_computed_value] color(rec2020 20% 0 10/50%)", () => {
    assert.strictEqual(resolve("color(rec2020 20% 0 10/50%)"), "color(rec2020 0.2 0 10 / 0.5)");
  });
  it("[test_computed_value] color(rec2020 400% 0 10/50%)", () => {
    assert.strictEqual(resolve("color(rec2020 400% 0 10/50%)"), "color(rec2020 4 0 10 / 0.5)");
  });
  it("[test_computed_value] color(rec2020 50% -160 160)", () => {
    assert.strictEqual(resolve("color(rec2020 50% -160 160)"), "color(rec2020 0.5 -160 160)");
  });
  it("[test_computed_value] color(rec2020 50% -200 200)", () => {
    assert.strictEqual(resolve("color(rec2020 50% -200 200)"), "color(rec2020 0.5 -200 200)");
  });
  it("[test_computed_value] color(rec2020 0 0 0 / -10%)", () => {
    assert.strictEqual(resolve("color(rec2020 0 0 0 / -10%)"), "color(rec2020 0 0 0 / 0)");
  });
  it("[test_computed_value] color(rec2020 0 0 0 / 110%)", () => {
    assert.strictEqual(resolve("color(rec2020 0 0 0 / 110%)"), "color(rec2020 0 0 0)");
  });
  it("[test_computed_value] color(rec2020 0 0 0 / 300%)", () => {
    assert.strictEqual(resolve("color(rec2020 0 0 0 / 300%)"), "color(rec2020 0 0 0)");
  });
  it("[test_computed_value] color(rec2020 200 200 200)", () => {
    assert.strictEqual(resolve("color(rec2020 200 200 200)"), "color(rec2020 200 200 200)");
  });
  it("[test_computed_value] color(rec2020 200 200 200 / 200)", () => {
    assert.strictEqual(resolve("color(rec2020 200 200 200 / 200)"), "color(rec2020 200 200 200)");
  });
  it("[test_computed_value] color(rec2020 -200 -200 -200)", () => {
    assert.strictEqual(resolve("color(rec2020 -200 -200 -200)"), "color(rec2020 -200 -200 -200)");
  });
  it("[test_computed_value] color(rec2020 -200 -200 -200 / -200)", () => {
    assert.strictEqual(resolve("color(rec2020 -200 -200 -200 / -200)"), "color(rec2020 -200 -200 -200 / 0)");
  });
  it("[test_computed_value] color(rec2020 200% 200% 200%)", () => {
    assert.strictEqual(resolve("color(rec2020 200% 200% 200%)"), "color(rec2020 2 2 2)");
  });
  it("[test_computed_value] color(rec2020 200% 200% 200% / 200%)", () => {
    assert.strictEqual(resolve("color(rec2020 200% 200% 200% / 200%)"), "color(rec2020 2 2 2)");
  });
  it("[test_computed_value] color(rec2020 -200% -200% -200% / -200%)", () => {
    assert.strictEqual(resolve("color(rec2020 -200% -200% -200% / -200%)"), "color(rec2020 -2 -2 -2 / 0)");
  });
  it.skip("[test_computed_value] color(rec2020 calc(0.5 + 1) calc(0.5 - 1) calc(0.5) / calc(-0.5 + 1))", () => {
    assert.strictEqual(resolve("color(rec2020 calc(0.5 + 1) calc(0.5 - 1) calc(0.5) / calc(-0.5 + 1))"), "color(rec2020 1.5 -0.5 0.5 / 0.5)");
  });
  it.skip("[test_computed_value] color(rec2020 calc(50% * 3) calc(-150% / 3) calc(50%) / calc(-50% * 3))", () => {
    assert.strictEqual(resolve("color(rec2020 calc(50% * 3) calc(-150% / 3) calc(50%) / calc(-50% * 3))"), "color(rec2020 1.5 -0.5 0.5 / 0)");
  });
  it.skip("[test_computed_value] color(rec2020 none none none / none)", () => {
    assert.strictEqual(resolve("color(rec2020 none none none / none)"), "color(rec2020 none none none / none)");
  });
  it.skip("[test_computed_value] color(rec2020 none none none)", () => {
    assert.strictEqual(resolve("color(rec2020 none none none)"), "color(rec2020 none none none)");
  });
  it.skip("[test_computed_value] color(rec2020 10% none none / none)", () => {
    assert.strictEqual(resolve("color(rec2020 10% none none / none)"), "color(rec2020 0.1 none none / none)");
  });
  it.skip("[test_computed_value] color(rec2020 none none none / 0.5)", () => {
    assert.strictEqual(resolve("color(rec2020 none none none / 0.5)"), "color(rec2020 none none none / 0.5)");
  });
  it.skip("[test_computed_value] color(rec2020 0 0 0 / none)", () => {
    assert.strictEqual(resolve("color(rec2020 0 0 0 / none)"), "color(rec2020 0 0 0 / none)");
  });
  it.skip("[test_computed_value] color(rec2020 calc(NaN) 0 0)", () => {
    assert.strictEqual(resolve("color(rec2020 calc(NaN) 0 0)"), "color(rec2020 0 0 0)");
  });
  it.skip("[test_computed_value] color(rec2020 calc(0 / 0) 0 0)", () => {
    assert.strictEqual(resolve("color(rec2020 calc(0 / 0) 0 0)"), "color(rec2020 0 0 0)");
  });
  it.skip("[test_computed_value] color(rec2020 calc(50% + (sign(1em - 10px) * 10%)) 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("color(rec2020 calc(50% + (sign(1em - 10px) * 10%)) 0 0 / 0.5)"), "color(rec2020 0.6 0 0 / 0.5)");
  });
  it.skip("[test_computed_value] color(rec2020 0.5 0 0 / calc(50% + (sign(1em - 10px) * 10%)))", () => {
    assert.strictEqual(resolve("color(rec2020 0.5 0 0 / calc(50% + (sign(1em - 10px) * 10%)))"), "color(rec2020 0.5 0 0 / 0.6)");
  });
  it("[test_computed_value] color(prophoto-rgb 0% 0% 0%)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 0% 0% 0%)"), "color(prophoto-rgb 0 0 0)");
  });
  it("[test_computed_value] color(prophoto-rgb 10% 10% 10%)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 10% 10% 10%)"), "color(prophoto-rgb 0.1 0.1 0.1)");
  });
  it("[test_computed_value] color(prophoto-rgb .2 .2 25%)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb .2 .2 25%)"), "color(prophoto-rgb 0.2 0.2 0.25)");
  });
  it("[test_computed_value] color(prophoto-rgb 0 0 0 / 1)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 0 0 0 / 1)"), "color(prophoto-rgb 0 0 0)");
  });
  it("[test_computed_value] color(prophoto-rgb 0% 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 0% 0 0 / 0.5)"), "color(prophoto-rgb 0 0 0 / 0.5)");
  });
  it("[test_computed_value] color(prophoto-rgb 20% 0 10/0.5)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 20% 0 10/0.5)"), "color(prophoto-rgb 0.2 0 10 / 0.5)");
  });
  it("[test_computed_value] color(prophoto-rgb 20% 0 10/50%)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 20% 0 10/50%)"), "color(prophoto-rgb 0.2 0 10 / 0.5)");
  });
  it("[test_computed_value] color(prophoto-rgb 400% 0 10/50%)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 400% 0 10/50%)"), "color(prophoto-rgb 4 0 10 / 0.5)");
  });
  it("[test_computed_value] color(prophoto-rgb 50% -160 160)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 50% -160 160)"), "color(prophoto-rgb 0.5 -160 160)");
  });
  it("[test_computed_value] color(prophoto-rgb 50% -200 200)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 50% -200 200)"), "color(prophoto-rgb 0.5 -200 200)");
  });
  it("[test_computed_value] color(prophoto-rgb 0 0 0 / -10%)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 0 0 0 / -10%)"), "color(prophoto-rgb 0 0 0 / 0)");
  });
  it("[test_computed_value] color(prophoto-rgb 0 0 0 / 110%)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 0 0 0 / 110%)"), "color(prophoto-rgb 0 0 0)");
  });
  it("[test_computed_value] color(prophoto-rgb 0 0 0 / 300%)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 0 0 0 / 300%)"), "color(prophoto-rgb 0 0 0)");
  });
  it("[test_computed_value] color(prophoto-rgb 200 200 200)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 200 200 200)"), "color(prophoto-rgb 200 200 200)");
  });
  it("[test_computed_value] color(prophoto-rgb 200 200 200 / 200)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 200 200 200 / 200)"), "color(prophoto-rgb 200 200 200)");
  });
  it("[test_computed_value] color(prophoto-rgb -200 -200 -200)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb -200 -200 -200)"), "color(prophoto-rgb -200 -200 -200)");
  });
  it("[test_computed_value] color(prophoto-rgb -200 -200 -200 / -200)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb -200 -200 -200 / -200)"), "color(prophoto-rgb -200 -200 -200 / 0)");
  });
  it("[test_computed_value] color(prophoto-rgb 200% 200% 200%)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 200% 200% 200%)"), "color(prophoto-rgb 2 2 2)");
  });
  it("[test_computed_value] color(prophoto-rgb 200% 200% 200% / 200%)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 200% 200% 200% / 200%)"), "color(prophoto-rgb 2 2 2)");
  });
  it("[test_computed_value] color(prophoto-rgb -200% -200% -200% / -200%)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb -200% -200% -200% / -200%)"), "color(prophoto-rgb -2 -2 -2 / 0)");
  });
  it.skip("[test_computed_value] color(prophoto-rgb calc(0.5 + 1) calc(0.5 - 1) calc(0.5) / calc(-0.5 + 1))", () => {
    assert.strictEqual(resolve("color(prophoto-rgb calc(0.5 + 1) calc(0.5 - 1) calc(0.5) / calc(-0.5 + 1))"), "color(prophoto-rgb 1.5 -0.5 0.5 / 0.5)");
  });
  it.skip("[test_computed_value] color(prophoto-rgb calc(50% * 3) calc(-150% / 3) calc(50%) / calc(-50% * 3))", () => {
    assert.strictEqual(resolve("color(prophoto-rgb calc(50% * 3) calc(-150% / 3) calc(50%) / calc(-50% * 3))"), "color(prophoto-rgb 1.5 -0.5 0.5 / 0)");
  });
  it.skip("[test_computed_value] color(prophoto-rgb none none none / none)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb none none none / none)"), "color(prophoto-rgb none none none / none)");
  });
  it.skip("[test_computed_value] color(prophoto-rgb none none none)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb none none none)"), "color(prophoto-rgb none none none)");
  });
  it.skip("[test_computed_value] color(prophoto-rgb 10% none none / none)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 10% none none / none)"), "color(prophoto-rgb 0.1 none none / none)");
  });
  it.skip("[test_computed_value] color(prophoto-rgb none none none / 0.5)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb none none none / 0.5)"), "color(prophoto-rgb none none none / 0.5)");
  });
  it.skip("[test_computed_value] color(prophoto-rgb 0 0 0 / none)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 0 0 0 / none)"), "color(prophoto-rgb 0 0 0 / none)");
  });
  it.skip("[test_computed_value] color(prophoto-rgb calc(NaN) 0 0)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb calc(NaN) 0 0)"), "color(prophoto-rgb 0 0 0)");
  });
  it.skip("[test_computed_value] color(prophoto-rgb calc(0 / 0) 0 0)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb calc(0 / 0) 0 0)"), "color(prophoto-rgb 0 0 0)");
  });
  it.skip("[test_computed_value] color(prophoto-rgb calc(50% + (sign(1em - 10px) * 10%)) 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb calc(50% + (sign(1em - 10px) * 10%)) 0 0 / 0.5)"), "color(prophoto-rgb 0.6 0 0 / 0.5)");
  });
  it.skip("[test_computed_value] color(prophoto-rgb 0.5 0 0 / calc(50% + (sign(1em - 10px) * 10%)))", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 0.5 0 0 / calc(50% + (sign(1em - 10px) * 10%)))"), "color(prophoto-rgb 0.5 0 0 / 0.6)");
  });
  it("[test_computed_value] color(display-p3 0% 0% 0%)", () => {
    assert.strictEqual(resolve("color(display-p3 0% 0% 0%)"), "color(display-p3 0 0 0)");
  });
  it("[test_computed_value] color(display-p3 10% 10% 10%)", () => {
    assert.strictEqual(resolve("color(display-p3 10% 10% 10%)"), "color(display-p3 0.1 0.1 0.1)");
  });
  it("[test_computed_value] color(display-p3 .2 .2 25%)", () => {
    assert.strictEqual(resolve("color(display-p3 .2 .2 25%)"), "color(display-p3 0.2 0.2 0.25)");
  });
  it("[test_computed_value] color(display-p3 0 0 0 / 1)", () => {
    assert.strictEqual(resolve("color(display-p3 0 0 0 / 1)"), "color(display-p3 0 0 0)");
  });
  it("[test_computed_value] color(display-p3 0% 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("color(display-p3 0% 0 0 / 0.5)"), "color(display-p3 0 0 0 / 0.5)");
  });
  it("[test_computed_value] color(display-p3 20% 0 10/0.5)", () => {
    assert.strictEqual(resolve("color(display-p3 20% 0 10/0.5)"), "color(display-p3 0.2 0 10 / 0.5)");
  });
  it("[test_computed_value] color(display-p3 20% 0 10/50%)", () => {
    assert.strictEqual(resolve("color(display-p3 20% 0 10/50%)"), "color(display-p3 0.2 0 10 / 0.5)");
  });
  it("[test_computed_value] color(display-p3 400% 0 10/50%)", () => {
    assert.strictEqual(resolve("color(display-p3 400% 0 10/50%)"), "color(display-p3 4 0 10 / 0.5)");
  });
  it("[test_computed_value] color(display-p3 50% -160 160)", () => {
    assert.strictEqual(resolve("color(display-p3 50% -160 160)"), "color(display-p3 0.5 -160 160)");
  });
  it("[test_computed_value] color(display-p3 50% -200 200)", () => {
    assert.strictEqual(resolve("color(display-p3 50% -200 200)"), "color(display-p3 0.5 -200 200)");
  });
  it("[test_computed_value] color(display-p3 0 0 0 / -10%)", () => {
    assert.strictEqual(resolve("color(display-p3 0 0 0 / -10%)"), "color(display-p3 0 0 0 / 0)");
  });
  it("[test_computed_value] color(display-p3 0 0 0 / 110%)", () => {
    assert.strictEqual(resolve("color(display-p3 0 0 0 / 110%)"), "color(display-p3 0 0 0)");
  });
  it("[test_computed_value] color(display-p3 0 0 0 / 300%)", () => {
    assert.strictEqual(resolve("color(display-p3 0 0 0 / 300%)"), "color(display-p3 0 0 0)");
  });
  it("[test_computed_value] color(display-p3 200 200 200)", () => {
    assert.strictEqual(resolve("color(display-p3 200 200 200)"), "color(display-p3 200 200 200)");
  });
  it("[test_computed_value] color(display-p3 200 200 200 / 200)", () => {
    assert.strictEqual(resolve("color(display-p3 200 200 200 / 200)"), "color(display-p3 200 200 200)");
  });
  it("[test_computed_value] color(display-p3 -200 -200 -200)", () => {
    assert.strictEqual(resolve("color(display-p3 -200 -200 -200)"), "color(display-p3 -200 -200 -200)");
  });
  it("[test_computed_value] color(display-p3 -200 -200 -200 / -200)", () => {
    assert.strictEqual(resolve("color(display-p3 -200 -200 -200 / -200)"), "color(display-p3 -200 -200 -200 / 0)");
  });
  it("[test_computed_value] color(display-p3 200% 200% 200%)", () => {
    assert.strictEqual(resolve("color(display-p3 200% 200% 200%)"), "color(display-p3 2 2 2)");
  });
  it("[test_computed_value] color(display-p3 200% 200% 200% / 200%)", () => {
    assert.strictEqual(resolve("color(display-p3 200% 200% 200% / 200%)"), "color(display-p3 2 2 2)");
  });
  it("[test_computed_value] color(display-p3 -200% -200% -200% / -200%)", () => {
    assert.strictEqual(resolve("color(display-p3 -200% -200% -200% / -200%)"), "color(display-p3 -2 -2 -2 / 0)");
  });
  it.skip("[test_computed_value] color(display-p3 calc(0.5 + 1) calc(0.5 - 1) calc(0.5) / calc(-0.5 + 1))", () => {
    assert.strictEqual(resolve("color(display-p3 calc(0.5 + 1) calc(0.5 - 1) calc(0.5) / calc(-0.5 + 1))"), "color(display-p3 1.5 -0.5 0.5 / 0.5)");
  });
  it.skip("[test_computed_value] color(display-p3 calc(50% * 3) calc(-150% / 3) calc(50%) / calc(-50% * 3))", () => {
    assert.strictEqual(resolve("color(display-p3 calc(50% * 3) calc(-150% / 3) calc(50%) / calc(-50% * 3))"), "color(display-p3 1.5 -0.5 0.5 / 0)");
  });
  it.skip("[test_computed_value] color(display-p3 none none none / none)", () => {
    assert.strictEqual(resolve("color(display-p3 none none none / none)"), "color(display-p3 none none none / none)");
  });
  it.skip("[test_computed_value] color(display-p3 none none none)", () => {
    assert.strictEqual(resolve("color(display-p3 none none none)"), "color(display-p3 none none none)");
  });
  it.skip("[test_computed_value] color(display-p3 10% none none / none)", () => {
    assert.strictEqual(resolve("color(display-p3 10% none none / none)"), "color(display-p3 0.1 none none / none)");
  });
  it.skip("[test_computed_value] color(display-p3 none none none / 0.5)", () => {
    assert.strictEqual(resolve("color(display-p3 none none none / 0.5)"), "color(display-p3 none none none / 0.5)");
  });
  it.skip("[test_computed_value] color(display-p3 0 0 0 / none)", () => {
    assert.strictEqual(resolve("color(display-p3 0 0 0 / none)"), "color(display-p3 0 0 0 / none)");
  });
  it.skip("[test_computed_value] color(display-p3 calc(NaN) 0 0)", () => {
    assert.strictEqual(resolve("color(display-p3 calc(NaN) 0 0)"), "color(display-p3 0 0 0)");
  });
  it.skip("[test_computed_value] color(display-p3 calc(0 / 0) 0 0)", () => {
    assert.strictEqual(resolve("color(display-p3 calc(0 / 0) 0 0)"), "color(display-p3 0 0 0)");
  });
  it.skip("[test_computed_value] color(display-p3 calc(50% + (sign(1em - 10px) * 10%)) 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("color(display-p3 calc(50% + (sign(1em - 10px) * 10%)) 0 0 / 0.5)"), "color(display-p3 0.6 0 0 / 0.5)");
  });
  it.skip("[test_computed_value] color(display-p3 0.5 0 0 / calc(50% + (sign(1em - 10px) * 10%)))", () => {
    assert.strictEqual(resolve("color(display-p3 0.5 0 0 / calc(50% + (sign(1em - 10px) * 10%)))"), "color(display-p3 0.5 0 0 / 0.6)");
  });
  it("[test_computed_value] color(display-p3-linear 0% 0% 0%)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 0% 0% 0%)"), "color(display-p3-linear 0 0 0)");
  });
  it("[test_computed_value] color(display-p3-linear 10% 10% 10%)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 10% 10% 10%)"), "color(display-p3-linear 0.1 0.1 0.1)");
  });
  it("[test_computed_value] color(display-p3-linear .2 .2 25%)", () => {
    assert.strictEqual(resolve("color(display-p3-linear .2 .2 25%)"), "color(display-p3-linear 0.2 0.2 0.25)");
  });
  it("[test_computed_value] color(display-p3-linear 0 0 0 / 1)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 0 0 0 / 1)"), "color(display-p3-linear 0 0 0)");
  });
  it("[test_computed_value] color(display-p3-linear 0% 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 0% 0 0 / 0.5)"), "color(display-p3-linear 0 0 0 / 0.5)");
  });
  it("[test_computed_value] color(display-p3-linear 20% 0 10/0.5)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 20% 0 10/0.5)"), "color(display-p3-linear 0.2 0 10 / 0.5)");
  });
  it("[test_computed_value] color(display-p3-linear 20% 0 10/50%)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 20% 0 10/50%)"), "color(display-p3-linear 0.2 0 10 / 0.5)");
  });
  it("[test_computed_value] color(display-p3-linear 400% 0 10/50%)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 400% 0 10/50%)"), "color(display-p3-linear 4 0 10 / 0.5)");
  });
  it("[test_computed_value] color(display-p3-linear 50% -160 160)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 50% -160 160)"), "color(display-p3-linear 0.5 -160 160)");
  });
  it("[test_computed_value] color(display-p3-linear 50% -200 200)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 50% -200 200)"), "color(display-p3-linear 0.5 -200 200)");
  });
  it("[test_computed_value] color(display-p3-linear 0 0 0 / -10%)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 0 0 0 / -10%)"), "color(display-p3-linear 0 0 0 / 0)");
  });
  it("[test_computed_value] color(display-p3-linear 0 0 0 / 110%)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 0 0 0 / 110%)"), "color(display-p3-linear 0 0 0)");
  });
  it("[test_computed_value] color(display-p3-linear 0 0 0 / 300%)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 0 0 0 / 300%)"), "color(display-p3-linear 0 0 0)");
  });
  it("[test_computed_value] color(display-p3-linear 200 200 200)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 200 200 200)"), "color(display-p3-linear 200 200 200)");
  });
  it("[test_computed_value] color(display-p3-linear 200 200 200 / 200)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 200 200 200 / 200)"), "color(display-p3-linear 200 200 200)");
  });
  it("[test_computed_value] color(display-p3-linear -200 -200 -200)", () => {
    assert.strictEqual(resolve("color(display-p3-linear -200 -200 -200)"), "color(display-p3-linear -200 -200 -200)");
  });
  it("[test_computed_value] color(display-p3-linear -200 -200 -200 / -200)", () => {
    assert.strictEqual(resolve("color(display-p3-linear -200 -200 -200 / -200)"), "color(display-p3-linear -200 -200 -200 / 0)");
  });
  it("[test_computed_value] color(display-p3-linear 200% 200% 200%)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 200% 200% 200%)"), "color(display-p3-linear 2 2 2)");
  });
  it("[test_computed_value] color(display-p3-linear 200% 200% 200% / 200%)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 200% 200% 200% / 200%)"), "color(display-p3-linear 2 2 2)");
  });
  it("[test_computed_value] color(display-p3-linear -200% -200% -200% / -200%)", () => {
    assert.strictEqual(resolve("color(display-p3-linear -200% -200% -200% / -200%)"), "color(display-p3-linear -2 -2 -2 / 0)");
  });
  it.skip("[test_computed_value] color(display-p3-linear calc(0.5 + 1) calc(0.5 - 1) calc(0.5) / calc(-0.5 + 1))", () => {
    assert.strictEqual(resolve("color(display-p3-linear calc(0.5 + 1) calc(0.5 - 1) calc(0.5) / calc(-0.5 + 1))"), "color(display-p3-linear 1.5 -0.5 0.5 / 0.5)");
  });
  it.skip("[test_computed_value] color(display-p3-linear calc(50% * 3) calc(-150% / 3) calc(50%) / calc(-50% * 3))", () => {
    assert.strictEqual(resolve("color(display-p3-linear calc(50% * 3) calc(-150% / 3) calc(50%) / calc(-50% * 3))"), "color(display-p3-linear 1.5 -0.5 0.5 / 0)");
  });
  it.skip("[test_computed_value] color(display-p3-linear none none none / none)", () => {
    assert.strictEqual(resolve("color(display-p3-linear none none none / none)"), "color(display-p3-linear none none none / none)");
  });
  it.skip("[test_computed_value] color(display-p3-linear none none none)", () => {
    assert.strictEqual(resolve("color(display-p3-linear none none none)"), "color(display-p3-linear none none none)");
  });
  it.skip("[test_computed_value] color(display-p3-linear 10% none none / none)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 10% none none / none)"), "color(display-p3-linear 0.1 none none / none)");
  });
  it.skip("[test_computed_value] color(display-p3-linear none none none / 0.5)", () => {
    assert.strictEqual(resolve("color(display-p3-linear none none none / 0.5)"), "color(display-p3-linear none none none / 0.5)");
  });
  it.skip("[test_computed_value] color(display-p3-linear 0 0 0 / none)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 0 0 0 / none)"), "color(display-p3-linear 0 0 0 / none)");
  });
  it.skip("[test_computed_value] color(display-p3-linear calc(NaN) 0 0)", () => {
    assert.strictEqual(resolve("color(display-p3-linear calc(NaN) 0 0)"), "color(display-p3-linear 0 0 0)");
  });
  it.skip("[test_computed_value] color(display-p3-linear calc(0 / 0) 0 0)", () => {
    assert.strictEqual(resolve("color(display-p3-linear calc(0 / 0) 0 0)"), "color(display-p3-linear 0 0 0)");
  });
  it.skip("[test_computed_value] color(display-p3-linear calc(50% + (sign(1em - 10px) * 10%)) 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("color(display-p3-linear calc(50% + (sign(1em - 10px) * 10%)) 0 0 / 0.5)"), "color(display-p3-linear 0.6 0 0 / 0.5)");
  });
  it.skip("[test_computed_value] color(display-p3-linear 0.5 0 0 / calc(50% + (sign(1em - 10px) * 10%)))", () => {
    assert.strictEqual(resolve("color(display-p3-linear 0.5 0 0 / calc(50% + (sign(1em - 10px) * 10%)))"), "color(display-p3-linear 0.5 0 0 / 0.6)");
  });
  it("[test_computed_value] color(xyz 0 0 0)", () => {
    assert.strictEqual(resolve("color(xyz 0 0 0)"), "color(xyz-d65 0 0 0)");
  });
  it("[test_computed_value] color(xyz 0 0 0 / 1)", () => {
    assert.strictEqual(resolve("color(xyz 0 0 0 / 1)"), "color(xyz-d65 0 0 0)");
  });
  it("[test_computed_value] color(xyz 1 1 1)", () => {
    assert.strictEqual(resolve("color(xyz 1 1 1)"), "color(xyz-d65 1 1 1)");
  });
  it("[test_computed_value] color(xyz 1 1 1 / 1)", () => {
    assert.strictEqual(resolve("color(xyz 1 1 1 / 1)"), "color(xyz-d65 1 1 1)");
  });
  it("[test_computed_value] color(xyz -1 -1 -1)", () => {
    assert.strictEqual(resolve("color(xyz -1 -1 -1)"), "color(xyz-d65 -1 -1 -1)");
  });
  it("[test_computed_value] color(xyz 0.1 0.1 0.1)", () => {
    assert.strictEqual(resolve("color(xyz 0.1 0.1 0.1)"), "color(xyz-d65 0.1 0.1 0.1)");
  });
  it("[test_computed_value] color(xyz 10 10 10)", () => {
    assert.strictEqual(resolve("color(xyz 10 10 10)"), "color(xyz-d65 10 10 10)");
  });
  it("[test_computed_value] color(xyz .2 .2 .25)", () => {
    assert.strictEqual(resolve("color(xyz .2 .2 .25)"), "color(xyz-d65 0.2 0.2 0.25)");
  });
  it("[test_computed_value] color(xyz 0 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("color(xyz 0 0 0 / 0.5)"), "color(xyz-d65 0 0 0 / 0.5)");
  });
  it("[test_computed_value] color(xyz .20 0 10/0.5)", () => {
    assert.strictEqual(resolve("color(xyz .20 0 10/0.5)"), "color(xyz-d65 0.2 0 10 / 0.5)");
  });
  it("[test_computed_value] color(xyz .20 0 10/50%)", () => {
    assert.strictEqual(resolve("color(xyz .20 0 10/50%)"), "color(xyz-d65 0.2 0 10 / 0.5)");
  });
  it("[test_computed_value] color(xyz 0 0 0 / -10%)", () => {
    assert.strictEqual(resolve("color(xyz 0 0 0 / -10%)"), "color(xyz-d65 0 0 0 / 0)");
  });
  it("[test_computed_value] color(xyz 0 0 0 / 110%)", () => {
    assert.strictEqual(resolve("color(xyz 0 0 0 / 110%)"), "color(xyz-d65 0 0 0)");
  });
  it("[test_computed_value] color(xyz 0 0 0 / 300%)", () => {
    assert.strictEqual(resolve("color(xyz 0 0 0 / 300%)"), "color(xyz-d65 0 0 0)");
  });
  it.skip("[test_computed_value] color(xyz calc(0.5 + 1) calc(0.5 - 1) calc(0.5) / calc(-0.5 + 1))", () => {
    assert.strictEqual(resolve("color(xyz calc(0.5 + 1) calc(0.5 - 1) calc(0.5) / calc(-0.5 + 1))"), "color(xyz-d65 1.5 -0.5 0.5 / 0.5)");
  });
  it.skip("[test_computed_value] color(xyz none none none / none)", () => {
    assert.strictEqual(resolve("color(xyz none none none / none)"), "color(xyz-d65 none none none / none)");
  });
  it.skip("[test_computed_value] color(xyz none none none)", () => {
    assert.strictEqual(resolve("color(xyz none none none)"), "color(xyz-d65 none none none)");
  });
  it.skip("[test_computed_value] color(xyz 0.2 none none / none)", () => {
    assert.strictEqual(resolve("color(xyz 0.2 none none / none)"), "color(xyz-d65 0.2 none none / none)");
  });
  it.skip("[test_computed_value] color(xyz none none none / 0.5)", () => {
    assert.strictEqual(resolve("color(xyz none none none / 0.5)"), "color(xyz-d65 none none none / 0.5)");
  });
  it.skip("[test_computed_value] color(xyz 0 0 0 / none)", () => {
    assert.strictEqual(resolve("color(xyz 0 0 0 / none)"), "color(xyz-d65 0 0 0 / none)");
  });
  it.skip("[test_computed_value] color(xyz calc(NaN) 0 0)", () => {
    assert.strictEqual(resolve("color(xyz calc(NaN) 0 0)"), "color(xyz-d65 0 0 0)");
  });
  it.skip("[test_computed_value] color(xyz calc(0 / 0) 0 0)", () => {
    assert.strictEqual(resolve("color(xyz calc(0 / 0) 0 0)"), "color(xyz-d65 0 0 0)");
  });
  it.skip("[test_computed_value] color(xyz calc(0.5 + (sign(1em - 10px) * 0.1)) 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("color(xyz calc(0.5 + (sign(1em - 10px) * 0.1)) 0 0 / 0.5)"), "color(xyz-d65 0.6 0 0 / 0.5)");
  });
  it.skip("[test_computed_value] color(xyz 0.5 0 0 / calc(0.5 + (sign(1em - 10px) * 0.1)))", () => {
    assert.strictEqual(resolve("color(xyz 0.5 0 0 / calc(0.5 + (sign(1em - 10px) * 0.1)))"), "color(xyz-d65 0.5 0 0 / 0.6)");
  });
  it("[test_computed_value] color(xyz-d50 0 0 0)", () => {
    assert.strictEqual(resolve("color(xyz-d50 0 0 0)"), "color(xyz-d50 0 0 0)");
  });
  it("[test_computed_value] color(xyz-d50 0 0 0 / 1)", () => {
    assert.strictEqual(resolve("color(xyz-d50 0 0 0 / 1)"), "color(xyz-d50 0 0 0)");
  });
  it("[test_computed_value] color(xyz-d50 1 1 1)", () => {
    assert.strictEqual(resolve("color(xyz-d50 1 1 1)"), "color(xyz-d50 1 1 1)");
  });
  it("[test_computed_value] color(xyz-d50 1 1 1 / 1)", () => {
    assert.strictEqual(resolve("color(xyz-d50 1 1 1 / 1)"), "color(xyz-d50 1 1 1)");
  });
  it("[test_computed_value] color(xyz-d50 -1 -1 -1)", () => {
    assert.strictEqual(resolve("color(xyz-d50 -1 -1 -1)"), "color(xyz-d50 -1 -1 -1)");
  });
  it("[test_computed_value] color(xyz-d50 0.1 0.1 0.1)", () => {
    assert.strictEqual(resolve("color(xyz-d50 0.1 0.1 0.1)"), "color(xyz-d50 0.1 0.1 0.1)");
  });
  it("[test_computed_value] color(xyz-d50 10 10 10)", () => {
    assert.strictEqual(resolve("color(xyz-d50 10 10 10)"), "color(xyz-d50 10 10 10)");
  });
  it("[test_computed_value] color(xyz-d50 .2 .2 .25)", () => {
    assert.strictEqual(resolve("color(xyz-d50 .2 .2 .25)"), "color(xyz-d50 0.2 0.2 0.25)");
  });
  it("[test_computed_value] color(xyz-d50 0 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("color(xyz-d50 0 0 0 / 0.5)"), "color(xyz-d50 0 0 0 / 0.5)");
  });
  it("[test_computed_value] color(xyz-d50 .20 0 10/0.5)", () => {
    assert.strictEqual(resolve("color(xyz-d50 .20 0 10/0.5)"), "color(xyz-d50 0.2 0 10 / 0.5)");
  });
  it("[test_computed_value] color(xyz-d50 .20 0 10/50%)", () => {
    assert.strictEqual(resolve("color(xyz-d50 .20 0 10/50%)"), "color(xyz-d50 0.2 0 10 / 0.5)");
  });
  it("[test_computed_value] color(xyz-d50 0 0 0 / -10%)", () => {
    assert.strictEqual(resolve("color(xyz-d50 0 0 0 / -10%)"), "color(xyz-d50 0 0 0 / 0)");
  });
  it("[test_computed_value] color(xyz-d50 0 0 0 / 110%)", () => {
    assert.strictEqual(resolve("color(xyz-d50 0 0 0 / 110%)"), "color(xyz-d50 0 0 0)");
  });
  it("[test_computed_value] color(xyz-d50 0 0 0 / 300%)", () => {
    assert.strictEqual(resolve("color(xyz-d50 0 0 0 / 300%)"), "color(xyz-d50 0 0 0)");
  });
  it.skip("[test_computed_value] color(xyz-d50 calc(0.5 + 1) calc(0.5 - 1) calc(0.5) / calc(-0.5 + 1))", () => {
    assert.strictEqual(resolve("color(xyz-d50 calc(0.5 + 1) calc(0.5 - 1) calc(0.5) / calc(-0.5 + 1))"), "color(xyz-d50 1.5 -0.5 0.5 / 0.5)");
  });
  it.skip("[test_computed_value] color(xyz-d50 none none none / none)", () => {
    assert.strictEqual(resolve("color(xyz-d50 none none none / none)"), "color(xyz-d50 none none none / none)");
  });
  it.skip("[test_computed_value] color(xyz-d50 none none none)", () => {
    assert.strictEqual(resolve("color(xyz-d50 none none none)"), "color(xyz-d50 none none none)");
  });
  it.skip("[test_computed_value] color(xyz-d50 0.2 none none / none)", () => {
    assert.strictEqual(resolve("color(xyz-d50 0.2 none none / none)"), "color(xyz-d50 0.2 none none / none)");
  });
  it.skip("[test_computed_value] color(xyz-d50 none none none / 0.5)", () => {
    assert.strictEqual(resolve("color(xyz-d50 none none none / 0.5)"), "color(xyz-d50 none none none / 0.5)");
  });
  it.skip("[test_computed_value] color(xyz-d50 0 0 0 / none)", () => {
    assert.strictEqual(resolve("color(xyz-d50 0 0 0 / none)"), "color(xyz-d50 0 0 0 / none)");
  });
  it.skip("[test_computed_value] color(xyz-d50 calc(NaN) 0 0)", () => {
    assert.strictEqual(resolve("color(xyz-d50 calc(NaN) 0 0)"), "color(xyz-d50 0 0 0)");
  });
  it.skip("[test_computed_value] color(xyz-d50 calc(0 / 0) 0 0)", () => {
    assert.strictEqual(resolve("color(xyz-d50 calc(0 / 0) 0 0)"), "color(xyz-d50 0 0 0)");
  });
  it.skip("[test_computed_value] color(xyz-d50 calc(0.5 + (sign(1em - 10px) * 0.1)) 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("color(xyz-d50 calc(0.5 + (sign(1em - 10px) * 0.1)) 0 0 / 0.5)"), "color(xyz-d50 0.6 0 0 / 0.5)");
  });
  it.skip("[test_computed_value] color(xyz-d50 0.5 0 0 / calc(0.5 + (sign(1em - 10px) * 0.1)))", () => {
    assert.strictEqual(resolve("color(xyz-d50 0.5 0 0 / calc(0.5 + (sign(1em - 10px) * 0.1)))"), "color(xyz-d50 0.5 0 0 / 0.6)");
  });
  it("[test_computed_value] color(xyz-d65 0 0 0)", () => {
    assert.strictEqual(resolve("color(xyz-d65 0 0 0)"), "color(xyz-d65 0 0 0)");
  });
  it("[test_computed_value] color(xyz-d65 0 0 0 / 1)", () => {
    assert.strictEqual(resolve("color(xyz-d65 0 0 0 / 1)"), "color(xyz-d65 0 0 0)");
  });
  it("[test_computed_value] color(xyz-d65 1 1 1)", () => {
    assert.strictEqual(resolve("color(xyz-d65 1 1 1)"), "color(xyz-d65 1 1 1)");
  });
  it("[test_computed_value] color(xyz-d65 1 1 1 / 1)", () => {
    assert.strictEqual(resolve("color(xyz-d65 1 1 1 / 1)"), "color(xyz-d65 1 1 1)");
  });
  it("[test_computed_value] color(xyz-d65 -1 -1 -1)", () => {
    assert.strictEqual(resolve("color(xyz-d65 -1 -1 -1)"), "color(xyz-d65 -1 -1 -1)");
  });
  it("[test_computed_value] color(xyz-d65 0.1 0.1 0.1)", () => {
    assert.strictEqual(resolve("color(xyz-d65 0.1 0.1 0.1)"), "color(xyz-d65 0.1 0.1 0.1)");
  });
  it("[test_computed_value] color(xyz-d65 10 10 10)", () => {
    assert.strictEqual(resolve("color(xyz-d65 10 10 10)"), "color(xyz-d65 10 10 10)");
  });
  it("[test_computed_value] color(xyz-d65 .2 .2 .25)", () => {
    assert.strictEqual(resolve("color(xyz-d65 .2 .2 .25)"), "color(xyz-d65 0.2 0.2 0.25)");
  });
  it("[test_computed_value] color(xyz-d65 0 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("color(xyz-d65 0 0 0 / 0.5)"), "color(xyz-d65 0 0 0 / 0.5)");
  });
  it("[test_computed_value] color(xyz-d65 .20 0 10/0.5)", () => {
    assert.strictEqual(resolve("color(xyz-d65 .20 0 10/0.5)"), "color(xyz-d65 0.2 0 10 / 0.5)");
  });
  it("[test_computed_value] color(xyz-d65 .20 0 10/50%)", () => {
    assert.strictEqual(resolve("color(xyz-d65 .20 0 10/50%)"), "color(xyz-d65 0.2 0 10 / 0.5)");
  });
  it("[test_computed_value] color(xyz-d65 0 0 0 / -10%)", () => {
    assert.strictEqual(resolve("color(xyz-d65 0 0 0 / -10%)"), "color(xyz-d65 0 0 0 / 0)");
  });
  it("[test_computed_value] color(xyz-d65 0 0 0 / 110%)", () => {
    assert.strictEqual(resolve("color(xyz-d65 0 0 0 / 110%)"), "color(xyz-d65 0 0 0)");
  });
  it("[test_computed_value] color(xyz-d65 0 0 0 / 300%)", () => {
    assert.strictEqual(resolve("color(xyz-d65 0 0 0 / 300%)"), "color(xyz-d65 0 0 0)");
  });
  it.skip("[test_computed_value] color(xyz-d65 calc(0.5 + 1) calc(0.5 - 1) calc(0.5) / calc(-0.5 + 1))", () => {
    assert.strictEqual(resolve("color(xyz-d65 calc(0.5 + 1) calc(0.5 - 1) calc(0.5) / calc(-0.5 + 1))"), "color(xyz-d65 1.5 -0.5 0.5 / 0.5)");
  });
  it.skip("[test_computed_value] color(xyz-d65 none none none / none)", () => {
    assert.strictEqual(resolve("color(xyz-d65 none none none / none)"), "color(xyz-d65 none none none / none)");
  });
  it.skip("[test_computed_value] color(xyz-d65 none none none)", () => {
    assert.strictEqual(resolve("color(xyz-d65 none none none)"), "color(xyz-d65 none none none)");
  });
  it.skip("[test_computed_value] color(xyz-d65 0.2 none none / none)", () => {
    assert.strictEqual(resolve("color(xyz-d65 0.2 none none / none)"), "color(xyz-d65 0.2 none none / none)");
  });
  it.skip("[test_computed_value] color(xyz-d65 none none none / 0.5)", () => {
    assert.strictEqual(resolve("color(xyz-d65 none none none / 0.5)"), "color(xyz-d65 none none none / 0.5)");
  });
  it.skip("[test_computed_value] color(xyz-d65 0 0 0 / none)", () => {
    assert.strictEqual(resolve("color(xyz-d65 0 0 0 / none)"), "color(xyz-d65 0 0 0 / none)");
  });
  it.skip("[test_computed_value] color(xyz-d65 calc(NaN) 0 0)", () => {
    assert.strictEqual(resolve("color(xyz-d65 calc(NaN) 0 0)"), "color(xyz-d65 0 0 0)");
  });
  it.skip("[test_computed_value] color(xyz-d65 calc(0 / 0) 0 0)", () => {
    assert.strictEqual(resolve("color(xyz-d65 calc(0 / 0) 0 0)"), "color(xyz-d65 0 0 0)");
  });
  it.skip("[test_computed_value] color(xyz-d65 calc(0.5 + (sign(1em - 10px) * 0.1)) 0 0 / 0.5)", () => {
    assert.strictEqual(resolve("color(xyz-d65 calc(0.5 + (sign(1em - 10px) * 0.1)) 0 0 / 0.5)"), "color(xyz-d65 0.6 0 0 / 0.5)");
  });
  it.skip("[test_computed_value] color(xyz-d65 0.5 0 0 / calc(0.5 + (sign(1em - 10px) * 0.1)))", () => {
    assert.strictEqual(resolve("color(xyz-d65 0.5 0 0 / calc(0.5 + (sign(1em - 10px) * 0.1)))"), "color(xyz-d65 0.5 0 0 / 0.6)");
  });
  it("[test_computed_value] color(srgb 1.00 0.50 0.200)", () => {
    assert.strictEqual(resolve("color(srgb 1.00 0.50 0.200)"), "color(srgb 1 0.5 0.2)");
  });
  it("[test_computed_value] color(srgb 100% 50% 20%)", () => {
    assert.strictEqual(resolve("color(srgb 100% 50% 20%)"), "color(srgb 1 0.5 0.2)");
  });
  it("[test_computed_value] color(srgb 100% 0.5 20%)", () => {
    assert.strictEqual(resolve("color(srgb 100% 0.5 20%)"), "color(srgb 1 0.5 0.2)");
  });
  it("[test_computed_value] color(srgb 1.00 50% 0.2)", () => {
    assert.strictEqual(resolve("color(srgb 1.00 50% 0.2)"), "color(srgb 1 0.5 0.2)");
  });
  it.skip("[test_computed_value] color(srgb none none none)", () => {
    assert.strictEqual(resolve("color(srgb none none none)"), "color(srgb none none none)");
  });
  it.skip("[test_computed_value] color(srgb 1.00 none 0.2)", () => {
    assert.strictEqual(resolve("color(srgb 1.00 none 0.2)"), "color(srgb 1 none 0.2)");
  });
  it.skip("[test_computed_value] color(srgb 100% none 20%)", () => {
    assert.strictEqual(resolve("color(srgb 100% none 20%)"), "color(srgb 1 none 0.2)");
  });
  it.skip("[test_computed_value] color(srgb 100% none 0.2)", () => {
    assert.strictEqual(resolve("color(srgb 100% none 0.2)"), "color(srgb 1 none 0.2)");
  });
  it("[test_computed_value] color(srgb 1.00 0.50 0.200 / 0.6)", () => {
    assert.strictEqual(resolve("color(srgb 1.00 0.50 0.200 / 0.6)"), "color(srgb 1 0.5 0.2 / 0.6)");
  });
  it("[test_computed_value] color(srgb 100% 50% 20% / 60%)", () => {
    assert.strictEqual(resolve("color(srgb 100% 50% 20% / 60%)"), "color(srgb 1 0.5 0.2 / 0.6)");
  });
  it("[test_computed_value] color(srgb 100% 0.5 20% / 0.6)", () => {
    assert.strictEqual(resolve("color(srgb 100% 0.5 20% / 0.6)"), "color(srgb 1 0.5 0.2 / 0.6)");
  });
  it("[test_computed_value] color(srgb 1.00 50% 0.2 / 60%)", () => {
    assert.strictEqual(resolve("color(srgb 1.00 50% 0.2 / 60%)"), "color(srgb 1 0.5 0.2 / 0.6)");
  });
  it.skip("[test_computed_value] color(srgb none none none / none)", () => {
    assert.strictEqual(resolve("color(srgb none none none / none)"), "color(srgb none none none / none)");
  });
  it.skip("[test_computed_value] color(srgb 1.00 none 0.2 / none)", () => {
    assert.strictEqual(resolve("color(srgb 1.00 none 0.2 / none)"), "color(srgb 1 none 0.2 / none)");
  });
  it.skip("[test_computed_value] color(srgb 100% none 20% / 30%)", () => {
    assert.strictEqual(resolve("color(srgb 100% none 20% / 30%)"), "color(srgb 1 none 0.2 / 0.3)");
  });
  it.skip("[test_computed_value] color(srgb 100% none 0.2 / 23.7%)", () => {
    assert.strictEqual(resolve("color(srgb 100% none 0.2 / 23.7%)"), "color(srgb 1 none 0.2 / 0.237)");
  });
  it("[test_computed_value] color(srgb-linear 1.00 0.50 0.200)", () => {
    assert.strictEqual(resolve("color(srgb-linear 1.00 0.50 0.200)"), "color(srgb-linear 1 0.5 0.2)");
  });
  it("[test_computed_value] color(srgb-linear 100% 50% 20%)", () => {
    assert.strictEqual(resolve("color(srgb-linear 100% 50% 20%)"), "color(srgb-linear 1 0.5 0.2)");
  });
  it("[test_computed_value] color(srgb-linear 100% 0.5 20%)", () => {
    assert.strictEqual(resolve("color(srgb-linear 100% 0.5 20%)"), "color(srgb-linear 1 0.5 0.2)");
  });
  it("[test_computed_value] color(srgb-linear 1.00 50% 0.2)", () => {
    assert.strictEqual(resolve("color(srgb-linear 1.00 50% 0.2)"), "color(srgb-linear 1 0.5 0.2)");
  });
  it.skip("[test_computed_value] color(srgb-linear none none none)", () => {
    assert.strictEqual(resolve("color(srgb-linear none none none)"), "color(srgb-linear none none none)");
  });
  it.skip("[test_computed_value] color(srgb-linear 1.00 none 0.2)", () => {
    assert.strictEqual(resolve("color(srgb-linear 1.00 none 0.2)"), "color(srgb-linear 1 none 0.2)");
  });
  it.skip("[test_computed_value] color(srgb-linear 100% none 20%)", () => {
    assert.strictEqual(resolve("color(srgb-linear 100% none 20%)"), "color(srgb-linear 1 none 0.2)");
  });
  it.skip("[test_computed_value] color(srgb-linear 100% none 0.2)", () => {
    assert.strictEqual(resolve("color(srgb-linear 100% none 0.2)"), "color(srgb-linear 1 none 0.2)");
  });
  it("[test_computed_value] color(srgb-linear 1.00 0.50 0.200 / 0.6)", () => {
    assert.strictEqual(resolve("color(srgb-linear 1.00 0.50 0.200 / 0.6)"), "color(srgb-linear 1 0.5 0.2 / 0.6)");
  });
  it("[test_computed_value] color(srgb-linear 100% 50% 20% / 60%)", () => {
    assert.strictEqual(resolve("color(srgb-linear 100% 50% 20% / 60%)"), "color(srgb-linear 1 0.5 0.2 / 0.6)");
  });
  it("[test_computed_value] color(srgb-linear 100% 0.5 20% / 0.6)", () => {
    assert.strictEqual(resolve("color(srgb-linear 100% 0.5 20% / 0.6)"), "color(srgb-linear 1 0.5 0.2 / 0.6)");
  });
  it("[test_computed_value] color(srgb-linear 1.00 50% 0.2 / 60%)", () => {
    assert.strictEqual(resolve("color(srgb-linear 1.00 50% 0.2 / 60%)"), "color(srgb-linear 1 0.5 0.2 / 0.6)");
  });
  it.skip("[test_computed_value] color(srgb-linear none none none / none)", () => {
    assert.strictEqual(resolve("color(srgb-linear none none none / none)"), "color(srgb-linear none none none / none)");
  });
  it.skip("[test_computed_value] color(srgb-linear 1.00 none 0.2 / none)", () => {
    assert.strictEqual(resolve("color(srgb-linear 1.00 none 0.2 / none)"), "color(srgb-linear 1 none 0.2 / none)");
  });
  it.skip("[test_computed_value] color(srgb-linear 100% none 20% / 30%)", () => {
    assert.strictEqual(resolve("color(srgb-linear 100% none 20% / 30%)"), "color(srgb-linear 1 none 0.2 / 0.3)");
  });
  it.skip("[test_computed_value] color(srgb-linear 100% none 0.2 / 23.7%)", () => {
    assert.strictEqual(resolve("color(srgb-linear 100% none 0.2 / 23.7%)"), "color(srgb-linear 1 none 0.2 / 0.237)");
  });
  it("[test_computed_value] color(display-p3 1.00 0.50 0.200)", () => {
    assert.strictEqual(resolve("color(display-p3 1.00 0.50 0.200)"), "color(display-p3 1 0.5 0.2)");
  });
  it("[test_computed_value] color(display-p3 100% 50% 20%)", () => {
    assert.strictEqual(resolve("color(display-p3 100% 50% 20%)"), "color(display-p3 1 0.5 0.2)");
  });
  it("[test_computed_value] color(display-p3 100% 0.5 20%)", () => {
    assert.strictEqual(resolve("color(display-p3 100% 0.5 20%)"), "color(display-p3 1 0.5 0.2)");
  });
  it("[test_computed_value] color(display-p3 1.00 50% 0.2)", () => {
    assert.strictEqual(resolve("color(display-p3 1.00 50% 0.2)"), "color(display-p3 1 0.5 0.2)");
  });
  it.skip("[test_computed_value] color(display-p3 none none none)", () => {
    assert.strictEqual(resolve("color(display-p3 none none none)"), "color(display-p3 none none none)");
  });
  it.skip("[test_computed_value] color(display-p3 1.00 none 0.2)", () => {
    assert.strictEqual(resolve("color(display-p3 1.00 none 0.2)"), "color(display-p3 1 none 0.2)");
  });
  it.skip("[test_computed_value] color(display-p3 100% none 20%)", () => {
    assert.strictEqual(resolve("color(display-p3 100% none 20%)"), "color(display-p3 1 none 0.2)");
  });
  it.skip("[test_computed_value] color(display-p3 100% none 0.2)", () => {
    assert.strictEqual(resolve("color(display-p3 100% none 0.2)"), "color(display-p3 1 none 0.2)");
  });
  it("[test_computed_value] color(display-p3 1.00 0.50 0.200 / 0.6)", () => {
    assert.strictEqual(resolve("color(display-p3 1.00 0.50 0.200 / 0.6)"), "color(display-p3 1 0.5 0.2 / 0.6)");
  });
  it("[test_computed_value] color(display-p3 100% 50% 20% / 60%)", () => {
    assert.strictEqual(resolve("color(display-p3 100% 50% 20% / 60%)"), "color(display-p3 1 0.5 0.2 / 0.6)");
  });
  it("[test_computed_value] color(display-p3 100% 0.5 20% / 0.6)", () => {
    assert.strictEqual(resolve("color(display-p3 100% 0.5 20% / 0.6)"), "color(display-p3 1 0.5 0.2 / 0.6)");
  });
  it("[test_computed_value] color(display-p3 1.00 50% 0.2 / 60%)", () => {
    assert.strictEqual(resolve("color(display-p3 1.00 50% 0.2 / 60%)"), "color(display-p3 1 0.5 0.2 / 0.6)");
  });
  it.skip("[test_computed_value] color(display-p3 none none none / none)", () => {
    assert.strictEqual(resolve("color(display-p3 none none none / none)"), "color(display-p3 none none none / none)");
  });
  it.skip("[test_computed_value] color(display-p3 1.00 none 0.2 / none)", () => {
    assert.strictEqual(resolve("color(display-p3 1.00 none 0.2 / none)"), "color(display-p3 1 none 0.2 / none)");
  });
  it.skip("[test_computed_value] color(display-p3 100% none 20% / 30%)", () => {
    assert.strictEqual(resolve("color(display-p3 100% none 20% / 30%)"), "color(display-p3 1 none 0.2 / 0.3)");
  });
  it.skip("[test_computed_value] color(display-p3 100% none 0.2 / 23.7%)", () => {
    assert.strictEqual(resolve("color(display-p3 100% none 0.2 / 23.7%)"), "color(display-p3 1 none 0.2 / 0.237)");
  });
  it("[test_computed_value] color(display-p3-linear 1.00 0.50 0.200)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 1.00 0.50 0.200)"), "color(display-p3-linear 1 0.5 0.2)");
  });
  it("[test_computed_value] color(display-p3-linear 100% 50% 20%)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 100% 50% 20%)"), "color(display-p3-linear 1 0.5 0.2)");
  });
  it("[test_computed_value] color(display-p3-linear 100% 0.5 20%)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 100% 0.5 20%)"), "color(display-p3-linear 1 0.5 0.2)");
  });
  it("[test_computed_value] color(display-p3-linear 1.00 50% 0.2)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 1.00 50% 0.2)"), "color(display-p3-linear 1 0.5 0.2)");
  });
  it.skip("[test_computed_value] color(display-p3-linear none none none)", () => {
    assert.strictEqual(resolve("color(display-p3-linear none none none)"), "color(display-p3-linear none none none)");
  });
  it.skip("[test_computed_value] color(display-p3-linear 1.00 none 0.2)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 1.00 none 0.2)"), "color(display-p3-linear 1 none 0.2)");
  });
  it.skip("[test_computed_value] color(display-p3-linear 100% none 20%)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 100% none 20%)"), "color(display-p3-linear 1 none 0.2)");
  });
  it.skip("[test_computed_value] color(display-p3-linear 100% none 0.2)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 100% none 0.2)"), "color(display-p3-linear 1 none 0.2)");
  });
  it("[test_computed_value] color(display-p3-linear 1.00 0.50 0.200 / 0.6)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 1.00 0.50 0.200 / 0.6)"), "color(display-p3-linear 1 0.5 0.2 / 0.6)");
  });
  it("[test_computed_value] color(display-p3-linear 100% 50% 20% / 60%)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 100% 50% 20% / 60%)"), "color(display-p3-linear 1 0.5 0.2 / 0.6)");
  });
  it("[test_computed_value] color(display-p3-linear 100% 0.5 20% / 0.6)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 100% 0.5 20% / 0.6)"), "color(display-p3-linear 1 0.5 0.2 / 0.6)");
  });
  it("[test_computed_value] color(display-p3-linear 1.00 50% 0.2 / 60%)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 1.00 50% 0.2 / 60%)"), "color(display-p3-linear 1 0.5 0.2 / 0.6)");
  });
  it.skip("[test_computed_value] color(display-p3-linear none none none / none)", () => {
    assert.strictEqual(resolve("color(display-p3-linear none none none / none)"), "color(display-p3-linear none none none / none)");
  });
  it.skip("[test_computed_value] color(display-p3-linear 1.00 none 0.2 / none)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 1.00 none 0.2 / none)"), "color(display-p3-linear 1 none 0.2 / none)");
  });
  it.skip("[test_computed_value] color(display-p3-linear 100% none 20% / 30%)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 100% none 20% / 30%)"), "color(display-p3-linear 1 none 0.2 / 0.3)");
  });
  it.skip("[test_computed_value] color(display-p3-linear 100% none 0.2 / 23.7%)", () => {
    assert.strictEqual(resolve("color(display-p3-linear 100% none 0.2 / 23.7%)"), "color(display-p3-linear 1 none 0.2 / 0.237)");
  });
  it("[test_computed_value] color(a98-rgb 1.00 0.50 0.200)", () => {
    assert.strictEqual(resolve("color(a98-rgb 1.00 0.50 0.200)"), "color(a98-rgb 1 0.5 0.2)");
  });
  it("[test_computed_value] color(a98-rgb 100% 50% 20%)", () => {
    assert.strictEqual(resolve("color(a98-rgb 100% 50% 20%)"), "color(a98-rgb 1 0.5 0.2)");
  });
  it("[test_computed_value] color(a98-rgb 100% 0.5 20%)", () => {
    assert.strictEqual(resolve("color(a98-rgb 100% 0.5 20%)"), "color(a98-rgb 1 0.5 0.2)");
  });
  it("[test_computed_value] color(a98-rgb 1.00 50% 0.2)", () => {
    assert.strictEqual(resolve("color(a98-rgb 1.00 50% 0.2)"), "color(a98-rgb 1 0.5 0.2)");
  });
  it.skip("[test_computed_value] color(a98-rgb none none none)", () => {
    assert.strictEqual(resolve("color(a98-rgb none none none)"), "color(a98-rgb none none none)");
  });
  it.skip("[test_computed_value] color(a98-rgb 1.00 none 0.2)", () => {
    assert.strictEqual(resolve("color(a98-rgb 1.00 none 0.2)"), "color(a98-rgb 1 none 0.2)");
  });
  it.skip("[test_computed_value] color(a98-rgb 100% none 20%)", () => {
    assert.strictEqual(resolve("color(a98-rgb 100% none 20%)"), "color(a98-rgb 1 none 0.2)");
  });
  it.skip("[test_computed_value] color(a98-rgb 100% none 0.2)", () => {
    assert.strictEqual(resolve("color(a98-rgb 100% none 0.2)"), "color(a98-rgb 1 none 0.2)");
  });
  it("[test_computed_value] color(a98-rgb 1.00 0.50 0.200 / 0.6)", () => {
    assert.strictEqual(resolve("color(a98-rgb 1.00 0.50 0.200 / 0.6)"), "color(a98-rgb 1 0.5 0.2 / 0.6)");
  });
  it("[test_computed_value] color(a98-rgb 100% 50% 20% / 60%)", () => {
    assert.strictEqual(resolve("color(a98-rgb 100% 50% 20% / 60%)"), "color(a98-rgb 1 0.5 0.2 / 0.6)");
  });
  it("[test_computed_value] color(a98-rgb 100% 0.5 20% / 0.6)", () => {
    assert.strictEqual(resolve("color(a98-rgb 100% 0.5 20% / 0.6)"), "color(a98-rgb 1 0.5 0.2 / 0.6)");
  });
  it("[test_computed_value] color(a98-rgb 1.00 50% 0.2 / 60%)", () => {
    assert.strictEqual(resolve("color(a98-rgb 1.00 50% 0.2 / 60%)"), "color(a98-rgb 1 0.5 0.2 / 0.6)");
  });
  it.skip("[test_computed_value] color(a98-rgb none none none / none)", () => {
    assert.strictEqual(resolve("color(a98-rgb none none none / none)"), "color(a98-rgb none none none / none)");
  });
  it.skip("[test_computed_value] color(a98-rgb 1.00 none 0.2 / none)", () => {
    assert.strictEqual(resolve("color(a98-rgb 1.00 none 0.2 / none)"), "color(a98-rgb 1 none 0.2 / none)");
  });
  it.skip("[test_computed_value] color(a98-rgb 100% none 20% / 30%)", () => {
    assert.strictEqual(resolve("color(a98-rgb 100% none 20% / 30%)"), "color(a98-rgb 1 none 0.2 / 0.3)");
  });
  it.skip("[test_computed_value] color(a98-rgb 100% none 0.2 / 23.7%)", () => {
    assert.strictEqual(resolve("color(a98-rgb 100% none 0.2 / 23.7%)"), "color(a98-rgb 1 none 0.2 / 0.237)");
  });
  it("[test_computed_value] color(prophoto-rgb 1.00 0.50 0.200)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 1.00 0.50 0.200)"), "color(prophoto-rgb 1 0.5 0.2)");
  });
  it("[test_computed_value] color(prophoto-rgb 100% 50% 20%)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 100% 50% 20%)"), "color(prophoto-rgb 1 0.5 0.2)");
  });
  it("[test_computed_value] color(prophoto-rgb 100% 0.5 20%)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 100% 0.5 20%)"), "color(prophoto-rgb 1 0.5 0.2)");
  });
  it("[test_computed_value] color(prophoto-rgb 1.00 50% 0.2)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 1.00 50% 0.2)"), "color(prophoto-rgb 1 0.5 0.2)");
  });
  it.skip("[test_computed_value] color(prophoto-rgb none none none)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb none none none)"), "color(prophoto-rgb none none none)");
  });
  it.skip("[test_computed_value] color(prophoto-rgb 1.00 none 0.2)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 1.00 none 0.2)"), "color(prophoto-rgb 1 none 0.2)");
  });
  it.skip("[test_computed_value] color(prophoto-rgb 100% none 20%)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 100% none 20%)"), "color(prophoto-rgb 1 none 0.2)");
  });
  it.skip("[test_computed_value] color(prophoto-rgb 100% none 0.2)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 100% none 0.2)"), "color(prophoto-rgb 1 none 0.2)");
  });
  it("[test_computed_value] color(prophoto-rgb 1.00 0.50 0.200 / 0.6)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 1.00 0.50 0.200 / 0.6)"), "color(prophoto-rgb 1 0.5 0.2 / 0.6)");
  });
  it("[test_computed_value] color(prophoto-rgb 100% 50% 20% / 60%)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 100% 50% 20% / 60%)"), "color(prophoto-rgb 1 0.5 0.2 / 0.6)");
  });
  it("[test_computed_value] color(prophoto-rgb 100% 0.5 20% / 0.6)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 100% 0.5 20% / 0.6)"), "color(prophoto-rgb 1 0.5 0.2 / 0.6)");
  });
  it("[test_computed_value] color(prophoto-rgb 1.00 50% 0.2 / 60%)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 1.00 50% 0.2 / 60%)"), "color(prophoto-rgb 1 0.5 0.2 / 0.6)");
  });
  it.skip("[test_computed_value] color(prophoto-rgb none none none / none)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb none none none / none)"), "color(prophoto-rgb none none none / none)");
  });
  it.skip("[test_computed_value] color(prophoto-rgb 1.00 none 0.2 / none)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 1.00 none 0.2 / none)"), "color(prophoto-rgb 1 none 0.2 / none)");
  });
  it.skip("[test_computed_value] color(prophoto-rgb 100% none 20% / 30%)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 100% none 20% / 30%)"), "color(prophoto-rgb 1 none 0.2 / 0.3)");
  });
  it.skip("[test_computed_value] color(prophoto-rgb 100% none 0.2 / 23.7%)", () => {
    assert.strictEqual(resolve("color(prophoto-rgb 100% none 0.2 / 23.7%)"), "color(prophoto-rgb 1 none 0.2 / 0.237)");
  });
  it("[test_computed_value] color(rec2020 1.00 0.50 0.200)", () => {
    assert.strictEqual(resolve("color(rec2020 1.00 0.50 0.200)"), "color(rec2020 1 0.5 0.2)");
  });
  it("[test_computed_value] color(rec2020 100% 50% 20%)", () => {
    assert.strictEqual(resolve("color(rec2020 100% 50% 20%)"), "color(rec2020 1 0.5 0.2)");
  });
  it("[test_computed_value] color(rec2020 100% 0.5 20%)", () => {
    assert.strictEqual(resolve("color(rec2020 100% 0.5 20%)"), "color(rec2020 1 0.5 0.2)");
  });
  it("[test_computed_value] color(rec2020 1.00 50% 0.2)", () => {
    assert.strictEqual(resolve("color(rec2020 1.00 50% 0.2)"), "color(rec2020 1 0.5 0.2)");
  });
  it.skip("[test_computed_value] color(rec2020 none none none)", () => {
    assert.strictEqual(resolve("color(rec2020 none none none)"), "color(rec2020 none none none)");
  });
  it.skip("[test_computed_value] color(rec2020 1.00 none 0.2)", () => {
    assert.strictEqual(resolve("color(rec2020 1.00 none 0.2)"), "color(rec2020 1 none 0.2)");
  });
  it.skip("[test_computed_value] color(rec2020 100% none 20%)", () => {
    assert.strictEqual(resolve("color(rec2020 100% none 20%)"), "color(rec2020 1 none 0.2)");
  });
  it.skip("[test_computed_value] color(rec2020 100% none 0.2)", () => {
    assert.strictEqual(resolve("color(rec2020 100% none 0.2)"), "color(rec2020 1 none 0.2)");
  });
  it("[test_computed_value] color(rec2020 1.00 0.50 0.200 / 0.6)", () => {
    assert.strictEqual(resolve("color(rec2020 1.00 0.50 0.200 / 0.6)"), "color(rec2020 1 0.5 0.2 / 0.6)");
  });
  it("[test_computed_value] color(rec2020 100% 50% 20% / 60%)", () => {
    assert.strictEqual(resolve("color(rec2020 100% 50% 20% / 60%)"), "color(rec2020 1 0.5 0.2 / 0.6)");
  });
  it("[test_computed_value] color(rec2020 100% 0.5 20% / 0.6)", () => {
    assert.strictEqual(resolve("color(rec2020 100% 0.5 20% / 0.6)"), "color(rec2020 1 0.5 0.2 / 0.6)");
  });
  it("[test_computed_value] color(rec2020 1.00 50% 0.2 / 60%)", () => {
    assert.strictEqual(resolve("color(rec2020 1.00 50% 0.2 / 60%)"), "color(rec2020 1 0.5 0.2 / 0.6)");
  });
  it.skip("[test_computed_value] color(rec2020 none none none / none)", () => {
    assert.strictEqual(resolve("color(rec2020 none none none / none)"), "color(rec2020 none none none / none)");
  });
  it.skip("[test_computed_value] color(rec2020 1.00 none 0.2 / none)", () => {
    assert.strictEqual(resolve("color(rec2020 1.00 none 0.2 / none)"), "color(rec2020 1 none 0.2 / none)");
  });
  it.skip("[test_computed_value] color(rec2020 100% none 20% / 30%)", () => {
    assert.strictEqual(resolve("color(rec2020 100% none 20% / 30%)"), "color(rec2020 1 none 0.2 / 0.3)");
  });
  it.skip("[test_computed_value] color(rec2020 100% none 0.2 / 23.7%)", () => {
    assert.strictEqual(resolve("color(rec2020 100% none 0.2 / 23.7%)"), "color(rec2020 1 none 0.2 / 0.237)");
  });
  it("[test_computed_value] color(xyz-d50 1.00 0.50 0.200)", () => {
    assert.strictEqual(resolve("color(xyz-d50 1.00 0.50 0.200)"), "color(xyz-d50 1 0.5 0.2)");
  });
  it("[test_computed_value] color(xyz-d50 100% 50% 20%)", () => {
    assert.strictEqual(resolve("color(xyz-d50 100% 50% 20%)"), "color(xyz-d50 1 0.5 0.2)");
  });
  it("[test_computed_value] color(xyz-d50 100% 0.5 20%)", () => {
    assert.strictEqual(resolve("color(xyz-d50 100% 0.5 20%)"), "color(xyz-d50 1 0.5 0.2)");
  });
  it("[test_computed_value] color(xyz-d50 1.00 50% 0.2)", () => {
    assert.strictEqual(resolve("color(xyz-d50 1.00 50% 0.2)"), "color(xyz-d50 1 0.5 0.2)");
  });
  it.skip("[test_computed_value] color(xyz-d50 none none none)", () => {
    assert.strictEqual(resolve("color(xyz-d50 none none none)"), "color(xyz-d50 none none none)");
  });
  it.skip("[test_computed_value] color(xyz-d50 1.00 none 0.2)", () => {
    assert.strictEqual(resolve("color(xyz-d50 1.00 none 0.2)"), "color(xyz-d50 1 none 0.2)");
  });
  it.skip("[test_computed_value] color(xyz-d50 100% none 20%)", () => {
    assert.strictEqual(resolve("color(xyz-d50 100% none 20%)"), "color(xyz-d50 1 none 0.2)");
  });
  it.skip("[test_computed_value] color(xyz-d50 100% none 0.2)", () => {
    assert.strictEqual(resolve("color(xyz-d50 100% none 0.2)"), "color(xyz-d50 1 none 0.2)");
  });
  it("[test_computed_value] color(xyz-d50 1.00 0.50 0.200 / 0.6)", () => {
    assert.strictEqual(resolve("color(xyz-d50 1.00 0.50 0.200 / 0.6)"), "color(xyz-d50 1 0.5 0.2 / 0.6)");
  });
  it("[test_computed_value] color(xyz-d50 100% 50% 20% / 60%)", () => {
    assert.strictEqual(resolve("color(xyz-d50 100% 50% 20% / 60%)"), "color(xyz-d50 1 0.5 0.2 / 0.6)");
  });
  it("[test_computed_value] color(xyz-d50 100% 0.5 20% / 0.6)", () => {
    assert.strictEqual(resolve("color(xyz-d50 100% 0.5 20% / 0.6)"), "color(xyz-d50 1 0.5 0.2 / 0.6)");
  });
  it("[test_computed_value] color(xyz-d50 1.00 50% 0.2 / 60%)", () => {
    assert.strictEqual(resolve("color(xyz-d50 1.00 50% 0.2 / 60%)"), "color(xyz-d50 1 0.5 0.2 / 0.6)");
  });
  it.skip("[test_computed_value] color(xyz-d50 none none none / none)", () => {
    assert.strictEqual(resolve("color(xyz-d50 none none none / none)"), "color(xyz-d50 none none none / none)");
  });
  it.skip("[test_computed_value] color(xyz-d50 1.00 none 0.2 / none)", () => {
    assert.strictEqual(resolve("color(xyz-d50 1.00 none 0.2 / none)"), "color(xyz-d50 1 none 0.2 / none)");
  });
  it.skip("[test_computed_value] color(xyz-d50 100% none 20% / 30%)", () => {
    assert.strictEqual(resolve("color(xyz-d50 100% none 20% / 30%)"), "color(xyz-d50 1 none 0.2 / 0.3)");
  });
  it.skip("[test_computed_value] color(xyz-d50 100% none 0.2 / 23.7%)", () => {
    assert.strictEqual(resolve("color(xyz-d50 100% none 0.2 / 23.7%)"), "color(xyz-d50 1 none 0.2 / 0.237)");
  });
  it("[test_computed_value] color(xyz-d65 1.00 0.50 0.200)", () => {
    assert.strictEqual(resolve("color(xyz-d65 1.00 0.50 0.200)"), "color(xyz-d65 1 0.5 0.2)");
  });
  it("[test_computed_value] color(xyz-d65 100% 50% 20%)", () => {
    assert.strictEqual(resolve("color(xyz-d65 100% 50% 20%)"), "color(xyz-d65 1 0.5 0.2)");
  });
  it("[test_computed_value] color(xyz-d65 100% 0.5 20%)", () => {
    assert.strictEqual(resolve("color(xyz-d65 100% 0.5 20%)"), "color(xyz-d65 1 0.5 0.2)");
  });
  it("[test_computed_value] color(xyz-d65 1.00 50% 0.2)", () => {
    assert.strictEqual(resolve("color(xyz-d65 1.00 50% 0.2)"), "color(xyz-d65 1 0.5 0.2)");
  });
  it.skip("[test_computed_value] color(xyz-d65 none none none)", () => {
    assert.strictEqual(resolve("color(xyz-d65 none none none)"), "color(xyz-d65 none none none)");
  });
  it.skip("[test_computed_value] color(xyz-d65 1.00 none 0.2)", () => {
    assert.strictEqual(resolve("color(xyz-d65 1.00 none 0.2)"), "color(xyz-d65 1 none 0.2)");
  });
  it.skip("[test_computed_value] color(xyz-d65 100% none 20%)", () => {
    assert.strictEqual(resolve("color(xyz-d65 100% none 20%)"), "color(xyz-d65 1 none 0.2)");
  });
  it.skip("[test_computed_value] color(xyz-d65 100% none 0.2)", () => {
    assert.strictEqual(resolve("color(xyz-d65 100% none 0.2)"), "color(xyz-d65 1 none 0.2)");
  });
  it("[test_computed_value] color(xyz-d65 1.00 0.50 0.200 / 0.6)", () => {
    assert.strictEqual(resolve("color(xyz-d65 1.00 0.50 0.200 / 0.6)"), "color(xyz-d65 1 0.5 0.2 / 0.6)");
  });
  it("[test_computed_value] color(xyz-d65 100% 50% 20% / 60%)", () => {
    assert.strictEqual(resolve("color(xyz-d65 100% 50% 20% / 60%)"), "color(xyz-d65 1 0.5 0.2 / 0.6)");
  });
  it("[test_computed_value] color(xyz-d65 100% 0.5 20% / 0.6)", () => {
    assert.strictEqual(resolve("color(xyz-d65 100% 0.5 20% / 0.6)"), "color(xyz-d65 1 0.5 0.2 / 0.6)");
  });
  it("[test_computed_value] color(xyz-d65 1.00 50% 0.2 / 60%)", () => {
    assert.strictEqual(resolve("color(xyz-d65 1.00 50% 0.2 / 60%)"), "color(xyz-d65 1 0.5 0.2 / 0.6)");
  });
  it.skip("[test_computed_value] color(xyz-d65 none none none / none)", () => {
    assert.strictEqual(resolve("color(xyz-d65 none none none / none)"), "color(xyz-d65 none none none / none)");
  });
  it.skip("[test_computed_value] color(xyz-d65 1.00 none 0.2 / none)", () => {
    assert.strictEqual(resolve("color(xyz-d65 1.00 none 0.2 / none)"), "color(xyz-d65 1 none 0.2 / none)");
  });
  it.skip("[test_computed_value] color(xyz-d65 100% none 20% / 30%)", () => {
    assert.strictEqual(resolve("color(xyz-d65 100% none 20% / 30%)"), "color(xyz-d65 1 none 0.2 / 0.3)");
  });
  it.skip("[test_computed_value] color(xyz-d65 100% none 0.2 / 23.7%)", () => {
    assert.strictEqual(resolve("color(xyz-d65 100% none 0.2 / 23.7%)"), "color(xyz-d65 1 none 0.2 / 0.237)");
  });
  it("[test_computed_value] color(xyz 1.00 0.50 0.200)", () => {
    assert.strictEqual(resolve("color(xyz 1.00 0.50 0.200)"), "color(xyz-d65 1 0.5 0.2)");
  });
  it("[test_computed_value] color(xyz 100% 50% 20%)", () => {
    assert.strictEqual(resolve("color(xyz 100% 50% 20%)"), "color(xyz-d65 1 0.5 0.2)");
  });
  it("[test_computed_value] color(xyz 100% 0.5 20%)", () => {
    assert.strictEqual(resolve("color(xyz 100% 0.5 20%)"), "color(xyz-d65 1 0.5 0.2)");
  });
  it("[test_computed_value] color(xyz 1.00 50% 0.2)", () => {
    assert.strictEqual(resolve("color(xyz 1.00 50% 0.2)"), "color(xyz-d65 1 0.5 0.2)");
  });
  it.skip("[test_computed_value] color(xyz none none none)", () => {
    assert.strictEqual(resolve("color(xyz none none none)"), "color(xyz-d65 none none none)");
  });
  it.skip("[test_computed_value] color(xyz 1.00 none 0.2)", () => {
    assert.strictEqual(resolve("color(xyz 1.00 none 0.2)"), "color(xyz-d65 1 none 0.2)");
  });
  it.skip("[test_computed_value] color(xyz 100% none 20%)", () => {
    assert.strictEqual(resolve("color(xyz 100% none 20%)"), "color(xyz-d65 1 none 0.2)");
  });
  it.skip("[test_computed_value] color(xyz 100% none 0.2)", () => {
    assert.strictEqual(resolve("color(xyz 100% none 0.2)"), "color(xyz-d65 1 none 0.2)");
  });
  it("[test_computed_value] color(xyz 1.00 0.50 0.200 / 0.6)", () => {
    assert.strictEqual(resolve("color(xyz 1.00 0.50 0.200 / 0.6)"), "color(xyz-d65 1 0.5 0.2 / 0.6)");
  });
  it("[test_computed_value] color(xyz 100% 50% 20% / 60%)", () => {
    assert.strictEqual(resolve("color(xyz 100% 50% 20% / 60%)"), "color(xyz-d65 1 0.5 0.2 / 0.6)");
  });
  it("[test_computed_value] color(xyz 100% 0.5 20% / 0.6)", () => {
    assert.strictEqual(resolve("color(xyz 100% 0.5 20% / 0.6)"), "color(xyz-d65 1 0.5 0.2 / 0.6)");
  });
  it("[test_computed_value] color(xyz 1.00 50% 0.2 / 60%)", () => {
    assert.strictEqual(resolve("color(xyz 1.00 50% 0.2 / 60%)"), "color(xyz-d65 1 0.5 0.2 / 0.6)");
  });
  it.skip("[test_computed_value] color(xyz none none none / none)", () => {
    assert.strictEqual(resolve("color(xyz none none none / none)"), "color(xyz-d65 none none none / none)");
  });
  it.skip("[test_computed_value] color(xyz 1.00 none 0.2 / none)", () => {
    assert.strictEqual(resolve("color(xyz 1.00 none 0.2 / none)"), "color(xyz-d65 1 none 0.2 / none)");
  });
  it.skip("[test_computed_value] color(xyz 100% none 20% / 30%)", () => {
    assert.strictEqual(resolve("color(xyz 100% none 20% / 30%)"), "color(xyz-d65 1 none 0.2 / 0.3)");
  });
  it.skip("[test_computed_value] color(xyz 100% none 0.2 / 23.7%)", () => {
    assert.strictEqual(resolve("color(xyz 100% none 0.2 / 23.7%)"), "color(xyz-d65 1 none 0.2 / 0.237)");
  });
  it("[test_computed_value] color(srgb 1 1 1)", () => {
    assert.strictEqual(resolve("color(srgb 1 1 1)"), "color(srgb 1 1 1)");
  });
  it("[test_computed_value] color(    srgb         1      1 1       )", () => {
    assert.strictEqual(resolve("color(    srgb         1      1 1       )"), "color(srgb 1 1 1)");
  });
  it("[test_computed_value] color(srgb 0.25 0.5 0.75)", () => {
    assert.strictEqual(resolve("color(srgb 0.25 0.5 0.75)"), "color(srgb 0.25 0.5 0.75)");
  });
  it("[test_computed_value] color(SrGb 0.25 0.5 0.75)", () => {
    assert.strictEqual(resolve("color(SrGb 0.25 0.5 0.75)"), "color(srgb 0.25 0.5 0.75)");
  });
  it("[test_computed_value] color(srgb 1.00000 0.500000 0.20)", () => {
    assert.strictEqual(resolve("color(srgb 1.00000 0.500000 0.20)"), "color(srgb 1 0.5 0.2)");
  });
  it("[test_computed_value] color(srgb 1 1 1 / 0.5)", () => {
    assert.strictEqual(resolve("color(srgb 1 1 1 / 0.5)"), "color(srgb 1 1 1 / 0.5)");
  });
  it("[test_computed_value] color(srgb 1 1 1 / 0)", () => {
    assert.strictEqual(resolve("color(srgb 1 1 1 / 0)"), "color(srgb 1 1 1 / 0)");
  });
  it("[test_computed_value] color(srgb 1 1 1 / 50%)", () => {
    assert.strictEqual(resolve("color(srgb 1 1 1 / 50%)"), "color(srgb 1 1 1 / 0.5)");
  });
  it("[test_computed_value] color(srgb 1 1 1 / 0%)", () => {
    assert.strictEqual(resolve("color(srgb 1 1 1 / 0%)"), "color(srgb 1 1 1 / 0)");
  });
  it("[test_computed_value] color(display-p3 0.6 0.7 0.8)", () => {
    assert.strictEqual(resolve("color(display-p3 0.6 0.7 0.8)"), "color(display-p3 0.6 0.7 0.8)");
  });
  it("[test_computed_value] color(dIspLaY-P3 0.6 0.7 0.8)", () => {
    assert.strictEqual(resolve("color(dIspLaY-P3 0.6 0.7 0.8)"), "color(display-p3 0.6 0.7 0.8)");
  });
  it("[test_computed_value] color(srgb -0.25 0.5 0.75)", () => {
    assert.strictEqual(resolve("color(srgb -0.25 0.5 0.75)"), "color(srgb -0.25 0.5 0.75)");
  });
  it("[test_computed_value] color(srgb 0.25 1.5 0.75)", () => {
    assert.strictEqual(resolve("color(srgb 0.25 1.5 0.75)"), "color(srgb 0.25 1.5 0.75)");
  });
  it("[test_computed_value] color(display-p3 0.5 -199 0.75)", () => {
    assert.strictEqual(resolve("color(display-p3 0.5 -199 0.75)"), "color(display-p3 0.5 -199 0.75)");
  });
  it("[test_computed_value] color(display-p3 184 1.00001 1103)", () => {
    assert.strictEqual(resolve("color(display-p3 184 1.00001 1103)"), "color(display-p3 184 1.00001 1103)");
  });
  it("[test_computed_value] color(srgb 0.1 0.2 0.3 / 1.9)", () => {
    assert.strictEqual(resolve("color(srgb 0.1 0.2 0.3 / 1.9)"), "color(srgb 0.1 0.2 0.3)");
  });
  it("[test_computed_value] color(srgb 1 1 1 / -0.2)", () => {
    assert.strictEqual(resolve("color(srgb 1 1 1 / -0.2)"), "color(srgb 1 1 1 / 0)");
  });
  it.skip("[test_computed_value] color(srgb calc(0.5 + (sign(2cqw - 10px) * 0.1)) 0 0 / 0.51)", () => {
    assert.strictEqual(resolve("color(srgb calc(0.5 + (sign(2cqw - 10px) * 0.1)) 0 0 / 0.51)"), "color(srgb 0.6 0 0 / 0.51)");
  });
  it.skip("[test_computed_value] color(srgb calc(0.5 + (sign(2cqw - 10px) * 0.1)) 0 0 / 0.52)", () => {
    assert.strictEqual(resolve("color(srgb calc(0.5 + (sign(2cqw - 10px) * 0.1)) 0 0 / 0.52)"), "color(srgb 0.4 0 0 / 0.52)");
  });
});
