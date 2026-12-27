/**
 * Auto-generated from WPT css-color/parsing
 */
import { assert, describe, it } from 'vitest';
import { resolve } from '../../../src/index.js';

describe('WPT: color-computed-hwb.html', () => {
  it("[test_computed_value] hwb(120 30% 50%)", () => {
    assert.strictEqual(resolve("hwb(120 30% 50%)"), "rgb(77, 128, 77)");
  });
  it("[test_computed_value] hwb(120 60% 60%)", () => {
    assert.strictEqual(resolve("hwb(120 60% 60%)"), "rgb(128, 128, 128)");
  });
  it("[test_computed_value] hwb(0 60% 60%)", () => {
    assert.strictEqual(resolve("hwb(0 60% 60%)"), "rgb(128, 128, 128)");
  });
  it("[test_computed_value] hwb(0 100% 0%)", () => {
    assert.strictEqual(resolve("hwb(0 100% 0%)"), "rgb(255, 255, 255)");
  });
  it("[test_computed_value] hwb(0 0% 100%)", () => {
    assert.strictEqual(resolve("hwb(0 0% 100%)"), "rgb(0, 0, 0)");
  });
  it("[test_computed_value] hwb(120 30% 50% / 0.5)", () => {
    assert.strictEqual(resolve("hwb(120 30% 50% / 0.5)"), "rgba(77, 128, 77, 0.5)");
  });
  it("[test_computed_value] hwb(120 30% 50% / 50%)", () => {
    assert.strictEqual(resolve("hwb(120 30% 50% / 50%)"), "rgba(77, 128, 77, 0.5)");
  });
  it.skip("[test_computed_value] hwb(none none none)", () => {
    assert.strictEqual(resolve("hwb(none none none)"), "hwb(none none none)");
  });
  it("[test_computed_value] hwb(0 0% 0%)", () => {
    assert.strictEqual(resolve("hwb(0 0% 0%)"), "rgb(255, 0, 0)");
  });
  it.skip("[test_computed_value] hwb(none none none / none)", () => {
    assert.strictEqual(resolve("hwb(none none none / none)"), "hwb(none none none / none)");
  });
  it("[test_computed_value] hwb(0 0% 0% / 0)", () => {
    assert.strictEqual(resolve("hwb(0 0% 0% / 0)"), "rgba(255, 0, 0, 0)");
  });
  it.skip("[test_computed_value] hwb(120 none none)", () => {
    assert.strictEqual(resolve("hwb(120 none none)"), "hwb(120 none none)");
  });
  it("[test_computed_value] hwb(120 0% 0%)", () => {
    assert.strictEqual(resolve("hwb(120 0% 0%)"), "rgb(0, 255, 0)");
  });
  it.skip("[test_computed_value] hwb(120 80% none)", () => {
    assert.strictEqual(resolve("hwb(120 80% none)"), "hwb(120 80% none)");
  });
  it("[test_computed_value] hwb(120 80% 0%)", () => {
    assert.strictEqual(resolve("hwb(120 80% 0%)"), "rgb(204, 255, 204)");
  });
  it.skip("[test_computed_value] hwb(120 none 50%)", () => {
    assert.strictEqual(resolve("hwb(120 none 50%)"), "hwb(120 none 50%)");
  });
  it("[test_computed_value] hwb(120 0% 50%)", () => {
    assert.strictEqual(resolve("hwb(120 0% 50%)"), "rgb(0, 128, 0)");
  });
  it("[test_computed_value] hwb(150 20% 10%)", () => {
    assert.strictEqual(resolve("hwb(150 20% 10%)"), "rgb(51, 230, 140)");
  });
  it("[test_computed_value] hwb(45 40% 80%)", () => {
    assert.strictEqual(resolve("hwb(45 40% 80%)"), "rgb(85, 85, 85)");
  });
  it.skip("[test_computed_value] hwb(120 30% 50% / none)", () => {
    assert.strictEqual(resolve("hwb(120 30% 50% / none)"), "hwb(120 30% 50% / none)");
  });
  it("[test_computed_value] hwb(120 30% 50% / 0)", () => {
    assert.strictEqual(resolve("hwb(120 30% 50% / 0)"), "rgba(77, 128, 77, 0)");
  });
  it("[test_computed_value] hwb(120 30% 50% / 0%)", () => {
    assert.strictEqual(resolve("hwb(120 30% 50% / 0%)"), "rgba(77, 128, 77, 0)");
  });
  it.skip("[test_computed_value] hwb(none 100% 50% / none)", () => {
    assert.strictEqual(resolve("hwb(none 100% 50% / none)"), "hwb(none 100% 50% / none)");
  });
  it("[test_computed_value] hwb(0 100% 50% / 0)", () => {
    assert.strictEqual(resolve("hwb(0 100% 50% / 0)"), "rgba(170, 170, 170, 0)");
  });
  it("[test_computed_value] hwb(0 100% 100%)", () => {
    assert.strictEqual(resolve("hwb(0 100% 100%)"), "rgb(128, 128, 128)");
  });
  it("[test_computed_value] hwb(0 70% 60%)", () => {
    assert.strictEqual(resolve("hwb(0 70% 60%)"), "rgb(137, 137, 137)");
  });
  it("[test_computed_value] hwb(0 260% 260%)", () => {
    assert.strictEqual(resolve("hwb(0 260% 260%)"), "rgb(128, 128, 128)");
  });
  it("[test_computed_value] hwb(0 200% 100%)", () => {
    assert.strictEqual(resolve("hwb(0 200% 100%)"), "rgb(170, 170, 170)");
  });
  it("[test_computed_value] hwb(0 100% 200%)", () => {
    assert.strictEqual(resolve("hwb(0 100% 200%)"), "rgb(85, 85, 85)");
  });
  it("[test_computed_value] hwb(0 150% 50%)", () => {
    assert.strictEqual(resolve("hwb(0 150% 50%)"), "rgb(191, 191, 191)");
  });
  it("[test_computed_value] hwb(0 50% 150%)", () => {
    assert.strictEqual(resolve("hwb(0 50% 150%)"), "rgb(64, 64, 64)");
  });
  it("[test_computed_value] hwb(0 180% 120%)", () => {
    assert.strictEqual(resolve("hwb(0 180% 120%)"), "rgb(153, 153, 153)");
  });
  it("[test_computed_value] hwb(0 50% 50%)", () => {
    assert.strictEqual(resolve("hwb(0 50% 50%)"), "rgb(128, 128, 128)");
  });
  it("[test_computed_value] hwb(30 50% 50%)", () => {
    assert.strictEqual(resolve("hwb(30 50% 50%)"), "rgb(128, 128, 128)");
  });
  it("[test_computed_value] hwb(60 50% 50%)", () => {
    assert.strictEqual(resolve("hwb(60 50% 50%)"), "rgb(128, 128, 128)");
  });
  it("[test_computed_value] hwb(90 50% 50%)", () => {
    assert.strictEqual(resolve("hwb(90 50% 50%)"), "rgb(128, 128, 128)");
  });
  it("[test_computed_value] hwb(120 50% 50%)", () => {
    assert.strictEqual(resolve("hwb(120 50% 50%)"), "rgb(128, 128, 128)");
  });
  it("[test_computed_value] hwb(180 50% 50%)", () => {
    assert.strictEqual(resolve("hwb(180 50% 50%)"), "rgb(128, 128, 128)");
  });
  it("[test_computed_value] hwb(210 50% 50%)", () => {
    assert.strictEqual(resolve("hwb(210 50% 50%)"), "rgb(128, 128, 128)");
  });
  it("[test_computed_value] hwb(240 50% 50%)", () => {
    assert.strictEqual(resolve("hwb(240 50% 50%)"), "rgb(128, 128, 128)");
  });
  it("[test_computed_value] hwb(270 50% 50%)", () => {
    assert.strictEqual(resolve("hwb(270 50% 50%)"), "rgb(128, 128, 128)");
  });
  it("[test_computed_value] hwb(300 50% 50%)", () => {
    assert.strictEqual(resolve("hwb(300 50% 50%)"), "rgb(128, 128, 128)");
  });
  it("[test_computed_value] hwb(330 50% 50%)", () => {
    assert.strictEqual(resolve("hwb(330 50% 50%)"), "rgb(128, 128, 128)");
  });
  it("[test_computed_value] hwb(360 50% 50%)", () => {
    assert.strictEqual(resolve("hwb(360 50% 50%)"), "rgb(128, 128, 128)");
  });
  it("[test_computed_value] hwb(90deg 50% 50%)", () => {
    assert.strictEqual(resolve("hwb(90deg 50% 50%)"), "rgb(128, 128, 128)");
  });
  it("[test_computed_value] hwb(90 0% 50%)", () => {
    assert.strictEqual(resolve("hwb(90 0% 50%)"), "rgb(64, 128, 0)");
  });
  it("[test_computed_value] hwb(90 12.5% 50%)", () => {
    assert.strictEqual(resolve("hwb(90 12.5% 50%)"), "rgb(80, 128, 32)");
  });
  it("[test_computed_value] hwb(90 25% 50%)", () => {
    assert.strictEqual(resolve("hwb(90 25% 50%)"), "rgb(96, 128, 64)");
  });
  it("[test_computed_value] hwb(90 37.5% 50%)", () => {
    assert.strictEqual(resolve("hwb(90 37.5% 50%)"), "rgb(112, 128, 96)");
  });
  it("[test_computed_value] hwb(90 62.5% 50%)", () => {
    assert.strictEqual(resolve("hwb(90 62.5% 50%)"), "rgb(142, 142, 142)");
  });
  it("[test_computed_value] hwb(90 75% 50%)", () => {
    assert.strictEqual(resolve("hwb(90 75% 50%)"), "rgb(153, 153, 153)");
  });
  it("[test_computed_value] hwb(90 87.5% 50%)", () => {
    assert.strictEqual(resolve("hwb(90 87.5% 50%)"), "rgb(162, 162, 162)");
  });
  it("[test_computed_value] hwb(90 100% 50%)", () => {
    assert.strictEqual(resolve("hwb(90 100% 50%)"), "rgb(170, 170, 170)");
  });
  it("[test_computed_value] hwb(90 50% 0%)", () => {
    assert.strictEqual(resolve("hwb(90 50% 0%)"), "rgb(191, 255, 128)");
  });
  it("[test_computed_value] hwb(90 50% 12.5%)", () => {
    assert.strictEqual(resolve("hwb(90 50% 12.5%)"), "rgb(175, 223, 128)");
  });
  it("[test_computed_value] hwb(90 50% 25%)", () => {
    assert.strictEqual(resolve("hwb(90 50% 25%)"), "rgb(159, 191, 128)");
  });
  it("[test_computed_value] hwb(90 50% 37.5%)", () => {
    assert.strictEqual(resolve("hwb(90 50% 37.5%)"), "rgb(143, 159, 128)");
  });
  it("[test_computed_value] hwb(90 50% 62.5%)", () => {
    assert.strictEqual(resolve("hwb(90 50% 62.5%)"), "rgb(113, 113, 113)");
  });
  it("[test_computed_value] hwb(90 50% 75%)", () => {
    assert.strictEqual(resolve("hwb(90 50% 75%)"), "rgb(102, 102, 102)");
  });
  it("[test_computed_value] hwb(90 50% 87.5%)", () => {
    assert.strictEqual(resolve("hwb(90 50% 87.5%)"), "rgb(93, 93, 93)");
  });
  it("[test_computed_value] hwb(90 50% 100%)", () => {
    assert.strictEqual(resolve("hwb(90 50% 100%)"), "rgb(85, 85, 85)");
  });
  it("[test_computed_value] hwb(90 50% 50% / 0)", () => {
    assert.strictEqual(resolve("hwb(90 50% 50% / 0)"), "rgba(128, 128, 128, 0)");
  });
  it("[test_computed_value] hwb(90 50% 50% / 0.2)", () => {
    assert.strictEqual(resolve("hwb(90 50% 50% / 0.2)"), "rgba(128, 128, 128, 0.2)");
  });
  it("[test_computed_value] hwb(90 50% 50% / 1)", () => {
    assert.strictEqual(resolve("hwb(90 50% 50% / 1)"), "rgb(128, 128, 128)");
  });
  it.skip("[test_computed_value] hwb(calc(110deg + (sign(1em - 10px) * 10deg)) 30% 50% / 50%)", () => {
    assert.strictEqual(resolve("hwb(calc(110deg + (sign(1em - 10px) * 10deg)) 30% 50% / 50%)"), "rgba(77, 128, 77, 0.5)");
  });
  it.skip("[test_computed_value] hwb(calc(110 + (sign(1em - 10px) * 10)) 30 50 / 0.5)", () => {
    assert.strictEqual(resolve("hwb(calc(110 + (sign(1em - 10px) * 10)) 30 50 / 0.5)"), "rgba(77, 128, 77, 0.5)");
  });
  it.skip("[test_computed_value] hwb(120deg 30% 50% / calc(50% + (sign(1em - 10px) * 10%)))", () => {
    assert.strictEqual(resolve("hwb(120deg 30% 50% / calc(50% + (sign(1em - 10px) * 10%)))"), "rgba(77, 128, 77, 0.6)");
  });
  it.skip("[test_computed_value] hwb(120 30 50 / calc(0.75 + (sign(1em - 10px) * 0.1)))", () => {
    assert.strictEqual(resolve("hwb(120 30 50 / calc(0.75 + (sign(1em - 10px) * 0.1)))"), "rgba(77, 128, 77, 0.85)");
  });
  it.skip("[test_computed_value] hwb(calc(110deg + (sign(2cqw - 10px) * 10deg)) 30 50 / 51%)", () => {
    assert.strictEqual(resolve("hwb(calc(110deg + (sign(2cqw - 10px) * 10deg)) 30 50 / 51%)"), "rgba(77, 128, 77, 0.51)");
  });
  it.skip("[test_computed_value] hwb(calc(110deg + (sign(2cqw - 10px) * 10deg)) 30 50 / 52%)", () => {
    assert.strictEqual(resolve("hwb(calc(110deg + (sign(2cqw - 10px) * 10deg)) 30 50 / 52%)"), "rgba(94, 128, 77, 0.52)");
  });
});
