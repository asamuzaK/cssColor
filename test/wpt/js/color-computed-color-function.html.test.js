/**
 * Auto-generated WPT css-color tests
 */

import { assert, describe, it } from 'vitest';
import { resolve } from '../../../src/index.js';

describe('WPT: color-computed-color-function.html', () => {
  it('color(srgb 1.00 0.50 0.200)', () => {
    assert.strictEqual(
      resolve('color(srgb 1.00 0.50 0.200)'),
      'color(srgb 1 0.5 0.2)'
    );
  });

  it('color(srgb 100% 50% 20%)', () => {
    assert.strictEqual(
      resolve('color(srgb 100% 50% 20%)'),
      'color(srgb 1 0.5 0.2)'
    );
  });

  it('color(srgb 100% 0.5 20%)', () => {
    assert.strictEqual(
      resolve('color(srgb 100% 0.5 20%)'),
      'color(srgb 1 0.5 0.2)'
    );
  });

  it('color(srgb 1.00 50% 0.2)', () => {
    assert.strictEqual(
      resolve('color(srgb 1.00 50% 0.2)'),
      'color(srgb 1 0.5 0.2)'
    );
  });

  it('color(srgb none none none)', () => {
    assert.strictEqual(
      resolve('color(srgb none none none)'),
      'color(srgb none none none)'
    );
  });

  it('color(srgb 1.00 none 0.2)', () => {
    assert.strictEqual(
      resolve('color(srgb 1.00 none 0.2)'),
      'color(srgb 1 none 0.2)'
    );
  });

  it('color(srgb 100% none 20%)', () => {
    assert.strictEqual(
      resolve('color(srgb 100% none 20%)'),
      'color(srgb 1 none 0.2)'
    );
  });

  it('color(srgb 100% none 0.2)', () => {
    assert.strictEqual(
      resolve('color(srgb 100% none 0.2)'),
      'color(srgb 1 none 0.2)'
    );
  });

  it('color(srgb 1.00 0.50 0.200 / 0.6)', () => {
    assert.strictEqual(
      resolve('color(srgb 1.00 0.50 0.200 / 0.6)'),
      'color(srgb 1 0.5 0.2 / 0.6)'
    );
  });

  it('color(srgb 100% 50% 20% / 60%)', () => {
    assert.strictEqual(
      resolve('color(srgb 100% 50% 20% / 60%)'),
      'color(srgb 1 0.5 0.2 / 0.6)'
    );
  });

  it('color(srgb 100% 0.5 20% / 0.6)', () => {
    assert.strictEqual(
      resolve('color(srgb 100% 0.5 20% / 0.6)'),
      'color(srgb 1 0.5 0.2 / 0.6)'
    );
  });

  it('color(srgb 1.00 50% 0.2 / 60%)', () => {
    assert.strictEqual(
      resolve('color(srgb 1.00 50% 0.2 / 60%)'),
      'color(srgb 1 0.5 0.2 / 0.6)'
    );
  });

  it('color(srgb none none none / none)', () => {
    assert.strictEqual(
      resolve('color(srgb none none none / none)'),
      'color(srgb none none none / none)'
    );
  });

  it('color(srgb 1.00 none 0.2 / none)', () => {
    assert.strictEqual(
      resolve('color(srgb 1.00 none 0.2 / none)'),
      'color(srgb 1 none 0.2 / none)'
    );
  });

  it('color(srgb 100% none 20% / 30%)', () => {
    assert.strictEqual(
      resolve('color(srgb 100% none 20% / 30%)'),
      'color(srgb 1 none 0.2 / 0.3)'
    );
  });

  it('color(srgb 100% none 0.2 / 23.7%)', () => {
    assert.strictEqual(
      resolve('color(srgb 100% none 0.2 / 23.7%)'),
      'color(srgb 1 none 0.2 / 0.237)'
    );
  });

  it('color(srgb-linear 1.00 0.50 0.200)', () => {
    assert.strictEqual(
      resolve('color(srgb-linear 1.00 0.50 0.200)'),
      'color(srgb-linear 1 0.5 0.2)'
    );
  });

  it('color(srgb-linear 100% 50% 20%)', () => {
    assert.strictEqual(
      resolve('color(srgb-linear 100% 50% 20%)'),
      'color(srgb-linear 1 0.5 0.2)'
    );
  });

  it('color(srgb-linear 100% 0.5 20%)', () => {
    assert.strictEqual(
      resolve('color(srgb-linear 100% 0.5 20%)'),
      'color(srgb-linear 1 0.5 0.2)'
    );
  });

  it('color(srgb-linear 1.00 50% 0.2)', () => {
    assert.strictEqual(
      resolve('color(srgb-linear 1.00 50% 0.2)'),
      'color(srgb-linear 1 0.5 0.2)'
    );
  });

  it('color(srgb-linear none none none)', () => {
    assert.strictEqual(
      resolve('color(srgb-linear none none none)'),
      'color(srgb-linear none none none)'
    );
  });

  it('color(srgb-linear 1.00 none 0.2)', () => {
    assert.strictEqual(
      resolve('color(srgb-linear 1.00 none 0.2)'),
      'color(srgb-linear 1 none 0.2)'
    );
  });

  it('color(srgb-linear 100% none 20%)', () => {
    assert.strictEqual(
      resolve('color(srgb-linear 100% none 20%)'),
      'color(srgb-linear 1 none 0.2)'
    );
  });

  it('color(srgb-linear 100% none 0.2)', () => {
    assert.strictEqual(
      resolve('color(srgb-linear 100% none 0.2)'),
      'color(srgb-linear 1 none 0.2)'
    );
  });

  it('color(srgb-linear 1.00 0.50 0.200 / 0.6)', () => {
    assert.strictEqual(
      resolve('color(srgb-linear 1.00 0.50 0.200 / 0.6)'),
      'color(srgb-linear 1 0.5 0.2 / 0.6)'
    );
  });

  it('color(srgb-linear 100% 50% 20% / 60%)', () => {
    assert.strictEqual(
      resolve('color(srgb-linear 100% 50% 20% / 60%)'),
      'color(srgb-linear 1 0.5 0.2 / 0.6)'
    );
  });

  it('color(srgb-linear 100% 0.5 20% / 0.6)', () => {
    assert.strictEqual(
      resolve('color(srgb-linear 100% 0.5 20% / 0.6)'),
      'color(srgb-linear 1 0.5 0.2 / 0.6)'
    );
  });

  it('color(srgb-linear 1.00 50% 0.2 / 60%)', () => {
    assert.strictEqual(
      resolve('color(srgb-linear 1.00 50% 0.2 / 60%)'),
      'color(srgb-linear 1 0.5 0.2 / 0.6)'
    );
  });

  it('color(srgb-linear none none none / none)', () => {
    assert.strictEqual(
      resolve('color(srgb-linear none none none / none)'),
      'color(srgb-linear none none none / none)'
    );
  });

  it('color(srgb-linear 1.00 none 0.2 / none)', () => {
    assert.strictEqual(
      resolve('color(srgb-linear 1.00 none 0.2 / none)'),
      'color(srgb-linear 1 none 0.2 / none)'
    );
  });

  it('color(srgb-linear 100% none 20% / 30%)', () => {
    assert.strictEqual(
      resolve('color(srgb-linear 100% none 20% / 30%)'),
      'color(srgb-linear 1 none 0.2 / 0.3)'
    );
  });

  it('color(srgb-linear 100% none 0.2 / 23.7%)', () => {
    assert.strictEqual(
      resolve('color(srgb-linear 100% none 0.2 / 23.7%)'),
      'color(srgb-linear 1 none 0.2 / 0.237)'
    );
  });

  it('color(display-p3 1.00 0.50 0.200)', () => {
    assert.strictEqual(
      resolve('color(display-p3 1.00 0.50 0.200)'),
      'color(display-p3 1 0.5 0.2)'
    );
  });

  it('color(display-p3 100% 50% 20%)', () => {
    assert.strictEqual(
      resolve('color(display-p3 100% 50% 20%)'),
      'color(display-p3 1 0.5 0.2)'
    );
  });

  it('color(display-p3 100% 0.5 20%)', () => {
    assert.strictEqual(
      resolve('color(display-p3 100% 0.5 20%)'),
      'color(display-p3 1 0.5 0.2)'
    );
  });

  it('color(display-p3 1.00 50% 0.2)', () => {
    assert.strictEqual(
      resolve('color(display-p3 1.00 50% 0.2)'),
      'color(display-p3 1 0.5 0.2)'
    );
  });

  it('color(display-p3 none none none)', () => {
    assert.strictEqual(
      resolve('color(display-p3 none none none)'),
      'color(display-p3 none none none)'
    );
  });

  it('color(display-p3 1.00 none 0.2)', () => {
    assert.strictEqual(
      resolve('color(display-p3 1.00 none 0.2)'),
      'color(display-p3 1 none 0.2)'
    );
  });

  it('color(display-p3 100% none 20%)', () => {
    assert.strictEqual(
      resolve('color(display-p3 100% none 20%)'),
      'color(display-p3 1 none 0.2)'
    );
  });

  it('color(display-p3 100% none 0.2)', () => {
    assert.strictEqual(
      resolve('color(display-p3 100% none 0.2)'),
      'color(display-p3 1 none 0.2)'
    );
  });

  it('color(display-p3 1.00 0.50 0.200 / 0.6)', () => {
    assert.strictEqual(
      resolve('color(display-p3 1.00 0.50 0.200 / 0.6)'),
      'color(display-p3 1 0.5 0.2 / 0.6)'
    );
  });

  it('color(display-p3 100% 50% 20% / 60%)', () => {
    assert.strictEqual(
      resolve('color(display-p3 100% 50% 20% / 60%)'),
      'color(display-p3 1 0.5 0.2 / 0.6)'
    );
  });

  it('color(display-p3 100% 0.5 20% / 0.6)', () => {
    assert.strictEqual(
      resolve('color(display-p3 100% 0.5 20% / 0.6)'),
      'color(display-p3 1 0.5 0.2 / 0.6)'
    );
  });

  it('color(display-p3 1.00 50% 0.2 / 60%)', () => {
    assert.strictEqual(
      resolve('color(display-p3 1.00 50% 0.2 / 60%)'),
      'color(display-p3 1 0.5 0.2 / 0.6)'
    );
  });

  it('color(display-p3 none none none / none)', () => {
    assert.strictEqual(
      resolve('color(display-p3 none none none / none)'),
      'color(display-p3 none none none / none)'
    );
  });

  it('color(display-p3 1.00 none 0.2 / none)', () => {
    assert.strictEqual(
      resolve('color(display-p3 1.00 none 0.2 / none)'),
      'color(display-p3 1 none 0.2 / none)'
    );
  });

  it('color(display-p3 100% none 20% / 30%)', () => {
    assert.strictEqual(
      resolve('color(display-p3 100% none 20% / 30%)'),
      'color(display-p3 1 none 0.2 / 0.3)'
    );
  });

  it('color(display-p3 100% none 0.2 / 23.7%)', () => {
    assert.strictEqual(
      resolve('color(display-p3 100% none 0.2 / 23.7%)'),
      'color(display-p3 1 none 0.2 / 0.237)'
    );
  });

  it('color(display-p3-linear 1.00 0.50 0.200)', () => {
    assert.strictEqual(
      resolve('color(display-p3-linear 1.00 0.50 0.200)'),
      'color(display-p3-linear 1 0.5 0.2)'
    );
  });

  it('color(display-p3-linear 100% 50% 20%)', () => {
    assert.strictEqual(
      resolve('color(display-p3-linear 100% 50% 20%)'),
      'color(display-p3-linear 1 0.5 0.2)'
    );
  });

  it('color(display-p3-linear 100% 0.5 20%)', () => {
    assert.strictEqual(
      resolve('color(display-p3-linear 100% 0.5 20%)'),
      'color(display-p3-linear 1 0.5 0.2)'
    );
  });

  it('color(display-p3-linear 1.00 50% 0.2)', () => {
    assert.strictEqual(
      resolve('color(display-p3-linear 1.00 50% 0.2)'),
      'color(display-p3-linear 1 0.5 0.2)'
    );
  });

  it('color(display-p3-linear none none none)', () => {
    assert.strictEqual(
      resolve('color(display-p3-linear none none none)'),
      'color(display-p3-linear none none none)'
    );
  });

  it('color(display-p3-linear 1.00 none 0.2)', () => {
    assert.strictEqual(
      resolve('color(display-p3-linear 1.00 none 0.2)'),
      'color(display-p3-linear 1 none 0.2)'
    );
  });

  it('color(display-p3-linear 100% none 20%)', () => {
    assert.strictEqual(
      resolve('color(display-p3-linear 100% none 20%)'),
      'color(display-p3-linear 1 none 0.2)'
    );
  });

  it('color(display-p3-linear 100% none 0.2)', () => {
    assert.strictEqual(
      resolve('color(display-p3-linear 100% none 0.2)'),
      'color(display-p3-linear 1 none 0.2)'
    );
  });

  it('color(display-p3-linear 1.00 0.50 0.200 / 0.6)', () => {
    assert.strictEqual(
      resolve('color(display-p3-linear 1.00 0.50 0.200 / 0.6)'),
      'color(display-p3-linear 1 0.5 0.2 / 0.6)'
    );
  });

  it('color(display-p3-linear 100% 50% 20% / 60%)', () => {
    assert.strictEqual(
      resolve('color(display-p3-linear 100% 50% 20% / 60%)'),
      'color(display-p3-linear 1 0.5 0.2 / 0.6)'
    );
  });

  it('color(display-p3-linear 100% 0.5 20% / 0.6)', () => {
    assert.strictEqual(
      resolve('color(display-p3-linear 100% 0.5 20% / 0.6)'),
      'color(display-p3-linear 1 0.5 0.2 / 0.6)'
    );
  });

  it('color(display-p3-linear 1.00 50% 0.2 / 60%)', () => {
    assert.strictEqual(
      resolve('color(display-p3-linear 1.00 50% 0.2 / 60%)'),
      'color(display-p3-linear 1 0.5 0.2 / 0.6)'
    );
  });

  it('color(display-p3-linear none none none / none)', () => {
    assert.strictEqual(
      resolve('color(display-p3-linear none none none / none)'),
      'color(display-p3-linear none none none / none)'
    );
  });

  it('color(display-p3-linear 1.00 none 0.2 / none)', () => {
    assert.strictEqual(
      resolve('color(display-p3-linear 1.00 none 0.2 / none)'),
      'color(display-p3-linear 1 none 0.2 / none)'
    );
  });

  it('color(display-p3-linear 100% none 20% / 30%)', () => {
    assert.strictEqual(
      resolve('color(display-p3-linear 100% none 20% / 30%)'),
      'color(display-p3-linear 1 none 0.2 / 0.3)'
    );
  });

  it('color(display-p3-linear 100% none 0.2 / 23.7%)', () => {
    assert.strictEqual(
      resolve('color(display-p3-linear 100% none 0.2 / 23.7%)'),
      'color(display-p3-linear 1 none 0.2 / 0.237)'
    );
  });

  it('color(a98-rgb 1.00 0.50 0.200)', () => {
    assert.strictEqual(
      resolve('color(a98-rgb 1.00 0.50 0.200)'),
      'color(a98-rgb 1 0.5 0.2)'
    );
  });

  it('color(a98-rgb 100% 50% 20%)', () => {
    assert.strictEqual(
      resolve('color(a98-rgb 100% 50% 20%)'),
      'color(a98-rgb 1 0.5 0.2)'
    );
  });

  it('color(a98-rgb 100% 0.5 20%)', () => {
    assert.strictEqual(
      resolve('color(a98-rgb 100% 0.5 20%)'),
      'color(a98-rgb 1 0.5 0.2)'
    );
  });

  it('color(a98-rgb 1.00 50% 0.2)', () => {
    assert.strictEqual(
      resolve('color(a98-rgb 1.00 50% 0.2)'),
      'color(a98-rgb 1 0.5 0.2)'
    );
  });

  it('color(a98-rgb none none none)', () => {
    assert.strictEqual(
      resolve('color(a98-rgb none none none)'),
      'color(a98-rgb none none none)'
    );
  });

  it('color(a98-rgb 1.00 none 0.2)', () => {
    assert.strictEqual(
      resolve('color(a98-rgb 1.00 none 0.2)'),
      'color(a98-rgb 1 none 0.2)'
    );
  });

  it('color(a98-rgb 100% none 20%)', () => {
    assert.strictEqual(
      resolve('color(a98-rgb 100% none 20%)'),
      'color(a98-rgb 1 none 0.2)'
    );
  });

  it('color(a98-rgb 100% none 0.2)', () => {
    assert.strictEqual(
      resolve('color(a98-rgb 100% none 0.2)'),
      'color(a98-rgb 1 none 0.2)'
    );
  });

  it('color(a98-rgb 1.00 0.50 0.200 / 0.6)', () => {
    assert.strictEqual(
      resolve('color(a98-rgb 1.00 0.50 0.200 / 0.6)'),
      'color(a98-rgb 1 0.5 0.2 / 0.6)'
    );
  });

  it('color(a98-rgb 100% 50% 20% / 60%)', () => {
    assert.strictEqual(
      resolve('color(a98-rgb 100% 50% 20% / 60%)'),
      'color(a98-rgb 1 0.5 0.2 / 0.6)'
    );
  });

  it('color(a98-rgb 100% 0.5 20% / 0.6)', () => {
    assert.strictEqual(
      resolve('color(a98-rgb 100% 0.5 20% / 0.6)'),
      'color(a98-rgb 1 0.5 0.2 / 0.6)'
    );
  });

  it('color(a98-rgb 1.00 50% 0.2 / 60%)', () => {
    assert.strictEqual(
      resolve('color(a98-rgb 1.00 50% 0.2 / 60%)'),
      'color(a98-rgb 1 0.5 0.2 / 0.6)'
    );
  });

  it('color(a98-rgb none none none / none)', () => {
    assert.strictEqual(
      resolve('color(a98-rgb none none none / none)'),
      'color(a98-rgb none none none / none)'
    );
  });

  it('color(a98-rgb 1.00 none 0.2 / none)', () => {
    assert.strictEqual(
      resolve('color(a98-rgb 1.00 none 0.2 / none)'),
      'color(a98-rgb 1 none 0.2 / none)'
    );
  });

  it('color(a98-rgb 100% none 20% / 30%)', () => {
    assert.strictEqual(
      resolve('color(a98-rgb 100% none 20% / 30%)'),
      'color(a98-rgb 1 none 0.2 / 0.3)'
    );
  });

  it('color(a98-rgb 100% none 0.2 / 23.7%)', () => {
    assert.strictEqual(
      resolve('color(a98-rgb 100% none 0.2 / 23.7%)'),
      'color(a98-rgb 1 none 0.2 / 0.237)'
    );
  });

  it('color(prophoto-rgb 1.00 0.50 0.200)', () => {
    assert.strictEqual(
      resolve('color(prophoto-rgb 1.00 0.50 0.200)'),
      'color(prophoto-rgb 1 0.5 0.2)'
    );
  });

  it('color(prophoto-rgb 100% 50% 20%)', () => {
    assert.strictEqual(
      resolve('color(prophoto-rgb 100% 50% 20%)'),
      'color(prophoto-rgb 1 0.5 0.2)'
    );
  });

  it('color(prophoto-rgb 100% 0.5 20%)', () => {
    assert.strictEqual(
      resolve('color(prophoto-rgb 100% 0.5 20%)'),
      'color(prophoto-rgb 1 0.5 0.2)'
    );
  });

  it('color(prophoto-rgb 1.00 50% 0.2)', () => {
    assert.strictEqual(
      resolve('color(prophoto-rgb 1.00 50% 0.2)'),
      'color(prophoto-rgb 1 0.5 0.2)'
    );
  });

  it('color(prophoto-rgb none none none)', () => {
    assert.strictEqual(
      resolve('color(prophoto-rgb none none none)'),
      'color(prophoto-rgb none none none)'
    );
  });

  it('color(prophoto-rgb 1.00 none 0.2)', () => {
    assert.strictEqual(
      resolve('color(prophoto-rgb 1.00 none 0.2)'),
      'color(prophoto-rgb 1 none 0.2)'
    );
  });

  it('color(prophoto-rgb 100% none 20%)', () => {
    assert.strictEqual(
      resolve('color(prophoto-rgb 100% none 20%)'),
      'color(prophoto-rgb 1 none 0.2)'
    );
  });

  it('color(prophoto-rgb 100% none 0.2)', () => {
    assert.strictEqual(
      resolve('color(prophoto-rgb 100% none 0.2)'),
      'color(prophoto-rgb 1 none 0.2)'
    );
  });

  it('color(prophoto-rgb 1.00 0.50 0.200 / 0.6)', () => {
    assert.strictEqual(
      resolve('color(prophoto-rgb 1.00 0.50 0.200 / 0.6)'),
      'color(prophoto-rgb 1 0.5 0.2 / 0.6)'
    );
  });

  it('color(prophoto-rgb 100% 50% 20% / 60%)', () => {
    assert.strictEqual(
      resolve('color(prophoto-rgb 100% 50% 20% / 60%)'),
      'color(prophoto-rgb 1 0.5 0.2 / 0.6)'
    );
  });

  it('color(prophoto-rgb 100% 0.5 20% / 0.6)', () => {
    assert.strictEqual(
      resolve('color(prophoto-rgb 100% 0.5 20% / 0.6)'),
      'color(prophoto-rgb 1 0.5 0.2 / 0.6)'
    );
  });

  it('color(prophoto-rgb 1.00 50% 0.2 / 60%)', () => {
    assert.strictEqual(
      resolve('color(prophoto-rgb 1.00 50% 0.2 / 60%)'),
      'color(prophoto-rgb 1 0.5 0.2 / 0.6)'
    );
  });

  it('color(prophoto-rgb none none none / none)', () => {
    assert.strictEqual(
      resolve('color(prophoto-rgb none none none / none)'),
      'color(prophoto-rgb none none none / none)'
    );
  });

  it('color(prophoto-rgb 1.00 none 0.2 / none)', () => {
    assert.strictEqual(
      resolve('color(prophoto-rgb 1.00 none 0.2 / none)'),
      'color(prophoto-rgb 1 none 0.2 / none)'
    );
  });

  it('color(prophoto-rgb 100% none 20% / 30%)', () => {
    assert.strictEqual(
      resolve('color(prophoto-rgb 100% none 20% / 30%)'),
      'color(prophoto-rgb 1 none 0.2 / 0.3)'
    );
  });

  it('color(prophoto-rgb 100% none 0.2 / 23.7%)', () => {
    assert.strictEqual(
      resolve('color(prophoto-rgb 100% none 0.2 / 23.7%)'),
      'color(prophoto-rgb 1 none 0.2 / 0.237)'
    );
  });

  it('color(rec2020 1.00 0.50 0.200)', () => {
    assert.strictEqual(
      resolve('color(rec2020 1.00 0.50 0.200)'),
      'color(rec2020 1 0.5 0.2)'
    );
  });

  it('color(rec2020 100% 50% 20%)', () => {
    assert.strictEqual(
      resolve('color(rec2020 100% 50% 20%)'),
      'color(rec2020 1 0.5 0.2)'
    );
  });

  it('color(rec2020 100% 0.5 20%)', () => {
    assert.strictEqual(
      resolve('color(rec2020 100% 0.5 20%)'),
      'color(rec2020 1 0.5 0.2)'
    );
  });

  it('color(rec2020 1.00 50% 0.2)', () => {
    assert.strictEqual(
      resolve('color(rec2020 1.00 50% 0.2)'),
      'color(rec2020 1 0.5 0.2)'
    );
  });

  it('color(rec2020 none none none)', () => {
    assert.strictEqual(
      resolve('color(rec2020 none none none)'),
      'color(rec2020 none none none)'
    );
  });

  it('color(rec2020 1.00 none 0.2)', () => {
    assert.strictEqual(
      resolve('color(rec2020 1.00 none 0.2)'),
      'color(rec2020 1 none 0.2)'
    );
  });

  it('color(rec2020 100% none 20%)', () => {
    assert.strictEqual(
      resolve('color(rec2020 100% none 20%)'),
      'color(rec2020 1 none 0.2)'
    );
  });

  it('color(rec2020 100% none 0.2)', () => {
    assert.strictEqual(
      resolve('color(rec2020 100% none 0.2)'),
      'color(rec2020 1 none 0.2)'
    );
  });

  it('color(rec2020 1.00 0.50 0.200 / 0.6)', () => {
    assert.strictEqual(
      resolve('color(rec2020 1.00 0.50 0.200 / 0.6)'),
      'color(rec2020 1 0.5 0.2 / 0.6)'
    );
  });

  it('color(rec2020 100% 50% 20% / 60%)', () => {
    assert.strictEqual(
      resolve('color(rec2020 100% 50% 20% / 60%)'),
      'color(rec2020 1 0.5 0.2 / 0.6)'
    );
  });

  it('color(rec2020 100% 0.5 20% / 0.6)', () => {
    assert.strictEqual(
      resolve('color(rec2020 100% 0.5 20% / 0.6)'),
      'color(rec2020 1 0.5 0.2 / 0.6)'
    );
  });

  it('color(rec2020 1.00 50% 0.2 / 60%)', () => {
    assert.strictEqual(
      resolve('color(rec2020 1.00 50% 0.2 / 60%)'),
      'color(rec2020 1 0.5 0.2 / 0.6)'
    );
  });

  it('color(rec2020 none none none / none)', () => {
    assert.strictEqual(
      resolve('color(rec2020 none none none / none)'),
      'color(rec2020 none none none / none)'
    );
  });

  it('color(rec2020 1.00 none 0.2 / none)', () => {
    assert.strictEqual(
      resolve('color(rec2020 1.00 none 0.2 / none)'),
      'color(rec2020 1 none 0.2 / none)'
    );
  });

  it('color(rec2020 100% none 20% / 30%)', () => {
    assert.strictEqual(
      resolve('color(rec2020 100% none 20% / 30%)'),
      'color(rec2020 1 none 0.2 / 0.3)'
    );
  });

  it('color(rec2020 100% none 0.2 / 23.7%)', () => {
    assert.strictEqual(
      resolve('color(rec2020 100% none 0.2 / 23.7%)'),
      'color(rec2020 1 none 0.2 / 0.237)'
    );
  });

  it('color(xyz-d50 1.00 0.50 0.200)', () => {
    assert.strictEqual(
      resolve('color(xyz-d50 1.00 0.50 0.200)'),
      'color(xyz-d50 1 0.5 0.2)'
    );
  });

  it('color(xyz-d50 100% 50% 20%)', () => {
    assert.strictEqual(
      resolve('color(xyz-d50 100% 50% 20%)'),
      'color(xyz-d50 1 0.5 0.2)'
    );
  });

  it('color(xyz-d50 100% 0.5 20%)', () => {
    assert.strictEqual(
      resolve('color(xyz-d50 100% 0.5 20%)'),
      'color(xyz-d50 1 0.5 0.2)'
    );
  });

  it('color(xyz-d50 1.00 50% 0.2)', () => {
    assert.strictEqual(
      resolve('color(xyz-d50 1.00 50% 0.2)'),
      'color(xyz-d50 1 0.5 0.2)'
    );
  });

  it('color(xyz-d50 none none none)', () => {
    assert.strictEqual(
      resolve('color(xyz-d50 none none none)'),
      'color(xyz-d50 none none none)'
    );
  });

  it('color(xyz-d50 1.00 none 0.2)', () => {
    assert.strictEqual(
      resolve('color(xyz-d50 1.00 none 0.2)'),
      'color(xyz-d50 1 none 0.2)'
    );
  });

  it('color(xyz-d50 100% none 20%)', () => {
    assert.strictEqual(
      resolve('color(xyz-d50 100% none 20%)'),
      'color(xyz-d50 1 none 0.2)'
    );
  });

  it('color(xyz-d50 100% none 0.2)', () => {
    assert.strictEqual(
      resolve('color(xyz-d50 100% none 0.2)'),
      'color(xyz-d50 1 none 0.2)'
    );
  });

  it('color(xyz-d50 1.00 0.50 0.200 / 0.6)', () => {
    assert.strictEqual(
      resolve('color(xyz-d50 1.00 0.50 0.200 / 0.6)'),
      'color(xyz-d50 1 0.5 0.2 / 0.6)'
    );
  });

  it('color(xyz-d50 100% 50% 20% / 60%)', () => {
    assert.strictEqual(
      resolve('color(xyz-d50 100% 50% 20% / 60%)'),
      'color(xyz-d50 1 0.5 0.2 / 0.6)'
    );
  });

  it('color(xyz-d50 100% 0.5 20% / 0.6)', () => {
    assert.strictEqual(
      resolve('color(xyz-d50 100% 0.5 20% / 0.6)'),
      'color(xyz-d50 1 0.5 0.2 / 0.6)'
    );
  });

  it('color(xyz-d50 1.00 50% 0.2 / 60%)', () => {
    assert.strictEqual(
      resolve('color(xyz-d50 1.00 50% 0.2 / 60%)'),
      'color(xyz-d50 1 0.5 0.2 / 0.6)'
    );
  });

  it('color(xyz-d50 none none none / none)', () => {
    assert.strictEqual(
      resolve('color(xyz-d50 none none none / none)'),
      'color(xyz-d50 none none none / none)'
    );
  });

  it('color(xyz-d50 1.00 none 0.2 / none)', () => {
    assert.strictEqual(
      resolve('color(xyz-d50 1.00 none 0.2 / none)'),
      'color(xyz-d50 1 none 0.2 / none)'
    );
  });

  it('color(xyz-d50 100% none 20% / 30%)', () => {
    assert.strictEqual(
      resolve('color(xyz-d50 100% none 20% / 30%)'),
      'color(xyz-d50 1 none 0.2 / 0.3)'
    );
  });

  it('color(xyz-d50 100% none 0.2 / 23.7%)', () => {
    assert.strictEqual(
      resolve('color(xyz-d50 100% none 0.2 / 23.7%)'),
      'color(xyz-d50 1 none 0.2 / 0.237)'
    );
  });

  it('color(xyz-d65 1.00 0.50 0.200)', () => {
    assert.strictEqual(
      resolve('color(xyz-d65 1.00 0.50 0.200)'),
      'color(xyz-d65 1 0.5 0.2)'
    );
  });

  it('color(xyz-d65 100% 50% 20%)', () => {
    assert.strictEqual(
      resolve('color(xyz-d65 100% 50% 20%)'),
      'color(xyz-d65 1 0.5 0.2)'
    );
  });

  it('color(xyz-d65 100% 0.5 20%)', () => {
    assert.strictEqual(
      resolve('color(xyz-d65 100% 0.5 20%)'),
      'color(xyz-d65 1 0.5 0.2)'
    );
  });

  it('color(xyz-d65 1.00 50% 0.2)', () => {
    assert.strictEqual(
      resolve('color(xyz-d65 1.00 50% 0.2)'),
      'color(xyz-d65 1 0.5 0.2)'
    );
  });

  it('color(xyz-d65 none none none)', () => {
    assert.strictEqual(
      resolve('color(xyz-d65 none none none)'),
      'color(xyz-d65 none none none)'
    );
  });

  it('color(xyz-d65 1.00 none 0.2)', () => {
    assert.strictEqual(
      resolve('color(xyz-d65 1.00 none 0.2)'),
      'color(xyz-d65 1 none 0.2)'
    );
  });

  it('color(xyz-d65 100% none 20%)', () => {
    assert.strictEqual(
      resolve('color(xyz-d65 100% none 20%)'),
      'color(xyz-d65 1 none 0.2)'
    );
  });

  it('color(xyz-d65 100% none 0.2)', () => {
    assert.strictEqual(
      resolve('color(xyz-d65 100% none 0.2)'),
      'color(xyz-d65 1 none 0.2)'
    );
  });

  it('color(xyz-d65 1.00 0.50 0.200 / 0.6)', () => {
    assert.strictEqual(
      resolve('color(xyz-d65 1.00 0.50 0.200 / 0.6)'),
      'color(xyz-d65 1 0.5 0.2 / 0.6)'
    );
  });

  it('color(xyz-d65 100% 50% 20% / 60%)', () => {
    assert.strictEqual(
      resolve('color(xyz-d65 100% 50% 20% / 60%)'),
      'color(xyz-d65 1 0.5 0.2 / 0.6)'
    );
  });

  it('color(xyz-d65 100% 0.5 20% / 0.6)', () => {
    assert.strictEqual(
      resolve('color(xyz-d65 100% 0.5 20% / 0.6)'),
      'color(xyz-d65 1 0.5 0.2 / 0.6)'
    );
  });

  it('color(xyz-d65 1.00 50% 0.2 / 60%)', () => {
    assert.strictEqual(
      resolve('color(xyz-d65 1.00 50% 0.2 / 60%)'),
      'color(xyz-d65 1 0.5 0.2 / 0.6)'
    );
  });

  it('color(xyz-d65 none none none / none)', () => {
    assert.strictEqual(
      resolve('color(xyz-d65 none none none / none)'),
      'color(xyz-d65 none none none / none)'
    );
  });

  it('color(xyz-d65 1.00 none 0.2 / none)', () => {
    assert.strictEqual(
      resolve('color(xyz-d65 1.00 none 0.2 / none)'),
      'color(xyz-d65 1 none 0.2 / none)'
    );
  });

  it('color(xyz-d65 100% none 20% / 30%)', () => {
    assert.strictEqual(
      resolve('color(xyz-d65 100% none 20% / 30%)'),
      'color(xyz-d65 1 none 0.2 / 0.3)'
    );
  });

  it('color(xyz-d65 100% none 0.2 / 23.7%)', () => {
    assert.strictEqual(
      resolve('color(xyz-d65 100% none 0.2 / 23.7%)'),
      'color(xyz-d65 1 none 0.2 / 0.237)'
    );
  });

  it('color(xyz 1.00 0.50 0.200)', () => {
    assert.strictEqual(
      resolve('color(xyz 1.00 0.50 0.200)'),
      'color(xyz-d65 1 0.5 0.2)'
    );
  });

  it('color(xyz 100% 50% 20%)', () => {
    assert.strictEqual(
      resolve('color(xyz 100% 50% 20%)'),
      'color(xyz-d65 1 0.5 0.2)'
    );
  });

  it('color(xyz 100% 0.5 20%)', () => {
    assert.strictEqual(
      resolve('color(xyz 100% 0.5 20%)'),
      'color(xyz-d65 1 0.5 0.2)'
    );
  });

  it('color(xyz 1.00 50% 0.2)', () => {
    assert.strictEqual(
      resolve('color(xyz 1.00 50% 0.2)'),
      'color(xyz-d65 1 0.5 0.2)'
    );
  });

  it('color(xyz none none none)', () => {
    assert.strictEqual(
      resolve('color(xyz none none none)'),
      'color(xyz-d65 none none none)'
    );
  });

  it('color(xyz 1.00 none 0.2)', () => {
    assert.strictEqual(
      resolve('color(xyz 1.00 none 0.2)'),
      'color(xyz-d65 1 none 0.2)'
    );
  });

  it('color(xyz 100% none 20%)', () => {
    assert.strictEqual(
      resolve('color(xyz 100% none 20%)'),
      'color(xyz-d65 1 none 0.2)'
    );
  });

  it('color(xyz 100% none 0.2)', () => {
    assert.strictEqual(
      resolve('color(xyz 100% none 0.2)'),
      'color(xyz-d65 1 none 0.2)'
    );
  });

  it('color(xyz 1.00 0.50 0.200 / 0.6)', () => {
    assert.strictEqual(
      resolve('color(xyz 1.00 0.50 0.200 / 0.6)'),
      'color(xyz-d65 1 0.5 0.2 / 0.6)'
    );
  });

  it('color(xyz 100% 50% 20% / 60%)', () => {
    assert.strictEqual(
      resolve('color(xyz 100% 50% 20% / 60%)'),
      'color(xyz-d65 1 0.5 0.2 / 0.6)'
    );
  });

  it('color(xyz 100% 0.5 20% / 0.6)', () => {
    assert.strictEqual(
      resolve('color(xyz 100% 0.5 20% / 0.6)'),
      'color(xyz-d65 1 0.5 0.2 / 0.6)'
    );
  });

  it('color(xyz 1.00 50% 0.2 / 60%)', () => {
    assert.strictEqual(
      resolve('color(xyz 1.00 50% 0.2 / 60%)'),
      'color(xyz-d65 1 0.5 0.2 / 0.6)'
    );
  });

  it('color(xyz none none none / none)', () => {
    assert.strictEqual(
      resolve('color(xyz none none none / none)'),
      'color(xyz-d65 none none none / none)'
    );
  });

  it('color(xyz 1.00 none 0.2 / none)', () => {
    assert.strictEqual(
      resolve('color(xyz 1.00 none 0.2 / none)'),
      'color(xyz-d65 1 none 0.2 / none)'
    );
  });

  it('color(xyz 100% none 20% / 30%)', () => {
    assert.strictEqual(
      resolve('color(xyz 100% none 20% / 30%)'),
      'color(xyz-d65 1 none 0.2 / 0.3)'
    );
  });

  it('color(xyz 100% none 0.2 / 23.7%)', () => {
    assert.strictEqual(
      resolve('color(xyz 100% none 0.2 / 23.7%)'),
      'color(xyz-d65 1 none 0.2 / 0.237)'
    );
  });

  it('color(srgb 1 1 1)', () => {
    assert.strictEqual(resolve('color(srgb 1 1 1)'), 'color(srgb 1 1 1)');
  });

  it('color(    srgb         1      1 1       )', () => {
    assert.strictEqual(
      resolve('color(    srgb         1      1 1       )'),
      'color(srgb 1 1 1)'
    );
  });

  it('color(srgb 0.25 0.5 0.75)', () => {
    assert.strictEqual(
      resolve('color(srgb 0.25 0.5 0.75)'),
      'color(srgb 0.25 0.5 0.75)'
    );
  });

  it('color(SrGb 0.25 0.5 0.75)', () => {
    assert.strictEqual(
      resolve('color(SrGb 0.25 0.5 0.75)'),
      'color(srgb 0.25 0.5 0.75)'
    );
  });

  it('color(srgb 1.00000 0.500000 0.20)', () => {
    assert.strictEqual(
      resolve('color(srgb 1.00000 0.500000 0.20)'),
      'color(srgb 1 0.5 0.2)'
    );
  });

  it('color(srgb 1 1 1 / 0.5)', () => {
    assert.strictEqual(
      resolve('color(srgb 1 1 1 / 0.5)'),
      'color(srgb 1 1 1 / 0.5)'
    );
  });

  it('color(srgb 1 1 1 / 0)', () => {
    assert.strictEqual(
      resolve('color(srgb 1 1 1 / 0)'),
      'color(srgb 1 1 1 / 0)'
    );
  });

  it('color(srgb 1 1 1 / 50%)', () => {
    assert.strictEqual(
      resolve('color(srgb 1 1 1 / 50%)'),
      'color(srgb 1 1 1 / 0.5)'
    );
  });

  it('color(srgb 1 1 1 / 0%)', () => {
    assert.strictEqual(
      resolve('color(srgb 1 1 1 / 0%)'),
      'color(srgb 1 1 1 / 0)'
    );
  });

  it('color(display-p3 0.6 0.7 0.8)', () => {
    assert.strictEqual(
      resolve('color(display-p3 0.6 0.7 0.8)'),
      'color(display-p3 0.6 0.7 0.8)'
    );
  });

  it('color(dIspLaY-P3 0.6 0.7 0.8)', () => {
    assert.strictEqual(
      resolve('color(dIspLaY-P3 0.6 0.7 0.8)'),
      'color(display-p3 0.6 0.7 0.8)'
    );
  });

  it('color(srgb -0.25 0.5 0.75)', () => {
    assert.strictEqual(
      resolve('color(srgb -0.25 0.5 0.75)'),
      'color(srgb -0.25 0.5 0.75)'
    );
  });

  it('color(srgb 0.25 1.5 0.75)', () => {
    assert.strictEqual(
      resolve('color(srgb 0.25 1.5 0.75)'),
      'color(srgb 0.25 1.5 0.75)'
    );
  });

  it('color(display-p3 0.5 -199 0.75)', () => {
    assert.strictEqual(
      resolve('color(display-p3 0.5 -199 0.75)'),
      'color(display-p3 0.5 -199 0.75)'
    );
  });

  it('color(display-p3 184 1.00001 1103)', () => {
    assert.strictEqual(
      resolve('color(display-p3 184 1.00001 1103)'),
      'color(display-p3 184 1.00001 1103)'
    );
  });

  it('color(srgb 0.1 0.2 0.3 / 1.9)', () => {
    assert.strictEqual(
      resolve('color(srgb 0.1 0.2 0.3 / 1.9)'),
      'color(srgb 0.1 0.2 0.3)'
    );
  });

  it('color(srgb 1 1 1 / -0.2)', () => {
    assert.strictEqual(
      resolve('color(srgb 1 1 1 / -0.2)'),
      'color(srgb 1 1 1 / 0)'
    );
  });
});
