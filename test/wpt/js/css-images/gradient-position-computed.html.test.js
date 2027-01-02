/**
 * Auto-generated from WPT css/css-images/parsing/
 */
import { assert, describe, it } from 'vitest';
import { resolveGradient } from '../../../../src/index.js';

describe('WPT (css-images): gradient-position-computed.html', () => {
  it("[test_computed_value] radial-gradient(at 10%, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(at 10%, red, blue)"), "radial-gradient(at 10% 50%, rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it("[test_computed_value] radial-gradient(at 20% 30px, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(at 20% 30px, red, blue)"), "radial-gradient(at 20% 30px, rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it("[test_computed_value] radial-gradient(at 30px center, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(at 30px center, red, blue)"), "radial-gradient(at 30px 50%, rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it("[test_computed_value] radial-gradient(at 40px top, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(at 40px top, red, blue)"), "radial-gradient(at 40px 0%, rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it("[test_computed_value] radial-gradient(at bottom 10% right 20%, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(at bottom 10% right 20%, red, blue)"), "radial-gradient(at 80% 90%, rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it("[test_computed_value] radial-gradient(at bottom right, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(at bottom right, red, blue)"), "radial-gradient(at 100% 100%, rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it("[test_computed_value] radial-gradient(at center, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(at center, red, blue)"), "radial-gradient(rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it("[test_computed_value] radial-gradient(at center 50px, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(at center 50px, red, blue)"), "radial-gradient(at 50% 50px, rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it("[test_computed_value] radial-gradient(at center bottom, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(at center bottom, red, blue)"), "radial-gradient(at 50% 100%, rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it("[test_computed_value] radial-gradient(at center center, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(at center center, red, blue)"), "radial-gradient(rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it("[test_computed_value] radial-gradient(at center left, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(at center left, red, blue)"), "radial-gradient(at 0% 50%, rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it("[test_computed_value] radial-gradient(at left, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(at left, red, blue)"), "radial-gradient(at 0% 50%, rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it("[test_computed_value] radial-gradient(at left bottom, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(at left bottom, red, blue)"), "radial-gradient(at 0% 100%, rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it("[test_computed_value] radial-gradient(at left center, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(at left center, red, blue)"), "radial-gradient(at 0% 50%, rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it("[test_computed_value] radial-gradient(at right 40%, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(at right 40%, red, blue)"), "radial-gradient(at 100% 40%, rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it("[test_computed_value] radial-gradient(at right 30% top 60px, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(at right 30% top 60px, red, blue)"), "radial-gradient(at 70% 60px, rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it("[test_computed_value] radial-gradient(at top, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(at top, red, blue)"), "radial-gradient(at 50% 0%, rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it("[test_computed_value] radial-gradient(at top center, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(at top center, red, blue)"), "radial-gradient(at 50% 0%, rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it("[test_computed_value] radial-gradient(circle closest-side at top, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(circle closest-side at top, red, blue)"), "radial-gradient(circle closest-side at 50% 0%, rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it("[test_computed_value] radial-gradient(circle closest-side at top left, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(circle closest-side at top left, red, blue)"), "radial-gradient(circle closest-side at 0% 0%, rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it("[test_computed_value] radial-gradient(10px 10px at center, red, blue)", () => {
    assert.strictEqual(resolveGradient("radial-gradient(10px 10px at center, red, blue)"), "radial-gradient(10px 10px, rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it("[test_computed_value] conic-gradient(at top, red, blue)", () => {
    assert.strictEqual(resolveGradient("conic-gradient(at top, red, blue)"), "conic-gradient(at 50% 0%, rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it("[test_computed_value] conic-gradient(at bottom, red, blue)", () => {
    assert.strictEqual(resolveGradient("conic-gradient(at bottom, red, blue)"), "conic-gradient(at 50% 100%, rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it("[test_computed_value] conic-gradient(at left, red, blue)", () => {
    assert.strictEqual(resolveGradient("conic-gradient(at left, red, blue)"), "conic-gradient(at 0% 50%, rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it("[test_computed_value] conic-gradient(at right, red, blue)", () => {
    assert.strictEqual(resolveGradient("conic-gradient(at right, red, blue)"), "conic-gradient(at 100% 50%, rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it("[test_computed_value] conic-gradient(at center, red, blue)", () => {
    assert.strictEqual(resolveGradient("conic-gradient(at center, red, blue)"), "conic-gradient(rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it("[test_computed_value] conic-gradient(at top left, red, blue)", () => {
    assert.strictEqual(resolveGradient("conic-gradient(at top left, red, blue)"), "conic-gradient(at 0% 0%, rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it("[test_computed_value] conic-gradient(at left top, red, blue)", () => {
    assert.strictEqual(resolveGradient("conic-gradient(at left top, red, blue)"), "conic-gradient(at 0% 0%, rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it("[test_computed_value] conic-gradient(at bottom right, red, blue)", () => {
    assert.strictEqual(resolveGradient("conic-gradient(at bottom right, red, blue)"), "conic-gradient(at 100% 100%, rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it("[test_computed_value] conic-gradient(at right bottom, red, blue)", () => {
    assert.strictEqual(resolveGradient("conic-gradient(at right bottom, red, blue)"), "conic-gradient(at 100% 100%, rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it("[test_computed_value] conic-gradient(at left center, red, blue)", () => {
    assert.strictEqual(resolveGradient("conic-gradient(at left center, red, blue)"), "conic-gradient(at 0% 50%, rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it("[test_computed_value] conic-gradient(at center right, red, blue)", () => {
    assert.strictEqual(resolveGradient("conic-gradient(at center right, red, blue)"), "conic-gradient(at 100% 50%, rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it("[test_computed_value] conic-gradient(at 10% 20%, red, blue)", () => {
    assert.strictEqual(resolveGradient("conic-gradient(at 10% 20%, red, blue)"), "conic-gradient(at 10% 20%, rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it("[test_computed_value] conic-gradient(at 0% 100%, red, blue)", () => {
    assert.strictEqual(resolveGradient("conic-gradient(at 0% 100%, red, blue)"), "conic-gradient(at 0% 100%, rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it("[test_computed_value] conic-gradient(at 50% 50%, red, blue)", () => {
    assert.strictEqual(resolveGradient("conic-gradient(at 50% 50%, red, blue)"), "conic-gradient(rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it("[test_computed_value] conic-gradient(at 20px 40px, red, blue)", () => {
    assert.strictEqual(resolveGradient("conic-gradient(at 20px 40px, red, blue)"), "conic-gradient(at 20px 40px, rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it.skip("[test_computed_value] conic-gradient(at right 10px top 20px, red, blue)", () => {
    assert.strictEqual(resolveGradient("conic-gradient(at right 10px top 20px, red, blue)"), "conic-gradient(at calc(100% - 10px) 20px, rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it.skip("[test_computed_value] conic-gradient(at left 5% bottom 10px, red, blue)", () => {
    assert.strictEqual(resolveGradient("conic-gradient(at left 5% bottom 10px, red, blue)"), "conic-gradient(at 5% calc(100% - 10px), rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it.skip("[test_computed_value] conic-gradient(at top 5px right 10px, red, blue)", () => {
    assert.strictEqual(resolveGradient("conic-gradient(at top 5px right 10px, red, blue)"), "conic-gradient(at calc(100% - 10px) 5px, rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it.skip("[test_computed_value] conic-gradient(at bottom 20px left 30px, red, blue)", () => {
    assert.strictEqual(resolveGradient("conic-gradient(at bottom 20px left 30px, red, blue)"), "conic-gradient(at 30px calc(100% - 20px), rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it("[test_computed_value] conic-gradient(at 30%, red, blue)", () => {
    assert.strictEqual(resolveGradient("conic-gradient(at 30%, red, blue)"), "conic-gradient(at 30% 50%, rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it("[test_computed_value] conic-gradient(at 70px, red, blue)", () => {
    assert.strictEqual(resolveGradient("conic-gradient(at 70px, red, blue)"), "conic-gradient(at 70px 50%, rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it("[test_computed_value] conic-gradient(at -10% -20%, red, blue)", () => {
    assert.strictEqual(resolveGradient("conic-gradient(at -10% -20%, red, blue)"), "conic-gradient(at -10% -20%, rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it("[test_computed_value] conic-gradient(at 150% 200%, red, blue)", () => {
    assert.strictEqual(resolveGradient("conic-gradient(at 150% 200%, red, blue)"), "conic-gradient(at 150% 200%, rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it("[test_computed_value] conic-gradient(at -10px 50px, red, blue)", () => {
    assert.strictEqual(resolveGradient("conic-gradient(at -10px 50px, red, blue)"), "conic-gradient(at -10px 50px, rgb(255, 0, 0), rgb(0, 0, 255))");
  });
  it("[test_computed_value] conic-gradient(at 1000% 1000%, red, blue)", () => {
    assert.strictEqual(resolveGradient("conic-gradient(at 1000% 1000%, red, blue)"), "conic-gradient(at 1000% 1000%, rgb(255, 0, 0), rgb(0, 0, 255))");
  });
});
