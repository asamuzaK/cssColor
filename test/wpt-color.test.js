/**
 * wpt-color.test.js
 * Auto-generated WPT css-color tests
 */

import { assert, describe, it } from 'vitest';
import { resolve } from '../src/index.js';

describe('WPT: alpha-color-computed.html', () => {
  it('alpha(from red / 0.5)', () => {
    assert.strictEqual(
      resolve('alpha(from red / 0.5)'),
      'color(srgb 1 0 0 / 0.5)'
    );
  });

  it('alpha(from blue / 0)', () => {
    assert.strictEqual(
      resolve('alpha(from blue / 0)'),
      'color(srgb 0 0 1 / 0)'
    );
  });

  it('alpha(from rebeccapurple / 1)', () => {
    assert.strictEqual(
      resolve('alpha(from rebeccapurple / 1)'),
      'color(srgb 0.4 0.2 0.6)'
    );
  });

  it('alpha(from red / 50%)', () => {
    assert.strictEqual(
      resolve('alpha(from red / 50%)'),
      'color(srgb 1 0 0 / 0.5)'
    );
  });

  it('alpha(from red / 0%)', () => {
    assert.strictEqual(
      resolve('alpha(from red / 0%)'),
      'color(srgb 1 0 0 / 0)'
    );
  });

  it('alpha(from red / none)', () => {
    assert.strictEqual(
      resolve('alpha(from red / none)'),
      'color(srgb 1 0 0 / none)'
    );
  });

  it('color-mix(in srgb, rgb(255 0 0 / 0.5), alpha(from red / none))', () => {
    assert.strictEqual(
      resolve('color-mix(in srgb, rgb(255 0 0 / 0.5), alpha(from red / none))'),
      'color(srgb 1 0 0 / 0.5)'
    );
  });

  it('alpha(from red / 2)', () => {
    assert.strictEqual(resolve('alpha(from red / 2)'), 'color(srgb 1 0 0)');
  });

  it('alpha(from red / -1)', () => {
    assert.strictEqual(
      resolve('alpha(from red / -1)'),
      'color(srgb 1 0 0 / 0)'
    );
  });

  it('alpha(from rgba(255, 0, 0, 0.3) / 0.8)', () => {
    assert.strictEqual(
      resolve('alpha(from rgba(255, 0, 0, 0.3) / 0.8)'),
      'color(srgb 1 0 0 / 0.8)'
    );
  });

  it('alpha(from color(display-p3 1 0 0) / 0.5)', () => {
    assert.strictEqual(
      resolve('alpha(from color(display-p3 1 0 0) / 0.5)'),
      'color(display-p3 1 0 0 / 0.5)'
    );
  });

  it('alpha(from color(srgb 1 0 0) / 0.5)', () => {
    assert.strictEqual(
      resolve('alpha(from color(srgb 1 0 0) / 0.5)'),
      'color(srgb 1 0 0 / 0.5)'
    );
  });

  it('alpha(from color(srgb 1 0 0) / 50%)', () => {
    assert.strictEqual(
      resolve('alpha(from color(srgb 1 0 0) / 50%)'),
      'color(srgb 1 0 0 / 0.5)'
    );
  });

  it.skip('alpha(from rgba(255, 0, 0, 0.8) / calc(alpha + 0.1))', () => {
    assert.strictEqual(
      resolve('alpha(from rgba(255, 0, 0, 0.8) / calc(alpha + 0.1))'),
      'color(srgb 1 0 0 / 0.9)'
    );
  });

  it.skip('alpha(from rebeccapurple / calc(alpha / 1))', () => {
    assert.strictEqual(
      resolve('alpha(from rebeccapurple / calc(alpha / 1))'),
      'color(srgb 0.4 0.2 0.6)'
    );
  });

  it.skip('alpha(from alpha(from red / 0.5) / calc(alpha + 0.25))', () => {
    assert.strictEqual(
      resolve('alpha(from alpha(from red / 0.5) / calc(alpha + 0.25))'),
      'color(srgb 1 0 0 / 0.75)'
    );
  });

  it('alpha(from alpha(from rebeccapurple / 0%) / 100%)', () => {
    assert.strictEqual(
      resolve('alpha(from alpha(from rebeccapurple / 0%) / 100%)'),
      'color(srgb 0.4 0.2 0.6)'
    );
  });

  it('alpha(from color-mix(in srgb, red, blue) / 0.5)', () => {
    assert.strictEqual(
      resolve('alpha(from color-mix(in srgb, red, blue) / 0.5)'),
      'color(srgb 0.5 0 0.5 / 0.5)'
    );
  });

  it('alpha(from rgb(from red r g b) / 0.8)', () => {
    assert.strictEqual(
      resolve('alpha(from rgb(from red r g b) / 0.8)'),
      'color(srgb 1 0 0 / 0.8)'
    );
  });

  it('alpha(from rgb(none none none / none) / alpha)', () => {
    assert.strictEqual(
      resolve('alpha(from rgb(none none none / none) / alpha)'),
      'color(srgb none none none / none)'
    );
  });

  it('alpha(from rgb(none none none) / alpha)', () => {
    assert.strictEqual(
      resolve('alpha(from rgb(none none none) / alpha)'),
      'color(srgb none none none)'
    );
  });

  it('alpha(from rgb(0 255 0 / none) / alpha)', () => {
    assert.strictEqual(
      resolve('alpha(from rgb(0 255 0 / none) / alpha)'),
      'color(srgb 0 1 0 / none)'
    );
  });

  it('alpha(from rgb(0 none 0) / alpha)', () => {
    assert.strictEqual(
      resolve('alpha(from rgb(0 none 0) / alpha)'),
      'color(srgb 0 none 0)'
    );
  });

  it('rgb(from alpha(from red / 0.5) r g b / alpha)', () => {
    assert.strictEqual(
      resolve('rgb(from alpha(from red / 0.5) r g b / alpha)'),
      'color(srgb 1 0 0 / 0.5)'
    );
  });

  it('hsl(from alpha(from red / 0.5) h s l / alpha)', () => {
    assert.strictEqual(
      resolve('hsl(from alpha(from red / 0.5) h s l / alpha)'),
      'color(srgb 1 0 0 / 0.5)'
    );
  });

  it('lab(from alpha(from lab(50% 20 -30) / 0.5) l a b / alpha)', () => {
    assert.strictEqual(
      resolve('lab(from alpha(from lab(50% 20 -30) / 0.5) l a b / alpha)'),
      'lab(50 20 -30 / 0.5)'
    );
  });

  it('oklch(from alpha(from oklch(50% 0.2 120) / 0.5) l c h / alpha)', () => {
    assert.strictEqual(
      resolve('oklch(from alpha(from oklch(50% 0.2 120) / 0.5) l c h / alpha)'),
      'oklch(0.5 0.2 120 / 0.5)'
    );
  });

  it.skip('color(from alpha(from red / 1.5) srgb r g b / calc(alpha - 0.2))', () => {
    assert.strictEqual(
      resolve(
        'color(from alpha(from red / 1.5) srgb r g b / calc(alpha - 0.2))'
      ),
      'color(srgb 1 0 0 / 0.8)'
    );
  });
});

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

describe('WPT: color-computed-hex-color.html', () => {
  it('#fff', () => {
    assert.strictEqual(resolve('#fff'), 'rgb(255, 255, 255)');
  });

  it('#ffff', () => {
    assert.strictEqual(resolve('#ffff'), 'rgb(255, 255, 255)');
  });

  it('#ffffff', () => {
    assert.strictEqual(resolve('#ffffff'), 'rgb(255, 255, 255)');
  });

  it('#ffffffff', () => {
    assert.strictEqual(resolve('#ffffffff'), 'rgb(255, 255, 255)');
  });

  it('#FFCc99', () => {
    assert.strictEqual(resolve('#FFCc99'), 'rgb(255, 204, 153)');
  });

  it('#369', () => {
    assert.strictEqual(resolve('#369'), 'rgb(51, 102, 153)');
  });
});

describe('WPT: color-computed-hsl.html', () => {
  it('hsl(120 30% 50%)', () => {
    assert.strictEqual(resolve('hsl(120 30% 50%)'), 'rgb(89, 166, 89)');
  });

  it('hsl(120 30% 50% / 0.5)', () => {
    assert.strictEqual(
      resolve('hsl(120 30% 50% / 0.5)'),
      'rgba(89, 166, 89, 0.5)'
    );
  });

  it('hsl(120 30% 50% / 50%)', () => {
    assert.strictEqual(
      resolve('hsl(120 30% 50% / 50%)'),
      'rgba(89, 166, 89, 0.5)'
    );
  });

  it('hsl(none none none)', () => {
    assert.strictEqual(resolve('hsl(none none none)'), 'hsl(none none none)');
  });

  it('hsl(0 0% 0%)', () => {
    assert.strictEqual(resolve('hsl(0 0% 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsl(none none none / none)', () => {
    assert.strictEqual(
      resolve('hsl(none none none / none)'),
      'hsl(none none none / none)'
    );
  });

  it('hsl(0 0% 0% / 0)', () => {
    assert.strictEqual(resolve('hsl(0 0% 0% / 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(none none none)', () => {
    assert.strictEqual(resolve('hsla(none none none)'), 'hsl(none none none)');
  });

  it('hsla(0 0% 0%)', () => {
    assert.strictEqual(resolve('hsla(0 0% 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(none none none / none)', () => {
    assert.strictEqual(
      resolve('hsla(none none none / none)'),
      'hsl(none none none / none)'
    );
  });

  it('hsla(0 0% 0% / 0)', () => {
    assert.strictEqual(resolve('hsla(0 0% 0% / 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsl(120 none none)', () => {
    assert.strictEqual(resolve('hsl(120 none none)'), 'hsl(120 none none)');
  });

  it('hsl(120 0% 0%)', () => {
    assert.strictEqual(resolve('hsl(120 0% 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsl(120 80% none)', () => {
    assert.strictEqual(resolve('hsl(120 80% none)'), 'hsl(120 80% none)');
  });

  it('hsl(120 80% 0%)', () => {
    assert.strictEqual(resolve('hsl(120 80% 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsl(120 none 50%)', () => {
    assert.strictEqual(resolve('hsl(120 none 50%)'), 'hsl(120 none 50%)');
  });

  it('hsl(120 0% 50%)', () => {
    assert.strictEqual(resolve('hsl(120 0% 50%)'), 'rgb(128, 128, 128)');
  });

  it('hsl(120 100% 50% / none)', () => {
    assert.strictEqual(
      resolve('hsl(120 100% 50% / none)'),
      'hsl(120 100% 50% / none)'
    );
  });

  it('hsl(120 100% 50% / 0)', () => {
    assert.strictEqual(resolve('hsl(120 100% 50% / 0)'), 'rgba(0, 255, 0, 0)');
  });

  it('hsl(120 100% 50% / 0%)', () => {
    assert.strictEqual(resolve('hsl(120 100% 50% / 0%)'), 'rgba(0, 255, 0, 0)');
  });

  it('hsl(none 100% 50%)', () => {
    assert.strictEqual(resolve('hsl(none 100% 50%)'), 'hsl(none 100% 50%)');
  });

  it('hsl(0 100% 50%)', () => {
    assert.strictEqual(resolve('hsl(0 100% 50%)'), 'rgb(255, 0, 0)');
  });

  it('HSL(0, 0%, 0%)', () => {
    assert.strictEqual(resolve('HSL(0, 0%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsL(0, 100%, 50%)', () => {
    assert.strictEqual(resolve('hsL(0, 100%, 50%)'), 'rgb(255, 0, 0)');
  });

  it('hsl(60, 100%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(60, 100%, 37.5%)'), 'rgb(191, 191, 0)');
  });

  it('hsl(780, 100%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(780, 100%, 37.5%)'), 'rgb(191, 191, 0)');
  });

  it('hsl(-300, 100%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(-300, 100%, 37.5%)'), 'rgb(191, 191, 0)');
  });

  it('hsl(300, 50%, 50%)', () => {
    assert.strictEqual(resolve('hsl(300, 50%, 50%)'), 'rgb(191, 64, 191)');
  });

  it('hsl(30deg, 100%, 100%)', () => {
    assert.strictEqual(resolve('hsl(30deg, 100%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsl(0, 0%, 0%, 0%)', () => {
    assert.strictEqual(resolve('hsl(0, 0%, 0%, 0%)'), 'rgba(0, 0, 0, 0)');
  });

  it('HSLA(-300, 100%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('HSLA(-300, 100%, 37.5%, 1)'),
      'rgb(191, 191, 0)'
    );
  });

  it('hsLA(-300, 100%, 37.5%, 12)', () => {
    assert.strictEqual(
      resolve('hsLA(-300, 100%, 37.5%, 12)'),
      'rgb(191, 191, 0)'
    );
  });

  it('hsla(-300, 100%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(-300, 100%, 37.5%, 0.2)'),
      'rgba(191, 191, 0, 0.2)'
    );
  });

  it('hsla(-300, 100%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(-300, 100%, 37.5%, 0)'),
      'rgba(191, 191, 0, 0)'
    );
  });

  it('hsla(-300, 100%, 37.5%, -3)', () => {
    assert.strictEqual(
      resolve('hsla(-300, 100%, 37.5%, -3)'),
      'rgba(191, 191, 0, 0)'
    );
  });

  it('hsla(0, 0%, 0%, 50%)', () => {
    assert.strictEqual(resolve('hsla(0, 0%, 0%, 50%)'), 'rgba(0, 0, 0, 0.5)');
  });

  it('hsla(30deg, 100%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(30deg, 100%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(0, 0%, 0%)', () => {
    assert.strictEqual(resolve('hsl(0, 0%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(0, 0%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(0, 0%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(0, 0%, 0%, 0.2)', () => {
    assert.strictEqual(resolve('hsla(0, 0%, 0%, 0.2)'), 'rgba(0, 0, 0, 0.2)');
  });

  it('hsla(0, 0%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 0%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(0, 0%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(0, 0%, 12.5%)'), 'rgb(32, 32, 32)');
  });

  it('hsla(0, 0%, 12.5%, 0)', () => {
    assert.strictEqual(resolve('hsla(0, 0%, 12.5%, 0)'), 'rgba(32, 32, 32, 0)');
  });

  it('hsla(0, 0%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 0%, 12.5%, 0.2)'),
      'rgba(32, 32, 32, 0.2)'
    );
  });

  it('hsla(0, 0%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 0%, 12.5%, 1)'), 'rgb(32, 32, 32)');
  });

  it('hsl(0, 0%, 25%)', () => {
    assert.strictEqual(resolve('hsl(0, 0%, 25%)'), 'rgb(64, 64, 64)');
  });

  it('hsla(0, 0%, 25%, 0)', () => {
    assert.strictEqual(resolve('hsla(0, 0%, 25%, 0)'), 'rgba(64, 64, 64, 0)');
  });

  it('hsla(0, 0%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 0%, 25%, 0.2)'),
      'rgba(64, 64, 64, 0.2)'
    );
  });

  it('hsla(0, 0%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 0%, 25%, 1)'), 'rgb(64, 64, 64)');
  });

  it('hsl(0, 0%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(0, 0%, 37.5%)'), 'rgb(96, 96, 96)');
  });

  it('hsla(0, 0%, 37.5%, 0)', () => {
    assert.strictEqual(resolve('hsla(0, 0%, 37.5%, 0)'), 'rgba(96, 96, 96, 0)');
  });

  it('hsla(0, 0%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 0%, 37.5%, 0.2)'),
      'rgba(96, 96, 96, 0.2)'
    );
  });

  it('hsla(0, 0%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 0%, 37.5%, 1)'), 'rgb(96, 96, 96)');
  });

  it('hsl(0, 0%, 50%)', () => {
    assert.strictEqual(resolve('hsl(0, 0%, 50%)'), 'rgb(128, 128, 128)');
  });

  it('hsla(0, 0%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 0%, 50%, 0)'),
      'rgba(128, 128, 128, 0)'
    );
  });

  it('hsla(0, 0%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 0%, 50%, 0.2)'),
      'rgba(128, 128, 128, 0.2)'
    );
  });

  it('hsla(0, 0%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 0%, 50%, 1)'), 'rgb(128, 128, 128)');
  });

  it('hsl(0, 0%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(0, 0%, 62.5%)'), 'rgb(159, 159, 159)');
  });

  it('hsla(0, 0%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 0%, 62.5%, 0)'),
      'rgba(159, 159, 159, 0)'
    );
  });

  it('hsla(0, 0%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 0%, 62.5%, 0.2)'),
      'rgba(159, 159, 159, 0.2)'
    );
  });

  it('hsla(0, 0%, 62.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 0%, 62.5%, 1)'), 'rgb(159, 159, 159)');
  });

  it('hsl(0, 0%, 75%)', () => {
    assert.strictEqual(resolve('hsl(0, 0%, 75%)'), 'rgb(191, 191, 191)');
  });

  it('hsla(0, 0%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 0%, 75%, 0)'),
      'rgba(191, 191, 191, 0)'
    );
  });

  it('hsla(0, 0%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 0%, 75%, 0.2)'),
      'rgba(191, 191, 191, 0.2)'
    );
  });

  it('hsla(0, 0%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 0%, 75%, 1)'), 'rgb(191, 191, 191)');
  });

  it('hsl(0, 0%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(0, 0%, 87.5%)'), 'rgb(223, 223, 223)');
  });

  it('hsla(0, 0%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 0%, 87.5%, 0)'),
      'rgba(223, 223, 223, 0)'
    );
  });

  it('hsla(0, 0%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 0%, 87.5%, 0.2)'),
      'rgba(223, 223, 223, 0.2)'
    );
  });

  it('hsla(0, 0%, 87.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 0%, 87.5%, 1)'), 'rgb(223, 223, 223)');
  });

  it('hsl(0, 0%, 100%)', () => {
    assert.strictEqual(resolve('hsl(0, 0%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(0, 0%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 0%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(0, 0%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 0%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(0, 0%, 100%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 0%, 100%, 1)'), 'rgb(255, 255, 255)');
  });

  it('hsl(0, 12.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(0, 12.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(0, 12.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(0, 12.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(0, 12.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 12.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(0, 12.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 12.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(0, 12.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(0, 12.5%, 12.5%)'), 'rgb(36, 28, 28)');
  });

  it('hsla(0, 12.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 12.5%, 12.5%, 0)'),
      'rgba(36, 28, 28, 0)'
    );
  });

  it('hsla(0, 12.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 12.5%, 12.5%, 0.2)'),
      'rgba(36, 28, 28, 0.2)'
    );
  });

  it('hsla(0, 12.5%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 12.5%, 12.5%, 1)'), 'rgb(36, 28, 28)');
  });

  it('hsl(0, 12.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(0, 12.5%, 25%)'), 'rgb(72, 56, 56)');
  });

  it('hsla(0, 12.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 12.5%, 25%, 0)'),
      'rgba(72, 56, 56, 0)'
    );
  });

  it('hsla(0, 12.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 12.5%, 25%, 0.2)'),
      'rgba(72, 56, 56, 0.2)'
    );
  });

  it('hsla(0, 12.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 12.5%, 25%, 1)'), 'rgb(72, 56, 56)');
  });

  it('hsl(0, 12.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(0, 12.5%, 37.5%)'), 'rgb(108, 84, 84)');
  });

  it('hsla(0, 12.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 12.5%, 37.5%, 0)'),
      'rgba(108, 84, 84, 0)'
    );
  });

  it('hsla(0, 12.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 12.5%, 37.5%, 0.2)'),
      'rgba(108, 84, 84, 0.2)'
    );
  });

  it('hsla(0, 12.5%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 12.5%, 37.5%, 1)'), 'rgb(108, 84, 84)');
  });

  it('hsl(0, 12.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(0, 12.5%, 50%)'), 'rgb(143, 112, 112)');
  });

  it('hsla(0, 12.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 12.5%, 50%, 0)'),
      'rgba(143, 112, 112, 0)'
    );
  });

  it('hsla(0, 12.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 12.5%, 50%, 0.2)'),
      'rgba(143, 112, 112, 0.2)'
    );
  });

  it('hsla(0, 12.5%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 12.5%, 50%, 1)'), 'rgb(143, 112, 112)');
  });

  it('hsl(0, 12.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(0, 12.5%, 62.5%)'), 'rgb(171, 147, 147)');
  });

  it('hsla(0, 12.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 12.5%, 62.5%, 0)'),
      'rgba(171, 147, 147, 0)'
    );
  });

  it('hsla(0, 12.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 12.5%, 62.5%, 0.2)'),
      'rgba(171, 147, 147, 0.2)'
    );
  });

  it('hsla(0, 12.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(0, 12.5%, 62.5%, 1)'),
      'rgb(171, 147, 147)'
    );
  });

  it('hsl(0, 12.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(0, 12.5%, 75%)'), 'rgb(199, 183, 183)');
  });

  it('hsla(0, 12.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 12.5%, 75%, 0)'),
      'rgba(199, 183, 183, 0)'
    );
  });

  it('hsla(0, 12.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 12.5%, 75%, 0.2)'),
      'rgba(199, 183, 183, 0.2)'
    );
  });

  it('hsla(0, 12.5%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 12.5%, 75%, 1)'), 'rgb(199, 183, 183)');
  });

  it('hsl(0, 12.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(0, 12.5%, 87.5%)'), 'rgb(227, 219, 219)');
  });

  it('hsla(0, 12.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 12.5%, 87.5%, 0)'),
      'rgba(227, 219, 219, 0)'
    );
  });

  it('hsla(0, 12.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 12.5%, 87.5%, 0.2)'),
      'rgba(227, 219, 219, 0.2)'
    );
  });

  it('hsla(0, 12.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(0, 12.5%, 87.5%, 1)'),
      'rgb(227, 219, 219)'
    );
  });

  it('hsl(0, 12.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(0, 12.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(0, 12.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 12.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(0, 12.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 12.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(0, 12.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(0, 12.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(0, 25%, 0%)', () => {
    assert.strictEqual(resolve('hsl(0, 25%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(0, 25%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(0, 25%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(0, 25%, 0%, 0.2)', () => {
    assert.strictEqual(resolve('hsla(0, 25%, 0%, 0.2)'), 'rgba(0, 0, 0, 0.2)');
  });

  it('hsla(0, 25%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 25%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(0, 25%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(0, 25%, 12.5%)'), 'rgb(40, 24, 24)');
  });

  it('hsla(0, 25%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 25%, 12.5%, 0)'),
      'rgba(40, 24, 24, 0)'
    );
  });

  it('hsla(0, 25%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 25%, 12.5%, 0.2)'),
      'rgba(40, 24, 24, 0.2)'
    );
  });

  it('hsla(0, 25%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 25%, 12.5%, 1)'), 'rgb(40, 24, 24)');
  });

  it('hsl(0, 25%, 25%)', () => {
    assert.strictEqual(resolve('hsl(0, 25%, 25%)'), 'rgb(80, 48, 48)');
  });

  it('hsla(0, 25%, 25%, 0)', () => {
    assert.strictEqual(resolve('hsla(0, 25%, 25%, 0)'), 'rgba(80, 48, 48, 0)');
  });

  it('hsla(0, 25%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 25%, 25%, 0.2)'),
      'rgba(80, 48, 48, 0.2)'
    );
  });

  it('hsla(0, 25%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 25%, 25%, 1)'), 'rgb(80, 48, 48)');
  });

  it('hsl(0, 25%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(0, 25%, 37.5%)'), 'rgb(120, 72, 72)');
  });

  it('hsla(0, 25%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 25%, 37.5%, 0)'),
      'rgba(120, 72, 72, 0)'
    );
  });

  it('hsla(0, 25%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 25%, 37.5%, 0.2)'),
      'rgba(120, 72, 72, 0.2)'
    );
  });

  it('hsla(0, 25%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 25%, 37.5%, 1)'), 'rgb(120, 72, 72)');
  });

  it('hsl(0, 25%, 50%)', () => {
    assert.strictEqual(resolve('hsl(0, 25%, 50%)'), 'rgb(159, 96, 96)');
  });

  it('hsla(0, 25%, 50%, 0)', () => {
    assert.strictEqual(resolve('hsla(0, 25%, 50%, 0)'), 'rgba(159, 96, 96, 0)');
  });

  it('hsla(0, 25%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 25%, 50%, 0.2)'),
      'rgba(159, 96, 96, 0.2)'
    );
  });

  it('hsla(0, 25%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 25%, 50%, 1)'), 'rgb(159, 96, 96)');
  });

  it('hsl(0, 25%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(0, 25%, 62.5%)'), 'rgb(183, 135, 135)');
  });

  it('hsla(0, 25%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 25%, 62.5%, 0)'),
      'rgba(183, 135, 135, 0)'
    );
  });

  it('hsla(0, 25%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 25%, 62.5%, 0.2)'),
      'rgba(183, 135, 135, 0.2)'
    );
  });

  it('hsla(0, 25%, 62.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 25%, 62.5%, 1)'), 'rgb(183, 135, 135)');
  });

  it('hsl(0, 25%, 75%)', () => {
    assert.strictEqual(resolve('hsl(0, 25%, 75%)'), 'rgb(207, 175, 175)');
  });

  it('hsla(0, 25%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 25%, 75%, 0)'),
      'rgba(207, 175, 175, 0)'
    );
  });

  it('hsla(0, 25%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 25%, 75%, 0.2)'),
      'rgba(207, 175, 175, 0.2)'
    );
  });

  it('hsla(0, 25%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 25%, 75%, 1)'), 'rgb(207, 175, 175)');
  });

  it('hsl(0, 25%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(0, 25%, 87.5%)'), 'rgb(231, 215, 215)');
  });

  it('hsla(0, 25%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 25%, 87.5%, 0)'),
      'rgba(231, 215, 215, 0)'
    );
  });

  it('hsla(0, 25%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 25%, 87.5%, 0.2)'),
      'rgba(231, 215, 215, 0.2)'
    );
  });

  it('hsla(0, 25%, 87.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 25%, 87.5%, 1)'), 'rgb(231, 215, 215)');
  });

  it('hsl(0, 25%, 100%)', () => {
    assert.strictEqual(resolve('hsl(0, 25%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(0, 25%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 25%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(0, 25%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 25%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(0, 25%, 100%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 25%, 100%, 1)'), 'rgb(255, 255, 255)');
  });

  it('hsl(0, 37.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(0, 37.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(0, 37.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(0, 37.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(0, 37.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 37.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(0, 37.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 37.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(0, 37.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(0, 37.5%, 12.5%)'), 'rgb(44, 20, 20)');
  });

  it('hsla(0, 37.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 37.5%, 12.5%, 0)'),
      'rgba(44, 20, 20, 0)'
    );
  });

  it('hsla(0, 37.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 37.5%, 12.5%, 0.2)'),
      'rgba(44, 20, 20, 0.2)'
    );
  });

  it('hsla(0, 37.5%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 37.5%, 12.5%, 1)'), 'rgb(44, 20, 20)');
  });

  it('hsl(0, 37.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(0, 37.5%, 25%)'), 'rgb(88, 40, 40)');
  });

  it('hsla(0, 37.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 37.5%, 25%, 0)'),
      'rgba(88, 40, 40, 0)'
    );
  });

  it('hsla(0, 37.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 37.5%, 25%, 0.2)'),
      'rgba(88, 40, 40, 0.2)'
    );
  });

  it('hsla(0, 37.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 37.5%, 25%, 1)'), 'rgb(88, 40, 40)');
  });

  it('hsl(0, 37.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(0, 37.5%, 37.5%)'), 'rgb(131, 60, 60)');
  });

  it('hsla(0, 37.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 37.5%, 37.5%, 0)'),
      'rgba(131, 60, 60, 0)'
    );
  });

  it('hsla(0, 37.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 37.5%, 37.5%, 0.2)'),
      'rgba(131, 60, 60, 0.2)'
    );
  });

  it('hsla(0, 37.5%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 37.5%, 37.5%, 1)'), 'rgb(131, 60, 60)');
  });

  it('hsl(0, 37.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(0, 37.5%, 50%)'), 'rgb(175, 80, 80)');
  });

  it('hsla(0, 37.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 37.5%, 50%, 0)'),
      'rgba(175, 80, 80, 0)'
    );
  });

  it('hsla(0, 37.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 37.5%, 50%, 0.2)'),
      'rgba(175, 80, 80, 0.2)'
    );
  });

  it('hsla(0, 37.5%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 37.5%, 50%, 1)'), 'rgb(175, 80, 80)');
  });

  it('hsl(0, 37.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(0, 37.5%, 62.5%)'), 'rgb(195, 124, 124)');
  });

  it('hsla(0, 37.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 37.5%, 62.5%, 0)'),
      'rgba(195, 124, 124, 0)'
    );
  });

  it('hsla(0, 37.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 37.5%, 62.5%, 0.2)'),
      'rgba(195, 124, 124, 0.2)'
    );
  });

  it('hsla(0, 37.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(0, 37.5%, 62.5%, 1)'),
      'rgb(195, 124, 124)'
    );
  });

  it('hsl(0, 37.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(0, 37.5%, 75%)'), 'rgb(215, 167, 167)');
  });

  it('hsla(0, 37.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 37.5%, 75%, 0)'),
      'rgba(215, 167, 167, 0)'
    );
  });

  it('hsla(0, 37.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 37.5%, 75%, 0.2)'),
      'rgba(215, 167, 167, 0.2)'
    );
  });

  it('hsla(0, 37.5%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 37.5%, 75%, 1)'), 'rgb(215, 167, 167)');
  });

  it('hsl(0, 37.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(0, 37.5%, 87.5%)'), 'rgb(235, 211, 211)');
  });

  it('hsla(0, 37.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 37.5%, 87.5%, 0)'),
      'rgba(235, 211, 211, 0)'
    );
  });

  it('hsla(0, 37.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 37.5%, 87.5%, 0.2)'),
      'rgba(235, 211, 211, 0.2)'
    );
  });

  it('hsla(0, 37.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(0, 37.5%, 87.5%, 1)'),
      'rgb(235, 211, 211)'
    );
  });

  it('hsl(0, 37.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(0, 37.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(0, 37.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 37.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(0, 37.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 37.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(0, 37.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(0, 37.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(0, 50%, 0%)', () => {
    assert.strictEqual(resolve('hsl(0, 50%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(0, 50%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(0, 50%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(0, 50%, 0%, 0.2)', () => {
    assert.strictEqual(resolve('hsla(0, 50%, 0%, 0.2)'), 'rgba(0, 0, 0, 0.2)');
  });

  it('hsla(0, 50%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 50%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(0, 50%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(0, 50%, 12.5%)'), 'rgb(48, 16, 16)');
  });

  it('hsla(0, 50%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 50%, 12.5%, 0)'),
      'rgba(48, 16, 16, 0)'
    );
  });

  it('hsla(0, 50%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 50%, 12.5%, 0.2)'),
      'rgba(48, 16, 16, 0.2)'
    );
  });

  it('hsla(0, 50%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 50%, 12.5%, 1)'), 'rgb(48, 16, 16)');
  });

  it('hsl(0, 50%, 25%)', () => {
    assert.strictEqual(resolve('hsl(0, 50%, 25%)'), 'rgb(96, 32, 32)');
  });

  it('hsla(0, 50%, 25%, 0)', () => {
    assert.strictEqual(resolve('hsla(0, 50%, 25%, 0)'), 'rgba(96, 32, 32, 0)');
  });

  it('hsla(0, 50%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 50%, 25%, 0.2)'),
      'rgba(96, 32, 32, 0.2)'
    );
  });

  it('hsla(0, 50%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 50%, 25%, 1)'), 'rgb(96, 32, 32)');
  });

  it('hsl(0, 50%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(0, 50%, 37.5%)'), 'rgb(143, 48, 48)');
  });

  it('hsla(0, 50%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 50%, 37.5%, 0)'),
      'rgba(143, 48, 48, 0)'
    );
  });

  it('hsla(0, 50%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 50%, 37.5%, 0.2)'),
      'rgba(143, 48, 48, 0.2)'
    );
  });

  it('hsla(0, 50%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 50%, 37.5%, 1)'), 'rgb(143, 48, 48)');
  });

  it('hsl(0, 50%, 50%)', () => {
    assert.strictEqual(resolve('hsl(0, 50%, 50%)'), 'rgb(191, 64, 64)');
  });

  it('hsla(0, 50%, 50%, 0)', () => {
    assert.strictEqual(resolve('hsla(0, 50%, 50%, 0)'), 'rgba(191, 64, 64, 0)');
  });

  it('hsla(0, 50%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 50%, 50%, 0.2)'),
      'rgba(191, 64, 64, 0.2)'
    );
  });

  it('hsla(0, 50%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 50%, 50%, 1)'), 'rgb(191, 64, 64)');
  });

  it('hsl(0, 50%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(0, 50%, 62.5%)'), 'rgb(207, 112, 112)');
  });

  it('hsla(0, 50%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 50%, 62.5%, 0)'),
      'rgba(207, 112, 112, 0)'
    );
  });

  it('hsla(0, 50%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 50%, 62.5%, 0.2)'),
      'rgba(207, 112, 112, 0.2)'
    );
  });

  it('hsla(0, 50%, 62.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 50%, 62.5%, 1)'), 'rgb(207, 112, 112)');
  });

  it('hsl(0, 50%, 75%)', () => {
    assert.strictEqual(resolve('hsl(0, 50%, 75%)'), 'rgb(223, 159, 159)');
  });

  it('hsla(0, 50%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 50%, 75%, 0)'),
      'rgba(223, 159, 159, 0)'
    );
  });

  it('hsla(0, 50%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 50%, 75%, 0.2)'),
      'rgba(223, 159, 159, 0.2)'
    );
  });

  it('hsla(0, 50%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 50%, 75%, 1)'), 'rgb(223, 159, 159)');
  });

  it('hsl(0, 50%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(0, 50%, 87.5%)'), 'rgb(239, 207, 207)');
  });

  it('hsla(0, 50%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 50%, 87.5%, 0)'),
      'rgba(239, 207, 207, 0)'
    );
  });

  it('hsla(0, 50%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 50%, 87.5%, 0.2)'),
      'rgba(239, 207, 207, 0.2)'
    );
  });

  it('hsla(0, 50%, 87.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 50%, 87.5%, 1)'), 'rgb(239, 207, 207)');
  });

  it('hsl(0, 50%, 100%)', () => {
    assert.strictEqual(resolve('hsl(0, 50%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(0, 50%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 50%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(0, 50%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 50%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(0, 50%, 100%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 50%, 100%, 1)'), 'rgb(255, 255, 255)');
  });

  it('hsl(0, 62.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(0, 62.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(0, 62.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(0, 62.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(0, 62.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 62.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(0, 62.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 62.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(0, 62.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(0, 62.5%, 12.5%)'), 'rgb(52, 12, 12)');
  });

  it('hsla(0, 62.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 62.5%, 12.5%, 0)'),
      'rgba(52, 12, 12, 0)'
    );
  });

  it('hsla(0, 62.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 62.5%, 12.5%, 0.2)'),
      'rgba(52, 12, 12, 0.2)'
    );
  });

  it('hsla(0, 62.5%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 62.5%, 12.5%, 1)'), 'rgb(52, 12, 12)');
  });

  it('hsl(0, 62.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(0, 62.5%, 25%)'), 'rgb(104, 24, 24)');
  });

  it('hsla(0, 62.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 62.5%, 25%, 0)'),
      'rgba(104, 24, 24, 0)'
    );
  });

  it('hsla(0, 62.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 62.5%, 25%, 0.2)'),
      'rgba(104, 24, 24, 0.2)'
    );
  });

  it('hsla(0, 62.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 62.5%, 25%, 1)'), 'rgb(104, 24, 24)');
  });

  it('hsl(0, 62.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(0, 62.5%, 37.5%)'), 'rgb(155, 36, 36)');
  });

  it('hsla(0, 62.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 62.5%, 37.5%, 0)'),
      'rgba(155, 36, 36, 0)'
    );
  });

  it('hsla(0, 62.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 62.5%, 37.5%, 0.2)'),
      'rgba(155, 36, 36, 0.2)'
    );
  });

  it('hsla(0, 62.5%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 62.5%, 37.5%, 1)'), 'rgb(155, 36, 36)');
  });

  it('hsl(0, 62.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(0, 62.5%, 50%)'), 'rgb(207, 48, 48)');
  });

  it('hsla(0, 62.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 62.5%, 50%, 0)'),
      'rgba(207, 48, 48, 0)'
    );
  });

  it('hsla(0, 62.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 62.5%, 50%, 0.2)'),
      'rgba(207, 48, 48, 0.2)'
    );
  });

  it('hsla(0, 62.5%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 62.5%, 50%, 1)'), 'rgb(207, 48, 48)');
  });

  it('hsl(0, 62.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(0, 62.5%, 62.5%)'), 'rgb(219, 100, 100)');
  });

  it('hsla(0, 62.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 62.5%, 62.5%, 0)'),
      'rgba(219, 100, 100, 0)'
    );
  });

  it('hsla(0, 62.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 62.5%, 62.5%, 0.2)'),
      'rgba(219, 100, 100, 0.2)'
    );
  });

  it('hsla(0, 62.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(0, 62.5%, 62.5%, 1)'),
      'rgb(219, 100, 100)'
    );
  });

  it('hsl(0, 62.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(0, 62.5%, 75%)'), 'rgb(231, 151, 151)');
  });

  it('hsla(0, 62.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 62.5%, 75%, 0)'),
      'rgba(231, 151, 151, 0)'
    );
  });

  it('hsla(0, 62.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 62.5%, 75%, 0.2)'),
      'rgba(231, 151, 151, 0.2)'
    );
  });

  it('hsla(0, 62.5%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 62.5%, 75%, 1)'), 'rgb(231, 151, 151)');
  });

  it('hsl(0, 62.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(0, 62.5%, 87.5%)'), 'rgb(243, 203, 203)');
  });

  it('hsla(0, 62.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 62.5%, 87.5%, 0)'),
      'rgba(243, 203, 203, 0)'
    );
  });

  it('hsla(0, 62.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 62.5%, 87.5%, 0.2)'),
      'rgba(243, 203, 203, 0.2)'
    );
  });

  it('hsla(0, 62.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(0, 62.5%, 87.5%, 1)'),
      'rgb(243, 203, 203)'
    );
  });

  it('hsl(0, 62.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(0, 62.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(0, 62.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 62.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(0, 62.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 62.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(0, 62.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(0, 62.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(0, 75%, 0%)', () => {
    assert.strictEqual(resolve('hsl(0, 75%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(0, 75%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(0, 75%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(0, 75%, 0%, 0.2)', () => {
    assert.strictEqual(resolve('hsla(0, 75%, 0%, 0.2)'), 'rgba(0, 0, 0, 0.2)');
  });

  it('hsla(0, 75%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 75%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(0, 75%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(0, 75%, 12.5%)'), 'rgb(56, 8, 8)');
  });

  it('hsla(0, 75%, 12.5%, 0)', () => {
    assert.strictEqual(resolve('hsla(0, 75%, 12.5%, 0)'), 'rgba(56, 8, 8, 0)');
  });

  it('hsla(0, 75%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 75%, 12.5%, 0.2)'),
      'rgba(56, 8, 8, 0.2)'
    );
  });

  it('hsla(0, 75%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 75%, 12.5%, 1)'), 'rgb(56, 8, 8)');
  });

  it('hsl(0, 75%, 25%)', () => {
    assert.strictEqual(resolve('hsl(0, 75%, 25%)'), 'rgb(112, 16, 16)');
  });

  it('hsla(0, 75%, 25%, 0)', () => {
    assert.strictEqual(resolve('hsla(0, 75%, 25%, 0)'), 'rgba(112, 16, 16, 0)');
  });

  it('hsla(0, 75%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 75%, 25%, 0.2)'),
      'rgba(112, 16, 16, 0.2)'
    );
  });

  it('hsla(0, 75%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 75%, 25%, 1)'), 'rgb(112, 16, 16)');
  });

  it('hsl(0, 75%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(0, 75%, 37.5%)'), 'rgb(167, 24, 24)');
  });

  it('hsla(0, 75%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 75%, 37.5%, 0)'),
      'rgba(167, 24, 24, 0)'
    );
  });

  it('hsla(0, 75%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 75%, 37.5%, 0.2)'),
      'rgba(167, 24, 24, 0.2)'
    );
  });

  it('hsla(0, 75%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 75%, 37.5%, 1)'), 'rgb(167, 24, 24)');
  });

  it('hsl(0, 75%, 50%)', () => {
    assert.strictEqual(resolve('hsl(0, 75%, 50%)'), 'rgb(223, 32, 32)');
  });

  it('hsla(0, 75%, 50%, 0)', () => {
    assert.strictEqual(resolve('hsla(0, 75%, 50%, 0)'), 'rgba(223, 32, 32, 0)');
  });

  it('hsla(0, 75%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 75%, 50%, 0.2)'),
      'rgba(223, 32, 32, 0.2)'
    );
  });

  it('hsla(0, 75%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 75%, 50%, 1)'), 'rgb(223, 32, 32)');
  });

  it('hsl(0, 75%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(0, 75%, 62.5%)'), 'rgb(231, 88, 88)');
  });

  it('hsla(0, 75%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 75%, 62.5%, 0)'),
      'rgba(231, 88, 88, 0)'
    );
  });

  it('hsla(0, 75%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 75%, 62.5%, 0.2)'),
      'rgba(231, 88, 88, 0.2)'
    );
  });

  it('hsla(0, 75%, 62.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 75%, 62.5%, 1)'), 'rgb(231, 88, 88)');
  });

  it('hsl(0, 75%, 75%)', () => {
    assert.strictEqual(resolve('hsl(0, 75%, 75%)'), 'rgb(239, 143, 143)');
  });

  it('hsla(0, 75%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 75%, 75%, 0)'),
      'rgba(239, 143, 143, 0)'
    );
  });

  it('hsla(0, 75%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 75%, 75%, 0.2)'),
      'rgba(239, 143, 143, 0.2)'
    );
  });

  it('hsla(0, 75%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 75%, 75%, 1)'), 'rgb(239, 143, 143)');
  });

  it('hsl(0, 75%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(0, 75%, 87.5%)'), 'rgb(247, 199, 199)');
  });

  it('hsla(0, 75%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 75%, 87.5%, 0)'),
      'rgba(247, 199, 199, 0)'
    );
  });

  it('hsla(0, 75%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 75%, 87.5%, 0.2)'),
      'rgba(247, 199, 199, 0.2)'
    );
  });

  it('hsla(0, 75%, 87.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 75%, 87.5%, 1)'), 'rgb(247, 199, 199)');
  });

  it('hsl(0, 75%, 100%)', () => {
    assert.strictEqual(resolve('hsl(0, 75%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(0, 75%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 75%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(0, 75%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 75%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(0, 75%, 100%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 75%, 100%, 1)'), 'rgb(255, 255, 255)');
  });

  it('hsl(0, 87.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(0, 87.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(0, 87.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(0, 87.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(0, 87.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 87.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(0, 87.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 87.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(0, 87.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(0, 87.5%, 12.5%)'), 'rgb(60, 4, 4)');
  });

  it('hsla(0, 87.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 87.5%, 12.5%, 0)'),
      'rgba(60, 4, 4, 0)'
    );
  });

  it('hsla(0, 87.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 87.5%, 12.5%, 0.2)'),
      'rgba(60, 4, 4, 0.2)'
    );
  });

  it('hsla(0, 87.5%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 87.5%, 12.5%, 1)'), 'rgb(60, 4, 4)');
  });

  it('hsl(0, 87.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(0, 87.5%, 25%)'), 'rgb(120, 8, 8)');
  });

  it('hsla(0, 87.5%, 25%, 0)', () => {
    assert.strictEqual(resolve('hsla(0, 87.5%, 25%, 0)'), 'rgba(120, 8, 8, 0)');
  });

  it('hsla(0, 87.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 87.5%, 25%, 0.2)'),
      'rgba(120, 8, 8, 0.2)'
    );
  });

  it('hsla(0, 87.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 87.5%, 25%, 1)'), 'rgb(120, 8, 8)');
  });

  it('hsl(0, 87.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(0, 87.5%, 37.5%)'), 'rgb(179, 12, 12)');
  });

  it('hsla(0, 87.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 87.5%, 37.5%, 0)'),
      'rgba(179, 12, 12, 0)'
    );
  });

  it('hsla(0, 87.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 87.5%, 37.5%, 0.2)'),
      'rgba(179, 12, 12, 0.2)'
    );
  });

  it('hsla(0, 87.5%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 87.5%, 37.5%, 1)'), 'rgb(179, 12, 12)');
  });

  it('hsl(0, 87.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(0, 87.5%, 50%)'), 'rgb(239, 16, 16)');
  });

  it('hsla(0, 87.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 87.5%, 50%, 0)'),
      'rgba(239, 16, 16, 0)'
    );
  });

  it('hsla(0, 87.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 87.5%, 50%, 0.2)'),
      'rgba(239, 16, 16, 0.2)'
    );
  });

  it('hsla(0, 87.5%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 87.5%, 50%, 1)'), 'rgb(239, 16, 16)');
  });

  it('hsl(0, 87.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(0, 87.5%, 62.5%)'), 'rgb(243, 76, 76)');
  });

  it('hsla(0, 87.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 87.5%, 62.5%, 0)'),
      'rgba(243, 76, 76, 0)'
    );
  });

  it('hsla(0, 87.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 87.5%, 62.5%, 0.2)'),
      'rgba(243, 76, 76, 0.2)'
    );
  });

  it('hsla(0, 87.5%, 62.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 87.5%, 62.5%, 1)'), 'rgb(243, 76, 76)');
  });

  it('hsl(0, 87.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(0, 87.5%, 75%)'), 'rgb(247, 135, 135)');
  });

  it('hsla(0, 87.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 87.5%, 75%, 0)'),
      'rgba(247, 135, 135, 0)'
    );
  });

  it('hsla(0, 87.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 87.5%, 75%, 0.2)'),
      'rgba(247, 135, 135, 0.2)'
    );
  });

  it('hsla(0, 87.5%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 87.5%, 75%, 1)'), 'rgb(247, 135, 135)');
  });

  it('hsl(0, 87.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(0, 87.5%, 87.5%)'), 'rgb(251, 195, 195)');
  });

  it('hsla(0, 87.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 87.5%, 87.5%, 0)'),
      'rgba(251, 195, 195, 0)'
    );
  });

  it('hsla(0, 87.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 87.5%, 87.5%, 0.2)'),
      'rgba(251, 195, 195, 0.2)'
    );
  });

  it('hsla(0, 87.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(0, 87.5%, 87.5%, 1)'),
      'rgb(251, 195, 195)'
    );
  });

  it('hsl(0, 87.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(0, 87.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(0, 87.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 87.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(0, 87.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 87.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(0, 87.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(0, 87.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(0, 100%, 0%)', () => {
    assert.strictEqual(resolve('hsl(0, 100%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(0, 100%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(0, 100%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(0, 100%, 0%, 0.2)', () => {
    assert.strictEqual(resolve('hsla(0, 100%, 0%, 0.2)'), 'rgba(0, 0, 0, 0.2)');
  });

  it('hsla(0, 100%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 100%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(0, 100%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(0, 100%, 12.5%)'), 'rgb(64, 0, 0)');
  });

  it('hsla(0, 100%, 12.5%, 0)', () => {
    assert.strictEqual(resolve('hsla(0, 100%, 12.5%, 0)'), 'rgba(64, 0, 0, 0)');
  });

  it('hsla(0, 100%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 100%, 12.5%, 0.2)'),
      'rgba(64, 0, 0, 0.2)'
    );
  });

  it('hsla(0, 100%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 100%, 12.5%, 1)'), 'rgb(64, 0, 0)');
  });

  it('hsl(0, 100%, 25%)', () => {
    assert.strictEqual(resolve('hsl(0, 100%, 25%)'), 'rgb(128, 0, 0)');
  });

  it('hsla(0, 100%, 25%, 0)', () => {
    assert.strictEqual(resolve('hsla(0, 100%, 25%, 0)'), 'rgba(128, 0, 0, 0)');
  });

  it('hsla(0, 100%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 100%, 25%, 0.2)'),
      'rgba(128, 0, 0, 0.2)'
    );
  });

  it('hsla(0, 100%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 100%, 25%, 1)'), 'rgb(128, 0, 0)');
  });

  it('hsl(0, 100%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(0, 100%, 37.5%)'), 'rgb(191, 0, 0)');
  });

  it('hsla(0, 100%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 100%, 37.5%, 0)'),
      'rgba(191, 0, 0, 0)'
    );
  });

  it('hsla(0, 100%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 100%, 37.5%, 0.2)'),
      'rgba(191, 0, 0, 0.2)'
    );
  });

  it('hsla(0, 100%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 100%, 37.5%, 1)'), 'rgb(191, 0, 0)');
  });

  it('hsl(0, 100%, 50%)', () => {
    assert.strictEqual(resolve('hsl(0, 100%, 50%)'), 'rgb(255, 0, 0)');
  });

  it('hsla(0, 100%, 50%, 0)', () => {
    assert.strictEqual(resolve('hsla(0, 100%, 50%, 0)'), 'rgba(255, 0, 0, 0)');
  });

  it('hsla(0, 100%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 100%, 50%, 0.2)'),
      'rgba(255, 0, 0, 0.2)'
    );
  });

  it('hsla(0, 100%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 100%, 50%, 1)'), 'rgb(255, 0, 0)');
  });

  it('hsl(0, 100%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(0, 100%, 62.5%)'), 'rgb(255, 64, 64)');
  });

  it('hsla(0, 100%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 100%, 62.5%, 0)'),
      'rgba(255, 64, 64, 0)'
    );
  });

  it('hsla(0, 100%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 100%, 62.5%, 0.2)'),
      'rgba(255, 64, 64, 0.2)'
    );
  });

  it('hsla(0, 100%, 62.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 100%, 62.5%, 1)'), 'rgb(255, 64, 64)');
  });

  it('hsl(0, 100%, 75%)', () => {
    assert.strictEqual(resolve('hsl(0, 100%, 75%)'), 'rgb(255, 128, 128)');
  });

  it('hsla(0, 100%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 100%, 75%, 0)'),
      'rgba(255, 128, 128, 0)'
    );
  });

  it('hsla(0, 100%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 100%, 75%, 0.2)'),
      'rgba(255, 128, 128, 0.2)'
    );
  });

  it('hsla(0, 100%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 100%, 75%, 1)'), 'rgb(255, 128, 128)');
  });

  it('hsl(0, 100%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(0, 100%, 87.5%)'), 'rgb(255, 191, 191)');
  });

  it('hsla(0, 100%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 100%, 87.5%, 0)'),
      'rgba(255, 191, 191, 0)'
    );
  });

  it('hsla(0, 100%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 100%, 87.5%, 0.2)'),
      'rgba(255, 191, 191, 0.2)'
    );
  });

  it('hsla(0, 100%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(0, 100%, 87.5%, 1)'),
      'rgb(255, 191, 191)'
    );
  });

  it('hsl(0, 100%, 100%)', () => {
    assert.strictEqual(resolve('hsl(0, 100%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(0, 100%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(0, 100%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(0, 100%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(0, 100%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(0, 100%, 100%, 1)', () => {
    assert.strictEqual(resolve('hsla(0, 100%, 100%, 1)'), 'rgb(255, 255, 255)');
  });

  it('hsl(30, 0%, 0%)', () => {
    assert.strictEqual(resolve('hsl(30, 0%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(30, 0%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(30, 0%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(30, 0%, 0%, 0.2)', () => {
    assert.strictEqual(resolve('hsla(30, 0%, 0%, 0.2)'), 'rgba(0, 0, 0, 0.2)');
  });

  it('hsla(30, 0%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 0%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(30, 0%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(30, 0%, 12.5%)'), 'rgb(32, 32, 32)');
  });

  it('hsla(30, 0%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 0%, 12.5%, 0)'),
      'rgba(32, 32, 32, 0)'
    );
  });

  it('hsla(30, 0%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 0%, 12.5%, 0.2)'),
      'rgba(32, 32, 32, 0.2)'
    );
  });

  it('hsla(30, 0%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 0%, 12.5%, 1)'), 'rgb(32, 32, 32)');
  });

  it('hsl(30, 0%, 25%)', () => {
    assert.strictEqual(resolve('hsl(30, 0%, 25%)'), 'rgb(64, 64, 64)');
  });

  it('hsla(30, 0%, 25%, 0)', () => {
    assert.strictEqual(resolve('hsla(30, 0%, 25%, 0)'), 'rgba(64, 64, 64, 0)');
  });

  it('hsla(30, 0%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 0%, 25%, 0.2)'),
      'rgba(64, 64, 64, 0.2)'
    );
  });

  it('hsla(30, 0%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 0%, 25%, 1)'), 'rgb(64, 64, 64)');
  });

  it('hsl(30, 0%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(30, 0%, 37.5%)'), 'rgb(96, 96, 96)');
  });

  it('hsla(30, 0%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 0%, 37.5%, 0)'),
      'rgba(96, 96, 96, 0)'
    );
  });

  it('hsla(30, 0%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 0%, 37.5%, 0.2)'),
      'rgba(96, 96, 96, 0.2)'
    );
  });

  it('hsla(30, 0%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 0%, 37.5%, 1)'), 'rgb(96, 96, 96)');
  });

  it('hsl(30, 0%, 50%)', () => {
    assert.strictEqual(resolve('hsl(30, 0%, 50%)'), 'rgb(128, 128, 128)');
  });

  it('hsla(30, 0%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 0%, 50%, 0)'),
      'rgba(128, 128, 128, 0)'
    );
  });

  it('hsla(30, 0%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 0%, 50%, 0.2)'),
      'rgba(128, 128, 128, 0.2)'
    );
  });

  it('hsla(30, 0%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 0%, 50%, 1)'), 'rgb(128, 128, 128)');
  });

  it('hsl(30, 0%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(30, 0%, 62.5%)'), 'rgb(159, 159, 159)');
  });

  it('hsla(30, 0%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 0%, 62.5%, 0)'),
      'rgba(159, 159, 159, 0)'
    );
  });

  it('hsla(30, 0%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 0%, 62.5%, 0.2)'),
      'rgba(159, 159, 159, 0.2)'
    );
  });

  it('hsla(30, 0%, 62.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 0%, 62.5%, 1)'), 'rgb(159, 159, 159)');
  });

  it('hsl(30, 0%, 75%)', () => {
    assert.strictEqual(resolve('hsl(30, 0%, 75%)'), 'rgb(191, 191, 191)');
  });

  it('hsla(30, 0%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 0%, 75%, 0)'),
      'rgba(191, 191, 191, 0)'
    );
  });

  it('hsla(30, 0%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 0%, 75%, 0.2)'),
      'rgba(191, 191, 191, 0.2)'
    );
  });

  it('hsla(30, 0%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 0%, 75%, 1)'), 'rgb(191, 191, 191)');
  });

  it('hsl(30, 0%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(30, 0%, 87.5%)'), 'rgb(223, 223, 223)');
  });

  it('hsla(30, 0%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 0%, 87.5%, 0)'),
      'rgba(223, 223, 223, 0)'
    );
  });

  it('hsla(30, 0%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 0%, 87.5%, 0.2)'),
      'rgba(223, 223, 223, 0.2)'
    );
  });

  it('hsla(30, 0%, 87.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 0%, 87.5%, 1)'), 'rgb(223, 223, 223)');
  });

  it('hsl(30, 0%, 100%)', () => {
    assert.strictEqual(resolve('hsl(30, 0%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(30, 0%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 0%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(30, 0%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 0%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(30, 0%, 100%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 0%, 100%, 1)'), 'rgb(255, 255, 255)');
  });

  it('hsl(30, 12.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(30, 12.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(30, 12.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(30, 12.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(30, 12.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 12.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(30, 12.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 12.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(30, 12.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(30, 12.5%, 12.5%)'), 'rgb(36, 32, 28)');
  });

  it('hsla(30, 12.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 12.5%, 12.5%, 0)'),
      'rgba(36, 32, 28, 0)'
    );
  });

  it('hsla(30, 12.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 12.5%, 12.5%, 0.2)'),
      'rgba(36, 32, 28, 0.2)'
    );
  });

  it('hsla(30, 12.5%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 12.5%, 12.5%, 1)'), 'rgb(36, 32, 28)');
  });

  it('hsl(30, 12.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(30, 12.5%, 25%)'), 'rgb(72, 64, 56)');
  });

  it('hsla(30, 12.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 12.5%, 25%, 0)'),
      'rgba(72, 64, 56, 0)'
    );
  });

  it('hsla(30, 12.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 12.5%, 25%, 0.2)'),
      'rgba(72, 64, 56, 0.2)'
    );
  });

  it('hsla(30, 12.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 12.5%, 25%, 1)'), 'rgb(72, 64, 56)');
  });

  it('hsl(30, 12.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(30, 12.5%, 37.5%)'), 'rgb(108, 96, 84)');
  });

  it('hsla(30, 12.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 12.5%, 37.5%, 0)'),
      'rgba(108, 96, 84, 0)'
    );
  });

  it('hsla(30, 12.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 12.5%, 37.5%, 0.2)'),
      'rgba(108, 96, 84, 0.2)'
    );
  });

  it('hsla(30, 12.5%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(30, 12.5%, 37.5%, 1)'),
      'rgb(108, 96, 84)'
    );
  });

  it('hsl(30, 12.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(30, 12.5%, 50%)'), 'rgb(143, 128, 112)');
  });

  it('hsla(30, 12.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 12.5%, 50%, 0)'),
      'rgba(143, 128, 112, 0)'
    );
  });

  it('hsla(30, 12.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 12.5%, 50%, 0.2)'),
      'rgba(143, 128, 112, 0.2)'
    );
  });

  it('hsla(30, 12.5%, 50%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(30, 12.5%, 50%, 1)'),
      'rgb(143, 128, 112)'
    );
  });

  it('hsl(30, 12.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(30, 12.5%, 62.5%)'), 'rgb(171, 159, 147)');
  });

  it('hsla(30, 12.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 12.5%, 62.5%, 0)'),
      'rgba(171, 159, 147, 0)'
    );
  });

  it('hsla(30, 12.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 12.5%, 62.5%, 0.2)'),
      'rgba(171, 159, 147, 0.2)'
    );
  });

  it('hsla(30, 12.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(30, 12.5%, 62.5%, 1)'),
      'rgb(171, 159, 147)'
    );
  });

  it('hsl(30, 12.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(30, 12.5%, 75%)'), 'rgb(199, 191, 183)');
  });

  it('hsla(30, 12.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 12.5%, 75%, 0)'),
      'rgba(199, 191, 183, 0)'
    );
  });

  it('hsla(30, 12.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 12.5%, 75%, 0.2)'),
      'rgba(199, 191, 183, 0.2)'
    );
  });

  it('hsla(30, 12.5%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(30, 12.5%, 75%, 1)'),
      'rgb(199, 191, 183)'
    );
  });

  it('hsl(30, 12.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(30, 12.5%, 87.5%)'), 'rgb(227, 223, 219)');
  });

  it('hsla(30, 12.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 12.5%, 87.5%, 0)'),
      'rgba(227, 223, 219, 0)'
    );
  });

  it('hsla(30, 12.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 12.5%, 87.5%, 0.2)'),
      'rgba(227, 223, 219, 0.2)'
    );
  });

  it('hsla(30, 12.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(30, 12.5%, 87.5%, 1)'),
      'rgb(227, 223, 219)'
    );
  });

  it('hsl(30, 12.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(30, 12.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(30, 12.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 12.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(30, 12.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 12.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(30, 12.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(30, 12.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(30, 25%, 0%)', () => {
    assert.strictEqual(resolve('hsl(30, 25%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(30, 25%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(30, 25%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(30, 25%, 0%, 0.2)', () => {
    assert.strictEqual(resolve('hsla(30, 25%, 0%, 0.2)'), 'rgba(0, 0, 0, 0.2)');
  });

  it('hsla(30, 25%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 25%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(30, 25%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(30, 25%, 12.5%)'), 'rgb(40, 32, 24)');
  });

  it('hsla(30, 25%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 25%, 12.5%, 0)'),
      'rgba(40, 32, 24, 0)'
    );
  });

  it('hsla(30, 25%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 25%, 12.5%, 0.2)'),
      'rgba(40, 32, 24, 0.2)'
    );
  });

  it('hsla(30, 25%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 25%, 12.5%, 1)'), 'rgb(40, 32, 24)');
  });

  it('hsl(30, 25%, 25%)', () => {
    assert.strictEqual(resolve('hsl(30, 25%, 25%)'), 'rgb(80, 64, 48)');
  });

  it('hsla(30, 25%, 25%, 0)', () => {
    assert.strictEqual(resolve('hsla(30, 25%, 25%, 0)'), 'rgba(80, 64, 48, 0)');
  });

  it('hsla(30, 25%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 25%, 25%, 0.2)'),
      'rgba(80, 64, 48, 0.2)'
    );
  });

  it('hsla(30, 25%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 25%, 25%, 1)'), 'rgb(80, 64, 48)');
  });

  it('hsl(30, 25%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(30, 25%, 37.5%)'), 'rgb(120, 96, 72)');
  });

  it('hsla(30, 25%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 25%, 37.5%, 0)'),
      'rgba(120, 96, 72, 0)'
    );
  });

  it('hsla(30, 25%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 25%, 37.5%, 0.2)'),
      'rgba(120, 96, 72, 0.2)'
    );
  });

  it('hsla(30, 25%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 25%, 37.5%, 1)'), 'rgb(120, 96, 72)');
  });

  it('hsl(30, 25%, 50%)', () => {
    assert.strictEqual(resolve('hsl(30, 25%, 50%)'), 'rgb(159, 128, 96)');
  });

  it('hsla(30, 25%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 25%, 50%, 0)'),
      'rgba(159, 128, 96, 0)'
    );
  });

  it('hsla(30, 25%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 25%, 50%, 0.2)'),
      'rgba(159, 128, 96, 0.2)'
    );
  });

  it('hsla(30, 25%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 25%, 50%, 1)'), 'rgb(159, 128, 96)');
  });

  it('hsl(30, 25%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(30, 25%, 62.5%)'), 'rgb(183, 159, 135)');
  });

  it('hsla(30, 25%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 25%, 62.5%, 0)'),
      'rgba(183, 159, 135, 0)'
    );
  });

  it('hsla(30, 25%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 25%, 62.5%, 0.2)'),
      'rgba(183, 159, 135, 0.2)'
    );
  });

  it('hsla(30, 25%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(30, 25%, 62.5%, 1)'),
      'rgb(183, 159, 135)'
    );
  });

  it('hsl(30, 25%, 75%)', () => {
    assert.strictEqual(resolve('hsl(30, 25%, 75%)'), 'rgb(207, 191, 175)');
  });

  it('hsla(30, 25%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 25%, 75%, 0)'),
      'rgba(207, 191, 175, 0)'
    );
  });

  it('hsla(30, 25%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 25%, 75%, 0.2)'),
      'rgba(207, 191, 175, 0.2)'
    );
  });

  it('hsla(30, 25%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 25%, 75%, 1)'), 'rgb(207, 191, 175)');
  });

  it('hsl(30, 25%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(30, 25%, 87.5%)'), 'rgb(231, 223, 215)');
  });

  it('hsla(30, 25%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 25%, 87.5%, 0)'),
      'rgba(231, 223, 215, 0)'
    );
  });

  it('hsla(30, 25%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 25%, 87.5%, 0.2)'),
      'rgba(231, 223, 215, 0.2)'
    );
  });

  it('hsla(30, 25%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(30, 25%, 87.5%, 1)'),
      'rgb(231, 223, 215)'
    );
  });

  it('hsl(30, 25%, 100%)', () => {
    assert.strictEqual(resolve('hsl(30, 25%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(30, 25%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 25%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(30, 25%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 25%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(30, 25%, 100%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 25%, 100%, 1)'), 'rgb(255, 255, 255)');
  });

  it('hsl(30, 37.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(30, 37.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(30, 37.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(30, 37.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(30, 37.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 37.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(30, 37.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 37.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(30, 37.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(30, 37.5%, 12.5%)'), 'rgb(44, 32, 20)');
  });

  it('hsla(30, 37.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 37.5%, 12.5%, 0)'),
      'rgba(44, 32, 20, 0)'
    );
  });

  it('hsla(30, 37.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 37.5%, 12.5%, 0.2)'),
      'rgba(44, 32, 20, 0.2)'
    );
  });

  it('hsla(30, 37.5%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 37.5%, 12.5%, 1)'), 'rgb(44, 32, 20)');
  });

  it('hsl(30, 37.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(30, 37.5%, 25%)'), 'rgb(88, 64, 40)');
  });

  it('hsla(30, 37.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 37.5%, 25%, 0)'),
      'rgba(88, 64, 40, 0)'
    );
  });

  it('hsla(30, 37.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 37.5%, 25%, 0.2)'),
      'rgba(88, 64, 40, 0.2)'
    );
  });

  it('hsla(30, 37.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 37.5%, 25%, 1)'), 'rgb(88, 64, 40)');
  });

  it('hsl(30, 37.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(30, 37.5%, 37.5%)'), 'rgb(131, 96, 60)');
  });

  it('hsla(30, 37.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 37.5%, 37.5%, 0)'),
      'rgba(131, 96, 60, 0)'
    );
  });

  it('hsla(30, 37.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 37.5%, 37.5%, 0.2)'),
      'rgba(131, 96, 60, 0.2)'
    );
  });

  it('hsla(30, 37.5%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(30, 37.5%, 37.5%, 1)'),
      'rgb(131, 96, 60)'
    );
  });

  it('hsl(30, 37.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(30, 37.5%, 50%)'), 'rgb(175, 128, 80)');
  });

  it('hsla(30, 37.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 37.5%, 50%, 0)'),
      'rgba(175, 128, 80, 0)'
    );
  });

  it('hsla(30, 37.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 37.5%, 50%, 0.2)'),
      'rgba(175, 128, 80, 0.2)'
    );
  });

  it('hsla(30, 37.5%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 37.5%, 50%, 1)'), 'rgb(175, 128, 80)');
  });

  it('hsl(30, 37.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(30, 37.5%, 62.5%)'), 'rgb(195, 159, 124)');
  });

  it('hsla(30, 37.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 37.5%, 62.5%, 0)'),
      'rgba(195, 159, 124, 0)'
    );
  });

  it('hsla(30, 37.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 37.5%, 62.5%, 0.2)'),
      'rgba(195, 159, 124, 0.2)'
    );
  });

  it('hsla(30, 37.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(30, 37.5%, 62.5%, 1)'),
      'rgb(195, 159, 124)'
    );
  });

  it('hsl(30, 37.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(30, 37.5%, 75%)'), 'rgb(215, 191, 167)');
  });

  it('hsla(30, 37.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 37.5%, 75%, 0)'),
      'rgba(215, 191, 167, 0)'
    );
  });

  it('hsla(30, 37.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 37.5%, 75%, 0.2)'),
      'rgba(215, 191, 167, 0.2)'
    );
  });

  it('hsla(30, 37.5%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(30, 37.5%, 75%, 1)'),
      'rgb(215, 191, 167)'
    );
  });

  it('hsl(30, 37.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(30, 37.5%, 87.5%)'), 'rgb(235, 223, 211)');
  });

  it('hsla(30, 37.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 37.5%, 87.5%, 0)'),
      'rgba(235, 223, 211, 0)'
    );
  });

  it('hsla(30, 37.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 37.5%, 87.5%, 0.2)'),
      'rgba(235, 223, 211, 0.2)'
    );
  });

  it('hsla(30, 37.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(30, 37.5%, 87.5%, 1)'),
      'rgb(235, 223, 211)'
    );
  });

  it('hsl(30, 37.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(30, 37.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(30, 37.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 37.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(30, 37.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 37.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(30, 37.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(30, 37.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(30, 50%, 0%)', () => {
    assert.strictEqual(resolve('hsl(30, 50%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(30, 50%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(30, 50%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(30, 50%, 0%, 0.2)', () => {
    assert.strictEqual(resolve('hsla(30, 50%, 0%, 0.2)'), 'rgba(0, 0, 0, 0.2)');
  });

  it('hsla(30, 50%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 50%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(30, 50%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(30, 50%, 12.5%)'), 'rgb(48, 32, 16)');
  });

  it('hsla(30, 50%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 50%, 12.5%, 0)'),
      'rgba(48, 32, 16, 0)'
    );
  });

  it('hsla(30, 50%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 50%, 12.5%, 0.2)'),
      'rgba(48, 32, 16, 0.2)'
    );
  });

  it('hsla(30, 50%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 50%, 12.5%, 1)'), 'rgb(48, 32, 16)');
  });

  it('hsl(30, 50%, 25%)', () => {
    assert.strictEqual(resolve('hsl(30, 50%, 25%)'), 'rgb(96, 64, 32)');
  });

  it('hsla(30, 50%, 25%, 0)', () => {
    assert.strictEqual(resolve('hsla(30, 50%, 25%, 0)'), 'rgba(96, 64, 32, 0)');
  });

  it('hsla(30, 50%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 50%, 25%, 0.2)'),
      'rgba(96, 64, 32, 0.2)'
    );
  });

  it('hsla(30, 50%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 50%, 25%, 1)'), 'rgb(96, 64, 32)');
  });

  it('hsl(30, 50%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(30, 50%, 37.5%)'), 'rgb(143, 96, 48)');
  });

  it('hsla(30, 50%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 50%, 37.5%, 0)'),
      'rgba(143, 96, 48, 0)'
    );
  });

  it('hsla(30, 50%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 50%, 37.5%, 0.2)'),
      'rgba(143, 96, 48, 0.2)'
    );
  });

  it('hsla(30, 50%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 50%, 37.5%, 1)'), 'rgb(143, 96, 48)');
  });

  it('hsl(30, 50%, 50%)', () => {
    assert.strictEqual(resolve('hsl(30, 50%, 50%)'), 'rgb(191, 128, 64)');
  });

  it('hsla(30, 50%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 50%, 50%, 0)'),
      'rgba(191, 128, 64, 0)'
    );
  });

  it('hsla(30, 50%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 50%, 50%, 0.2)'),
      'rgba(191, 128, 64, 0.2)'
    );
  });

  it('hsla(30, 50%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 50%, 50%, 1)'), 'rgb(191, 128, 64)');
  });

  it('hsl(30, 50%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(30, 50%, 62.5%)'), 'rgb(207, 159, 112)');
  });

  it('hsla(30, 50%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 50%, 62.5%, 0)'),
      'rgba(207, 159, 112, 0)'
    );
  });

  it('hsla(30, 50%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 50%, 62.5%, 0.2)'),
      'rgba(207, 159, 112, 0.2)'
    );
  });

  it('hsla(30, 50%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(30, 50%, 62.5%, 1)'),
      'rgb(207, 159, 112)'
    );
  });

  it('hsl(30, 50%, 75%)', () => {
    assert.strictEqual(resolve('hsl(30, 50%, 75%)'), 'rgb(223, 191, 159)');
  });

  it('hsla(30, 50%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 50%, 75%, 0)'),
      'rgba(223, 191, 159, 0)'
    );
  });

  it('hsla(30, 50%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 50%, 75%, 0.2)'),
      'rgba(223, 191, 159, 0.2)'
    );
  });

  it('hsla(30, 50%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 50%, 75%, 1)'), 'rgb(223, 191, 159)');
  });

  it('hsl(30, 50%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(30, 50%, 87.5%)'), 'rgb(239, 223, 207)');
  });

  it('hsla(30, 50%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 50%, 87.5%, 0)'),
      'rgba(239, 223, 207, 0)'
    );
  });

  it('hsla(30, 50%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 50%, 87.5%, 0.2)'),
      'rgba(239, 223, 207, 0.2)'
    );
  });

  it('hsla(30, 50%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(30, 50%, 87.5%, 1)'),
      'rgb(239, 223, 207)'
    );
  });

  it('hsl(30, 50%, 100%)', () => {
    assert.strictEqual(resolve('hsl(30, 50%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(30, 50%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 50%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(30, 50%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 50%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(30, 50%, 100%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 50%, 100%, 1)'), 'rgb(255, 255, 255)');
  });

  it('hsl(30, 62.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(30, 62.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(30, 62.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(30, 62.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(30, 62.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 62.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(30, 62.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 62.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(30, 62.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(30, 62.5%, 12.5%)'), 'rgb(52, 32, 12)');
  });

  it('hsla(30, 62.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 62.5%, 12.5%, 0)'),
      'rgba(52, 32, 12, 0)'
    );
  });

  it('hsla(30, 62.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 62.5%, 12.5%, 0.2)'),
      'rgba(52, 32, 12, 0.2)'
    );
  });

  it('hsla(30, 62.5%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 62.5%, 12.5%, 1)'), 'rgb(52, 32, 12)');
  });

  it('hsl(30, 62.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(30, 62.5%, 25%)'), 'rgb(104, 64, 24)');
  });

  it('hsla(30, 62.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 62.5%, 25%, 0)'),
      'rgba(104, 64, 24, 0)'
    );
  });

  it('hsla(30, 62.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 62.5%, 25%, 0.2)'),
      'rgba(104, 64, 24, 0.2)'
    );
  });

  it('hsla(30, 62.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 62.5%, 25%, 1)'), 'rgb(104, 64, 24)');
  });

  it('hsl(30, 62.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(30, 62.5%, 37.5%)'), 'rgb(155, 96, 36)');
  });

  it('hsla(30, 62.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 62.5%, 37.5%, 0)'),
      'rgba(155, 96, 36, 0)'
    );
  });

  it('hsla(30, 62.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 62.5%, 37.5%, 0.2)'),
      'rgba(155, 96, 36, 0.2)'
    );
  });

  it('hsla(30, 62.5%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(30, 62.5%, 37.5%, 1)'),
      'rgb(155, 96, 36)'
    );
  });

  it('hsl(30, 62.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(30, 62.5%, 50%)'), 'rgb(207, 128, 48)');
  });

  it('hsla(30, 62.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 62.5%, 50%, 0)'),
      'rgba(207, 128, 48, 0)'
    );
  });

  it('hsla(30, 62.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 62.5%, 50%, 0.2)'),
      'rgba(207, 128, 48, 0.2)'
    );
  });

  it('hsla(30, 62.5%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 62.5%, 50%, 1)'), 'rgb(207, 128, 48)');
  });

  it('hsl(30, 62.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(30, 62.5%, 62.5%)'), 'rgb(219, 159, 100)');
  });

  it('hsla(30, 62.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 62.5%, 62.5%, 0)'),
      'rgba(219, 159, 100, 0)'
    );
  });

  it('hsla(30, 62.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 62.5%, 62.5%, 0.2)'),
      'rgba(219, 159, 100, 0.2)'
    );
  });

  it('hsla(30, 62.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(30, 62.5%, 62.5%, 1)'),
      'rgb(219, 159, 100)'
    );
  });

  it('hsl(30, 62.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(30, 62.5%, 75%)'), 'rgb(231, 191, 151)');
  });

  it('hsla(30, 62.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 62.5%, 75%, 0)'),
      'rgba(231, 191, 151, 0)'
    );
  });

  it('hsla(30, 62.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 62.5%, 75%, 0.2)'),
      'rgba(231, 191, 151, 0.2)'
    );
  });

  it('hsla(30, 62.5%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(30, 62.5%, 75%, 1)'),
      'rgb(231, 191, 151)'
    );
  });

  it('hsl(30, 62.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(30, 62.5%, 87.5%)'), 'rgb(243, 223, 203)');
  });

  it('hsla(30, 62.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 62.5%, 87.5%, 0)'),
      'rgba(243, 223, 203, 0)'
    );
  });

  it('hsla(30, 62.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 62.5%, 87.5%, 0.2)'),
      'rgba(243, 223, 203, 0.2)'
    );
  });

  it('hsla(30, 62.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(30, 62.5%, 87.5%, 1)'),
      'rgb(243, 223, 203)'
    );
  });

  it('hsl(30, 62.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(30, 62.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(30, 62.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 62.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(30, 62.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 62.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(30, 62.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(30, 62.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(30, 75%, 0%)', () => {
    assert.strictEqual(resolve('hsl(30, 75%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(30, 75%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(30, 75%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(30, 75%, 0%, 0.2)', () => {
    assert.strictEqual(resolve('hsla(30, 75%, 0%, 0.2)'), 'rgba(0, 0, 0, 0.2)');
  });

  it('hsla(30, 75%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 75%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(30, 75%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(30, 75%, 12.5%)'), 'rgb(56, 32, 8)');
  });

  it('hsla(30, 75%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 75%, 12.5%, 0)'),
      'rgba(56, 32, 8, 0)'
    );
  });

  it('hsla(30, 75%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 75%, 12.5%, 0.2)'),
      'rgba(56, 32, 8, 0.2)'
    );
  });

  it('hsla(30, 75%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 75%, 12.5%, 1)'), 'rgb(56, 32, 8)');
  });

  it('hsl(30, 75%, 25%)', () => {
    assert.strictEqual(resolve('hsl(30, 75%, 25%)'), 'rgb(112, 64, 16)');
  });

  it('hsla(30, 75%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 75%, 25%, 0)'),
      'rgba(112, 64, 16, 0)'
    );
  });

  it('hsla(30, 75%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 75%, 25%, 0.2)'),
      'rgba(112, 64, 16, 0.2)'
    );
  });

  it('hsla(30, 75%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 75%, 25%, 1)'), 'rgb(112, 64, 16)');
  });

  it('hsl(30, 75%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(30, 75%, 37.5%)'), 'rgb(167, 96, 24)');
  });

  it('hsla(30, 75%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 75%, 37.5%, 0)'),
      'rgba(167, 96, 24, 0)'
    );
  });

  it('hsla(30, 75%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 75%, 37.5%, 0.2)'),
      'rgba(167, 96, 24, 0.2)'
    );
  });

  it('hsla(30, 75%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 75%, 37.5%, 1)'), 'rgb(167, 96, 24)');
  });

  it('hsl(30, 75%, 50%)', () => {
    assert.strictEqual(resolve('hsl(30, 75%, 50%)'), 'rgb(223, 128, 32)');
  });

  it('hsla(30, 75%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 75%, 50%, 0)'),
      'rgba(223, 128, 32, 0)'
    );
  });

  it('hsla(30, 75%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 75%, 50%, 0.2)'),
      'rgba(223, 128, 32, 0.2)'
    );
  });

  it('hsla(30, 75%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 75%, 50%, 1)'), 'rgb(223, 128, 32)');
  });

  it('hsl(30, 75%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(30, 75%, 62.5%)'), 'rgb(231, 159, 88)');
  });

  it('hsla(30, 75%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 75%, 62.5%, 0)'),
      'rgba(231, 159, 88, 0)'
    );
  });

  it('hsla(30, 75%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 75%, 62.5%, 0.2)'),
      'rgba(231, 159, 88, 0.2)'
    );
  });

  it('hsla(30, 75%, 62.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 75%, 62.5%, 1)'), 'rgb(231, 159, 88)');
  });

  it('hsl(30, 75%, 75%)', () => {
    assert.strictEqual(resolve('hsl(30, 75%, 75%)'), 'rgb(239, 191, 143)');
  });

  it('hsla(30, 75%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 75%, 75%, 0)'),
      'rgba(239, 191, 143, 0)'
    );
  });

  it('hsla(30, 75%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 75%, 75%, 0.2)'),
      'rgba(239, 191, 143, 0.2)'
    );
  });

  it('hsla(30, 75%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 75%, 75%, 1)'), 'rgb(239, 191, 143)');
  });

  it('hsl(30, 75%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(30, 75%, 87.5%)'), 'rgb(247, 223, 199)');
  });

  it('hsla(30, 75%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 75%, 87.5%, 0)'),
      'rgba(247, 223, 199, 0)'
    );
  });

  it('hsla(30, 75%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 75%, 87.5%, 0.2)'),
      'rgba(247, 223, 199, 0.2)'
    );
  });

  it('hsla(30, 75%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(30, 75%, 87.5%, 1)'),
      'rgb(247, 223, 199)'
    );
  });

  it('hsl(30, 75%, 100%)', () => {
    assert.strictEqual(resolve('hsl(30, 75%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(30, 75%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 75%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(30, 75%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 75%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(30, 75%, 100%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 75%, 100%, 1)'), 'rgb(255, 255, 255)');
  });

  it('hsl(30, 87.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(30, 87.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(30, 87.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(30, 87.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(30, 87.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 87.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(30, 87.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 87.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(30, 87.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(30, 87.5%, 12.5%)'), 'rgb(60, 32, 4)');
  });

  it('hsla(30, 87.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 87.5%, 12.5%, 0)'),
      'rgba(60, 32, 4, 0)'
    );
  });

  it('hsla(30, 87.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 87.5%, 12.5%, 0.2)'),
      'rgba(60, 32, 4, 0.2)'
    );
  });

  it('hsla(30, 87.5%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 87.5%, 12.5%, 1)'), 'rgb(60, 32, 4)');
  });

  it('hsl(30, 87.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(30, 87.5%, 25%)'), 'rgb(120, 64, 8)');
  });

  it('hsla(30, 87.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 87.5%, 25%, 0)'),
      'rgba(120, 64, 8, 0)'
    );
  });

  it('hsla(30, 87.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 87.5%, 25%, 0.2)'),
      'rgba(120, 64, 8, 0.2)'
    );
  });

  it('hsla(30, 87.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 87.5%, 25%, 1)'), 'rgb(120, 64, 8)');
  });

  it('hsl(30, 87.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(30, 87.5%, 37.5%)'), 'rgb(179, 96, 12)');
  });

  it('hsla(30, 87.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 87.5%, 37.5%, 0)'),
      'rgba(179, 96, 12, 0)'
    );
  });

  it('hsla(30, 87.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 87.5%, 37.5%, 0.2)'),
      'rgba(179, 96, 12, 0.2)'
    );
  });

  it('hsla(30, 87.5%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(30, 87.5%, 37.5%, 1)'),
      'rgb(179, 96, 12)'
    );
  });

  it('hsl(30, 87.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(30, 87.5%, 50%)'), 'rgb(239, 128, 16)');
  });

  it('hsla(30, 87.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 87.5%, 50%, 0)'),
      'rgba(239, 128, 16, 0)'
    );
  });

  it('hsla(30, 87.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 87.5%, 50%, 0.2)'),
      'rgba(239, 128, 16, 0.2)'
    );
  });

  it('hsla(30, 87.5%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 87.5%, 50%, 1)'), 'rgb(239, 128, 16)');
  });

  it('hsl(30, 87.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(30, 87.5%, 62.5%)'), 'rgb(243, 159, 76)');
  });

  it('hsla(30, 87.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 87.5%, 62.5%, 0)'),
      'rgba(243, 159, 76, 0)'
    );
  });

  it('hsla(30, 87.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 87.5%, 62.5%, 0.2)'),
      'rgba(243, 159, 76, 0.2)'
    );
  });

  it('hsla(30, 87.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(30, 87.5%, 62.5%, 1)'),
      'rgb(243, 159, 76)'
    );
  });

  it('hsl(30, 87.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(30, 87.5%, 75%)'), 'rgb(247, 191, 135)');
  });

  it('hsla(30, 87.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 87.5%, 75%, 0)'),
      'rgba(247, 191, 135, 0)'
    );
  });

  it('hsla(30, 87.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 87.5%, 75%, 0.2)'),
      'rgba(247, 191, 135, 0.2)'
    );
  });

  it('hsla(30, 87.5%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(30, 87.5%, 75%, 1)'),
      'rgb(247, 191, 135)'
    );
  });

  it('hsl(30, 87.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(30, 87.5%, 87.5%)'), 'rgb(251, 223, 195)');
  });

  it('hsla(30, 87.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 87.5%, 87.5%, 0)'),
      'rgba(251, 223, 195, 0)'
    );
  });

  it('hsla(30, 87.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 87.5%, 87.5%, 0.2)'),
      'rgba(251, 223, 195, 0.2)'
    );
  });

  it('hsla(30, 87.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(30, 87.5%, 87.5%, 1)'),
      'rgb(251, 223, 195)'
    );
  });

  it('hsl(30, 87.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(30, 87.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(30, 87.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 87.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(30, 87.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 87.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(30, 87.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(30, 87.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(30, 100%, 0%)', () => {
    assert.strictEqual(resolve('hsl(30, 100%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(30, 100%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(30, 100%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(30, 100%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 100%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(30, 100%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 100%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(30, 100%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(30, 100%, 12.5%)'), 'rgb(64, 32, 0)');
  });

  it('hsla(30, 100%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 100%, 12.5%, 0)'),
      'rgba(64, 32, 0, 0)'
    );
  });

  it('hsla(30, 100%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 100%, 12.5%, 0.2)'),
      'rgba(64, 32, 0, 0.2)'
    );
  });

  it('hsla(30, 100%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 100%, 12.5%, 1)'), 'rgb(64, 32, 0)');
  });

  it('hsl(30, 100%, 25%)', () => {
    assert.strictEqual(resolve('hsl(30, 100%, 25%)'), 'rgb(128, 64, 0)');
  });

  it('hsla(30, 100%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 100%, 25%, 0)'),
      'rgba(128, 64, 0, 0)'
    );
  });

  it('hsla(30, 100%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 100%, 25%, 0.2)'),
      'rgba(128, 64, 0, 0.2)'
    );
  });

  it('hsla(30, 100%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 100%, 25%, 1)'), 'rgb(128, 64, 0)');
  });

  it('hsl(30, 100%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(30, 100%, 37.5%)'), 'rgb(191, 96, 0)');
  });

  it('hsla(30, 100%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 100%, 37.5%, 0)'),
      'rgba(191, 96, 0, 0)'
    );
  });

  it('hsla(30, 100%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 100%, 37.5%, 0.2)'),
      'rgba(191, 96, 0, 0.2)'
    );
  });

  it('hsla(30, 100%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 100%, 37.5%, 1)'), 'rgb(191, 96, 0)');
  });

  it('hsl(30, 100%, 50%)', () => {
    assert.strictEqual(resolve('hsl(30, 100%, 50%)'), 'rgb(255, 128, 0)');
  });

  it('hsla(30, 100%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 100%, 50%, 0)'),
      'rgba(255, 128, 0, 0)'
    );
  });

  it('hsla(30, 100%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 100%, 50%, 0.2)'),
      'rgba(255, 128, 0, 0.2)'
    );
  });

  it('hsla(30, 100%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 100%, 50%, 1)'), 'rgb(255, 128, 0)');
  });

  it('hsl(30, 100%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(30, 100%, 62.5%)'), 'rgb(255, 159, 64)');
  });

  it('hsla(30, 100%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 100%, 62.5%, 0)'),
      'rgba(255, 159, 64, 0)'
    );
  });

  it('hsla(30, 100%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 100%, 62.5%, 0.2)'),
      'rgba(255, 159, 64, 0.2)'
    );
  });

  it('hsla(30, 100%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(30, 100%, 62.5%, 1)'),
      'rgb(255, 159, 64)'
    );
  });

  it('hsl(30, 100%, 75%)', () => {
    assert.strictEqual(resolve('hsl(30, 100%, 75%)'), 'rgb(255, 191, 128)');
  });

  it('hsla(30, 100%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 100%, 75%, 0)'),
      'rgba(255, 191, 128, 0)'
    );
  });

  it('hsla(30, 100%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 100%, 75%, 0.2)'),
      'rgba(255, 191, 128, 0.2)'
    );
  });

  it('hsla(30, 100%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(30, 100%, 75%, 1)'), 'rgb(255, 191, 128)');
  });

  it('hsl(30, 100%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(30, 100%, 87.5%)'), 'rgb(255, 223, 191)');
  });

  it('hsla(30, 100%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 100%, 87.5%, 0)'),
      'rgba(255, 223, 191, 0)'
    );
  });

  it('hsla(30, 100%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 100%, 87.5%, 0.2)'),
      'rgba(255, 223, 191, 0.2)'
    );
  });

  it('hsla(30, 100%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(30, 100%, 87.5%, 1)'),
      'rgb(255, 223, 191)'
    );
  });

  it('hsl(30, 100%, 100%)', () => {
    assert.strictEqual(resolve('hsl(30, 100%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(30, 100%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(30, 100%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(30, 100%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(30, 100%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(30, 100%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(30, 100%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(60, 0%, 0%)', () => {
    assert.strictEqual(resolve('hsl(60, 0%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(60, 0%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(60, 0%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(60, 0%, 0%, 0.2)', () => {
    assert.strictEqual(resolve('hsla(60, 0%, 0%, 0.2)'), 'rgba(0, 0, 0, 0.2)');
  });

  it('hsla(60, 0%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 0%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(60, 0%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(60, 0%, 12.5%)'), 'rgb(32, 32, 32)');
  });

  it('hsla(60, 0%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 0%, 12.5%, 0)'),
      'rgba(32, 32, 32, 0)'
    );
  });

  it('hsla(60, 0%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 0%, 12.5%, 0.2)'),
      'rgba(32, 32, 32, 0.2)'
    );
  });

  it('hsla(60, 0%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 0%, 12.5%, 1)'), 'rgb(32, 32, 32)');
  });

  it('hsl(60, 0%, 25%)', () => {
    assert.strictEqual(resolve('hsl(60, 0%, 25%)'), 'rgb(64, 64, 64)');
  });

  it('hsla(60, 0%, 25%, 0)', () => {
    assert.strictEqual(resolve('hsla(60, 0%, 25%, 0)'), 'rgba(64, 64, 64, 0)');
  });

  it('hsla(60, 0%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 0%, 25%, 0.2)'),
      'rgba(64, 64, 64, 0.2)'
    );
  });

  it('hsla(60, 0%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 0%, 25%, 1)'), 'rgb(64, 64, 64)');
  });

  it('hsl(60, 0%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(60, 0%, 37.5%)'), 'rgb(96, 96, 96)');
  });

  it('hsla(60, 0%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 0%, 37.5%, 0)'),
      'rgba(96, 96, 96, 0)'
    );
  });

  it('hsla(60, 0%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 0%, 37.5%, 0.2)'),
      'rgba(96, 96, 96, 0.2)'
    );
  });

  it('hsla(60, 0%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 0%, 37.5%, 1)'), 'rgb(96, 96, 96)');
  });

  it('hsl(60, 0%, 50%)', () => {
    assert.strictEqual(resolve('hsl(60, 0%, 50%)'), 'rgb(128, 128, 128)');
  });

  it('hsla(60, 0%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 0%, 50%, 0)'),
      'rgba(128, 128, 128, 0)'
    );
  });

  it('hsla(60, 0%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 0%, 50%, 0.2)'),
      'rgba(128, 128, 128, 0.2)'
    );
  });

  it('hsla(60, 0%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 0%, 50%, 1)'), 'rgb(128, 128, 128)');
  });

  it('hsl(60, 0%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(60, 0%, 62.5%)'), 'rgb(159, 159, 159)');
  });

  it('hsla(60, 0%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 0%, 62.5%, 0)'),
      'rgba(159, 159, 159, 0)'
    );
  });

  it('hsla(60, 0%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 0%, 62.5%, 0.2)'),
      'rgba(159, 159, 159, 0.2)'
    );
  });

  it('hsla(60, 0%, 62.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 0%, 62.5%, 1)'), 'rgb(159, 159, 159)');
  });

  it('hsl(60, 0%, 75%)', () => {
    assert.strictEqual(resolve('hsl(60, 0%, 75%)'), 'rgb(191, 191, 191)');
  });

  it('hsla(60, 0%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 0%, 75%, 0)'),
      'rgba(191, 191, 191, 0)'
    );
  });

  it('hsla(60, 0%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 0%, 75%, 0.2)'),
      'rgba(191, 191, 191, 0.2)'
    );
  });

  it('hsla(60, 0%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 0%, 75%, 1)'), 'rgb(191, 191, 191)');
  });

  it('hsl(60, 0%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(60, 0%, 87.5%)'), 'rgb(223, 223, 223)');
  });

  it('hsla(60, 0%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 0%, 87.5%, 0)'),
      'rgba(223, 223, 223, 0)'
    );
  });

  it('hsla(60, 0%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 0%, 87.5%, 0.2)'),
      'rgba(223, 223, 223, 0.2)'
    );
  });

  it('hsla(60, 0%, 87.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 0%, 87.5%, 1)'), 'rgb(223, 223, 223)');
  });

  it('hsl(60, 0%, 100%)', () => {
    assert.strictEqual(resolve('hsl(60, 0%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(60, 0%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 0%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(60, 0%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 0%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(60, 0%, 100%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 0%, 100%, 1)'), 'rgb(255, 255, 255)');
  });

  it('hsl(60, 12.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(60, 12.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(60, 12.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(60, 12.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(60, 12.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 12.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(60, 12.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 12.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(60, 12.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(60, 12.5%, 12.5%)'), 'rgb(36, 36, 28)');
  });

  it('hsla(60, 12.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 12.5%, 12.5%, 0)'),
      'rgba(36, 36, 28, 0)'
    );
  });

  it('hsla(60, 12.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 12.5%, 12.5%, 0.2)'),
      'rgba(36, 36, 28, 0.2)'
    );
  });

  it('hsla(60, 12.5%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 12.5%, 12.5%, 1)'), 'rgb(36, 36, 28)');
  });

  it('hsl(60, 12.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(60, 12.5%, 25%)'), 'rgb(72, 72, 56)');
  });

  it('hsla(60, 12.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 12.5%, 25%, 0)'),
      'rgba(72, 72, 56, 0)'
    );
  });

  it('hsla(60, 12.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 12.5%, 25%, 0.2)'),
      'rgba(72, 72, 56, 0.2)'
    );
  });

  it('hsla(60, 12.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 12.5%, 25%, 1)'), 'rgb(72, 72, 56)');
  });

  it('hsl(60, 12.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(60, 12.5%, 37.5%)'), 'rgb(108, 108, 84)');
  });

  it('hsla(60, 12.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 12.5%, 37.5%, 0)'),
      'rgba(108, 108, 84, 0)'
    );
  });

  it('hsla(60, 12.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 12.5%, 37.5%, 0.2)'),
      'rgba(108, 108, 84, 0.2)'
    );
  });

  it('hsla(60, 12.5%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(60, 12.5%, 37.5%, 1)'),
      'rgb(108, 108, 84)'
    );
  });

  it('hsl(60, 12.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(60, 12.5%, 50%)'), 'rgb(143, 143, 112)');
  });

  it('hsla(60, 12.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 12.5%, 50%, 0)'),
      'rgba(143, 143, 112, 0)'
    );
  });

  it('hsla(60, 12.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 12.5%, 50%, 0.2)'),
      'rgba(143, 143, 112, 0.2)'
    );
  });

  it('hsla(60, 12.5%, 50%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(60, 12.5%, 50%, 1)'),
      'rgb(143, 143, 112)'
    );
  });

  it('hsl(60, 12.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(60, 12.5%, 62.5%)'), 'rgb(171, 171, 147)');
  });

  it('hsla(60, 12.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 12.5%, 62.5%, 0)'),
      'rgba(171, 171, 147, 0)'
    );
  });

  it('hsla(60, 12.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 12.5%, 62.5%, 0.2)'),
      'rgba(171, 171, 147, 0.2)'
    );
  });

  it('hsla(60, 12.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(60, 12.5%, 62.5%, 1)'),
      'rgb(171, 171, 147)'
    );
  });

  it('hsl(60, 12.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(60, 12.5%, 75%)'), 'rgb(199, 199, 183)');
  });

  it('hsla(60, 12.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 12.5%, 75%, 0)'),
      'rgba(199, 199, 183, 0)'
    );
  });

  it('hsla(60, 12.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 12.5%, 75%, 0.2)'),
      'rgba(199, 199, 183, 0.2)'
    );
  });

  it('hsla(60, 12.5%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(60, 12.5%, 75%, 1)'),
      'rgb(199, 199, 183)'
    );
  });

  it('hsl(60, 12.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(60, 12.5%, 87.5%)'), 'rgb(227, 227, 219)');
  });

  it('hsla(60, 12.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 12.5%, 87.5%, 0)'),
      'rgba(227, 227, 219, 0)'
    );
  });

  it('hsla(60, 12.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 12.5%, 87.5%, 0.2)'),
      'rgba(227, 227, 219, 0.2)'
    );
  });

  it('hsla(60, 12.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(60, 12.5%, 87.5%, 1)'),
      'rgb(227, 227, 219)'
    );
  });

  it('hsl(60, 12.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(60, 12.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(60, 12.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 12.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(60, 12.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 12.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(60, 12.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(60, 12.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(60, 25%, 0%)', () => {
    assert.strictEqual(resolve('hsl(60, 25%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(60, 25%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(60, 25%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(60, 25%, 0%, 0.2)', () => {
    assert.strictEqual(resolve('hsla(60, 25%, 0%, 0.2)'), 'rgba(0, 0, 0, 0.2)');
  });

  it('hsla(60, 25%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 25%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(60, 25%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(60, 25%, 12.5%)'), 'rgb(40, 40, 24)');
  });

  it('hsla(60, 25%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 25%, 12.5%, 0)'),
      'rgba(40, 40, 24, 0)'
    );
  });

  it('hsla(60, 25%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 25%, 12.5%, 0.2)'),
      'rgba(40, 40, 24, 0.2)'
    );
  });

  it('hsla(60, 25%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 25%, 12.5%, 1)'), 'rgb(40, 40, 24)');
  });

  it('hsl(60, 25%, 25%)', () => {
    assert.strictEqual(resolve('hsl(60, 25%, 25%)'), 'rgb(80, 80, 48)');
  });

  it('hsla(60, 25%, 25%, 0)', () => {
    assert.strictEqual(resolve('hsla(60, 25%, 25%, 0)'), 'rgba(80, 80, 48, 0)');
  });

  it('hsla(60, 25%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 25%, 25%, 0.2)'),
      'rgba(80, 80, 48, 0.2)'
    );
  });

  it('hsla(60, 25%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 25%, 25%, 1)'), 'rgb(80, 80, 48)');
  });

  it('hsl(60, 25%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(60, 25%, 37.5%)'), 'rgb(120, 120, 72)');
  });

  it('hsla(60, 25%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 25%, 37.5%, 0)'),
      'rgba(120, 120, 72, 0)'
    );
  });

  it('hsla(60, 25%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 25%, 37.5%, 0.2)'),
      'rgba(120, 120, 72, 0.2)'
    );
  });

  it('hsla(60, 25%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 25%, 37.5%, 1)'), 'rgb(120, 120, 72)');
  });

  it('hsl(60, 25%, 50%)', () => {
    assert.strictEqual(resolve('hsl(60, 25%, 50%)'), 'rgb(159, 159, 96)');
  });

  it('hsla(60, 25%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 25%, 50%, 0)'),
      'rgba(159, 159, 96, 0)'
    );
  });

  it('hsla(60, 25%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 25%, 50%, 0.2)'),
      'rgba(159, 159, 96, 0.2)'
    );
  });

  it('hsla(60, 25%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 25%, 50%, 1)'), 'rgb(159, 159, 96)');
  });

  it('hsl(60, 25%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(60, 25%, 62.5%)'), 'rgb(183, 183, 135)');
  });

  it('hsla(60, 25%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 25%, 62.5%, 0)'),
      'rgba(183, 183, 135, 0)'
    );
  });

  it('hsla(60, 25%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 25%, 62.5%, 0.2)'),
      'rgba(183, 183, 135, 0.2)'
    );
  });

  it('hsla(60, 25%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(60, 25%, 62.5%, 1)'),
      'rgb(183, 183, 135)'
    );
  });

  it('hsl(60, 25%, 75%)', () => {
    assert.strictEqual(resolve('hsl(60, 25%, 75%)'), 'rgb(207, 207, 175)');
  });

  it('hsla(60, 25%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 25%, 75%, 0)'),
      'rgba(207, 207, 175, 0)'
    );
  });

  it('hsla(60, 25%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 25%, 75%, 0.2)'),
      'rgba(207, 207, 175, 0.2)'
    );
  });

  it('hsla(60, 25%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 25%, 75%, 1)'), 'rgb(207, 207, 175)');
  });

  it('hsl(60, 25%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(60, 25%, 87.5%)'), 'rgb(231, 231, 215)');
  });

  it('hsla(60, 25%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 25%, 87.5%, 0)'),
      'rgba(231, 231, 215, 0)'
    );
  });

  it('hsla(60, 25%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 25%, 87.5%, 0.2)'),
      'rgba(231, 231, 215, 0.2)'
    );
  });

  it('hsla(60, 25%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(60, 25%, 87.5%, 1)'),
      'rgb(231, 231, 215)'
    );
  });

  it('hsl(60, 25%, 100%)', () => {
    assert.strictEqual(resolve('hsl(60, 25%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(60, 25%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 25%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(60, 25%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 25%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(60, 25%, 100%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 25%, 100%, 1)'), 'rgb(255, 255, 255)');
  });

  it('hsl(60, 37.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(60, 37.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(60, 37.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(60, 37.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(60, 37.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 37.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(60, 37.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 37.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(60, 37.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(60, 37.5%, 12.5%)'), 'rgb(44, 44, 20)');
  });

  it('hsla(60, 37.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 37.5%, 12.5%, 0)'),
      'rgba(44, 44, 20, 0)'
    );
  });

  it('hsla(60, 37.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 37.5%, 12.5%, 0.2)'),
      'rgba(44, 44, 20, 0.2)'
    );
  });

  it('hsla(60, 37.5%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 37.5%, 12.5%, 1)'), 'rgb(44, 44, 20)');
  });

  it('hsl(60, 37.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(60, 37.5%, 25%)'), 'rgb(88, 88, 40)');
  });

  it('hsla(60, 37.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 37.5%, 25%, 0)'),
      'rgba(88, 88, 40, 0)'
    );
  });

  it('hsla(60, 37.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 37.5%, 25%, 0.2)'),
      'rgba(88, 88, 40, 0.2)'
    );
  });

  it('hsla(60, 37.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 37.5%, 25%, 1)'), 'rgb(88, 88, 40)');
  });

  it('hsl(60, 37.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(60, 37.5%, 37.5%)'), 'rgb(131, 131, 60)');
  });

  it('hsla(60, 37.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 37.5%, 37.5%, 0)'),
      'rgba(131, 131, 60, 0)'
    );
  });

  it('hsla(60, 37.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 37.5%, 37.5%, 0.2)'),
      'rgba(131, 131, 60, 0.2)'
    );
  });

  it('hsla(60, 37.5%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(60, 37.5%, 37.5%, 1)'),
      'rgb(131, 131, 60)'
    );
  });

  it('hsl(60, 37.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(60, 37.5%, 50%)'), 'rgb(175, 175, 80)');
  });

  it('hsla(60, 37.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 37.5%, 50%, 0)'),
      'rgba(175, 175, 80, 0)'
    );
  });

  it('hsla(60, 37.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 37.5%, 50%, 0.2)'),
      'rgba(175, 175, 80, 0.2)'
    );
  });

  it('hsla(60, 37.5%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 37.5%, 50%, 1)'), 'rgb(175, 175, 80)');
  });

  it('hsl(60, 37.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(60, 37.5%, 62.5%)'), 'rgb(195, 195, 124)');
  });

  it('hsla(60, 37.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 37.5%, 62.5%, 0)'),
      'rgba(195, 195, 124, 0)'
    );
  });

  it('hsla(60, 37.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 37.5%, 62.5%, 0.2)'),
      'rgba(195, 195, 124, 0.2)'
    );
  });

  it('hsla(60, 37.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(60, 37.5%, 62.5%, 1)'),
      'rgb(195, 195, 124)'
    );
  });

  it('hsl(60, 37.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(60, 37.5%, 75%)'), 'rgb(215, 215, 167)');
  });

  it('hsla(60, 37.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 37.5%, 75%, 0)'),
      'rgba(215, 215, 167, 0)'
    );
  });

  it('hsla(60, 37.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 37.5%, 75%, 0.2)'),
      'rgba(215, 215, 167, 0.2)'
    );
  });

  it('hsla(60, 37.5%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(60, 37.5%, 75%, 1)'),
      'rgb(215, 215, 167)'
    );
  });

  it('hsl(60, 37.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(60, 37.5%, 87.5%)'), 'rgb(235, 235, 211)');
  });

  it('hsla(60, 37.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 37.5%, 87.5%, 0)'),
      'rgba(235, 235, 211, 0)'
    );
  });

  it('hsla(60, 37.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 37.5%, 87.5%, 0.2)'),
      'rgba(235, 235, 211, 0.2)'
    );
  });

  it('hsla(60, 37.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(60, 37.5%, 87.5%, 1)'),
      'rgb(235, 235, 211)'
    );
  });

  it('hsl(60, 37.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(60, 37.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(60, 37.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 37.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(60, 37.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 37.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(60, 37.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(60, 37.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(60, 50%, 0%)', () => {
    assert.strictEqual(resolve('hsl(60, 50%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(60, 50%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(60, 50%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(60, 50%, 0%, 0.2)', () => {
    assert.strictEqual(resolve('hsla(60, 50%, 0%, 0.2)'), 'rgba(0, 0, 0, 0.2)');
  });

  it('hsla(60, 50%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 50%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(60, 50%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(60, 50%, 12.5%)'), 'rgb(48, 48, 16)');
  });

  it('hsla(60, 50%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 50%, 12.5%, 0)'),
      'rgba(48, 48, 16, 0)'
    );
  });

  it('hsla(60, 50%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 50%, 12.5%, 0.2)'),
      'rgba(48, 48, 16, 0.2)'
    );
  });

  it('hsla(60, 50%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 50%, 12.5%, 1)'), 'rgb(48, 48, 16)');
  });

  it('hsl(60, 50%, 25%)', () => {
    assert.strictEqual(resolve('hsl(60, 50%, 25%)'), 'rgb(96, 96, 32)');
  });

  it('hsla(60, 50%, 25%, 0)', () => {
    assert.strictEqual(resolve('hsla(60, 50%, 25%, 0)'), 'rgba(96, 96, 32, 0)');
  });

  it('hsla(60, 50%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 50%, 25%, 0.2)'),
      'rgba(96, 96, 32, 0.2)'
    );
  });

  it('hsla(60, 50%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 50%, 25%, 1)'), 'rgb(96, 96, 32)');
  });

  it('hsl(60, 50%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(60, 50%, 37.5%)'), 'rgb(143, 143, 48)');
  });

  it('hsla(60, 50%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 50%, 37.5%, 0)'),
      'rgba(143, 143, 48, 0)'
    );
  });

  it('hsla(60, 50%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 50%, 37.5%, 0.2)'),
      'rgba(143, 143, 48, 0.2)'
    );
  });

  it('hsla(60, 50%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 50%, 37.5%, 1)'), 'rgb(143, 143, 48)');
  });

  it('hsl(60, 50%, 50%)', () => {
    assert.strictEqual(resolve('hsl(60, 50%, 50%)'), 'rgb(191, 191, 64)');
  });

  it('hsla(60, 50%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 50%, 50%, 0)'),
      'rgba(191, 191, 64, 0)'
    );
  });

  it('hsla(60, 50%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 50%, 50%, 0.2)'),
      'rgba(191, 191, 64, 0.2)'
    );
  });

  it('hsla(60, 50%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 50%, 50%, 1)'), 'rgb(191, 191, 64)');
  });

  it('hsl(60, 50%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(60, 50%, 62.5%)'), 'rgb(207, 207, 112)');
  });

  it('hsla(60, 50%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 50%, 62.5%, 0)'),
      'rgba(207, 207, 112, 0)'
    );
  });

  it('hsla(60, 50%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 50%, 62.5%, 0.2)'),
      'rgba(207, 207, 112, 0.2)'
    );
  });

  it('hsla(60, 50%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(60, 50%, 62.5%, 1)'),
      'rgb(207, 207, 112)'
    );
  });

  it('hsl(60, 50%, 75%)', () => {
    assert.strictEqual(resolve('hsl(60, 50%, 75%)'), 'rgb(223, 223, 159)');
  });

  it('hsla(60, 50%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 50%, 75%, 0)'),
      'rgba(223, 223, 159, 0)'
    );
  });

  it('hsla(60, 50%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 50%, 75%, 0.2)'),
      'rgba(223, 223, 159, 0.2)'
    );
  });

  it('hsla(60, 50%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 50%, 75%, 1)'), 'rgb(223, 223, 159)');
  });

  it('hsl(60, 50%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(60, 50%, 87.5%)'), 'rgb(239, 239, 207)');
  });

  it('hsla(60, 50%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 50%, 87.5%, 0)'),
      'rgba(239, 239, 207, 0)'
    );
  });

  it('hsla(60, 50%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 50%, 87.5%, 0.2)'),
      'rgba(239, 239, 207, 0.2)'
    );
  });

  it('hsla(60, 50%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(60, 50%, 87.5%, 1)'),
      'rgb(239, 239, 207)'
    );
  });

  it('hsl(60, 50%, 100%)', () => {
    assert.strictEqual(resolve('hsl(60, 50%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(60, 50%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 50%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(60, 50%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 50%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(60, 50%, 100%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 50%, 100%, 1)'), 'rgb(255, 255, 255)');
  });

  it('hsl(60, 62.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(60, 62.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(60, 62.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(60, 62.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(60, 62.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 62.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(60, 62.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 62.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(60, 62.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(60, 62.5%, 12.5%)'), 'rgb(52, 52, 12)');
  });

  it('hsla(60, 62.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 62.5%, 12.5%, 0)'),
      'rgba(52, 52, 12, 0)'
    );
  });

  it('hsla(60, 62.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 62.5%, 12.5%, 0.2)'),
      'rgba(52, 52, 12, 0.2)'
    );
  });

  it('hsla(60, 62.5%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 62.5%, 12.5%, 1)'), 'rgb(52, 52, 12)');
  });

  it('hsl(60, 62.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(60, 62.5%, 25%)'), 'rgb(104, 104, 24)');
  });

  it('hsla(60, 62.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 62.5%, 25%, 0)'),
      'rgba(104, 104, 24, 0)'
    );
  });

  it('hsla(60, 62.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 62.5%, 25%, 0.2)'),
      'rgba(104, 104, 24, 0.2)'
    );
  });

  it('hsla(60, 62.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 62.5%, 25%, 1)'), 'rgb(104, 104, 24)');
  });

  it('hsl(60, 62.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(60, 62.5%, 37.5%)'), 'rgb(155, 155, 36)');
  });

  it('hsla(60, 62.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 62.5%, 37.5%, 0)'),
      'rgba(155, 155, 36, 0)'
    );
  });

  it('hsla(60, 62.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 62.5%, 37.5%, 0.2)'),
      'rgba(155, 155, 36, 0.2)'
    );
  });

  it('hsla(60, 62.5%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(60, 62.5%, 37.5%, 1)'),
      'rgb(155, 155, 36)'
    );
  });

  it('hsl(60, 62.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(60, 62.5%, 50%)'), 'rgb(207, 207, 48)');
  });

  it('hsla(60, 62.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 62.5%, 50%, 0)'),
      'rgba(207, 207, 48, 0)'
    );
  });

  it('hsla(60, 62.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 62.5%, 50%, 0.2)'),
      'rgba(207, 207, 48, 0.2)'
    );
  });

  it('hsla(60, 62.5%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 62.5%, 50%, 1)'), 'rgb(207, 207, 48)');
  });

  it('hsl(60, 62.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(60, 62.5%, 62.5%)'), 'rgb(219, 219, 100)');
  });

  it('hsla(60, 62.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 62.5%, 62.5%, 0)'),
      'rgba(219, 219, 100, 0)'
    );
  });

  it('hsla(60, 62.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 62.5%, 62.5%, 0.2)'),
      'rgba(219, 219, 100, 0.2)'
    );
  });

  it('hsla(60, 62.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(60, 62.5%, 62.5%, 1)'),
      'rgb(219, 219, 100)'
    );
  });

  it('hsl(60, 62.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(60, 62.5%, 75%)'), 'rgb(231, 231, 151)');
  });

  it('hsla(60, 62.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 62.5%, 75%, 0)'),
      'rgba(231, 231, 151, 0)'
    );
  });

  it('hsla(60, 62.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 62.5%, 75%, 0.2)'),
      'rgba(231, 231, 151, 0.2)'
    );
  });

  it('hsla(60, 62.5%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(60, 62.5%, 75%, 1)'),
      'rgb(231, 231, 151)'
    );
  });

  it('hsl(60, 62.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(60, 62.5%, 87.5%)'), 'rgb(243, 243, 203)');
  });

  it('hsla(60, 62.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 62.5%, 87.5%, 0)'),
      'rgba(243, 243, 203, 0)'
    );
  });

  it('hsla(60, 62.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 62.5%, 87.5%, 0.2)'),
      'rgba(243, 243, 203, 0.2)'
    );
  });

  it('hsla(60, 62.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(60, 62.5%, 87.5%, 1)'),
      'rgb(243, 243, 203)'
    );
  });

  it('hsl(60, 62.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(60, 62.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(60, 62.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 62.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(60, 62.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 62.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(60, 62.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(60, 62.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(60, 75%, 0%)', () => {
    assert.strictEqual(resolve('hsl(60, 75%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(60, 75%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(60, 75%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(60, 75%, 0%, 0.2)', () => {
    assert.strictEqual(resolve('hsla(60, 75%, 0%, 0.2)'), 'rgba(0, 0, 0, 0.2)');
  });

  it('hsla(60, 75%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 75%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(60, 75%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(60, 75%, 12.5%)'), 'rgb(56, 56, 8)');
  });

  it('hsla(60, 75%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 75%, 12.5%, 0)'),
      'rgba(56, 56, 8, 0)'
    );
  });

  it('hsla(60, 75%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 75%, 12.5%, 0.2)'),
      'rgba(56, 56, 8, 0.2)'
    );
  });

  it('hsla(60, 75%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 75%, 12.5%, 1)'), 'rgb(56, 56, 8)');
  });

  it('hsl(60, 75%, 25%)', () => {
    assert.strictEqual(resolve('hsl(60, 75%, 25%)'), 'rgb(112, 112, 16)');
  });

  it('hsla(60, 75%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 75%, 25%, 0)'),
      'rgba(112, 112, 16, 0)'
    );
  });

  it('hsla(60, 75%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 75%, 25%, 0.2)'),
      'rgba(112, 112, 16, 0.2)'
    );
  });

  it('hsla(60, 75%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 75%, 25%, 1)'), 'rgb(112, 112, 16)');
  });

  it('hsl(60, 75%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(60, 75%, 37.5%)'), 'rgb(167, 167, 24)');
  });

  it('hsla(60, 75%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 75%, 37.5%, 0)'),
      'rgba(167, 167, 24, 0)'
    );
  });

  it('hsla(60, 75%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 75%, 37.5%, 0.2)'),
      'rgba(167, 167, 24, 0.2)'
    );
  });

  it('hsla(60, 75%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 75%, 37.5%, 1)'), 'rgb(167, 167, 24)');
  });

  it('hsl(60, 75%, 50%)', () => {
    assert.strictEqual(resolve('hsl(60, 75%, 50%)'), 'rgb(223, 223, 32)');
  });

  it('hsla(60, 75%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 75%, 50%, 0)'),
      'rgba(223, 223, 32, 0)'
    );
  });

  it('hsla(60, 75%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 75%, 50%, 0.2)'),
      'rgba(223, 223, 32, 0.2)'
    );
  });

  it('hsla(60, 75%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 75%, 50%, 1)'), 'rgb(223, 223, 32)');
  });

  it('hsl(60, 75%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(60, 75%, 62.5%)'), 'rgb(231, 231, 88)');
  });

  it('hsla(60, 75%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 75%, 62.5%, 0)'),
      'rgba(231, 231, 88, 0)'
    );
  });

  it('hsla(60, 75%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 75%, 62.5%, 0.2)'),
      'rgba(231, 231, 88, 0.2)'
    );
  });

  it('hsla(60, 75%, 62.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 75%, 62.5%, 1)'), 'rgb(231, 231, 88)');
  });

  it('hsl(60, 75%, 75%)', () => {
    assert.strictEqual(resolve('hsl(60, 75%, 75%)'), 'rgb(239, 239, 143)');
  });

  it('hsla(60, 75%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 75%, 75%, 0)'),
      'rgba(239, 239, 143, 0)'
    );
  });

  it('hsla(60, 75%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 75%, 75%, 0.2)'),
      'rgba(239, 239, 143, 0.2)'
    );
  });

  it('hsla(60, 75%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 75%, 75%, 1)'), 'rgb(239, 239, 143)');
  });

  it('hsl(60, 75%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(60, 75%, 87.5%)'), 'rgb(247, 247, 199)');
  });

  it('hsla(60, 75%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 75%, 87.5%, 0)'),
      'rgba(247, 247, 199, 0)'
    );
  });

  it('hsla(60, 75%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 75%, 87.5%, 0.2)'),
      'rgba(247, 247, 199, 0.2)'
    );
  });

  it('hsla(60, 75%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(60, 75%, 87.5%, 1)'),
      'rgb(247, 247, 199)'
    );
  });

  it('hsl(60, 75%, 100%)', () => {
    assert.strictEqual(resolve('hsl(60, 75%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(60, 75%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 75%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(60, 75%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 75%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(60, 75%, 100%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 75%, 100%, 1)'), 'rgb(255, 255, 255)');
  });

  it('hsl(60, 87.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(60, 87.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(60, 87.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(60, 87.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(60, 87.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 87.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(60, 87.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 87.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(60, 87.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(60, 87.5%, 12.5%)'), 'rgb(60, 60, 4)');
  });

  it('hsla(60, 87.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 87.5%, 12.5%, 0)'),
      'rgba(60, 60, 4, 0)'
    );
  });

  it('hsla(60, 87.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 87.5%, 12.5%, 0.2)'),
      'rgba(60, 60, 4, 0.2)'
    );
  });

  it('hsla(60, 87.5%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 87.5%, 12.5%, 1)'), 'rgb(60, 60, 4)');
  });

  it('hsl(60, 87.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(60, 87.5%, 25%)'), 'rgb(120, 120, 8)');
  });

  it('hsla(60, 87.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 87.5%, 25%, 0)'),
      'rgba(120, 120, 8, 0)'
    );
  });

  it('hsla(60, 87.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 87.5%, 25%, 0.2)'),
      'rgba(120, 120, 8, 0.2)'
    );
  });

  it('hsla(60, 87.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 87.5%, 25%, 1)'), 'rgb(120, 120, 8)');
  });

  it('hsl(60, 87.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(60, 87.5%, 37.5%)'), 'rgb(179, 179, 12)');
  });

  it('hsla(60, 87.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 87.5%, 37.5%, 0)'),
      'rgba(179, 179, 12, 0)'
    );
  });

  it('hsla(60, 87.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 87.5%, 37.5%, 0.2)'),
      'rgba(179, 179, 12, 0.2)'
    );
  });

  it('hsla(60, 87.5%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(60, 87.5%, 37.5%, 1)'),
      'rgb(179, 179, 12)'
    );
  });

  it('hsl(60, 87.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(60, 87.5%, 50%)'), 'rgb(239, 239, 16)');
  });

  it('hsla(60, 87.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 87.5%, 50%, 0)'),
      'rgba(239, 239, 16, 0)'
    );
  });

  it('hsla(60, 87.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 87.5%, 50%, 0.2)'),
      'rgba(239, 239, 16, 0.2)'
    );
  });

  it('hsla(60, 87.5%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 87.5%, 50%, 1)'), 'rgb(239, 239, 16)');
  });

  it('hsl(60, 87.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(60, 87.5%, 62.5%)'), 'rgb(243, 243, 76)');
  });

  it('hsla(60, 87.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 87.5%, 62.5%, 0)'),
      'rgba(243, 243, 76, 0)'
    );
  });

  it('hsla(60, 87.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 87.5%, 62.5%, 0.2)'),
      'rgba(243, 243, 76, 0.2)'
    );
  });

  it('hsla(60, 87.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(60, 87.5%, 62.5%, 1)'),
      'rgb(243, 243, 76)'
    );
  });

  it('hsl(60, 87.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(60, 87.5%, 75%)'), 'rgb(247, 247, 135)');
  });

  it('hsla(60, 87.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 87.5%, 75%, 0)'),
      'rgba(247, 247, 135, 0)'
    );
  });

  it('hsla(60, 87.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 87.5%, 75%, 0.2)'),
      'rgba(247, 247, 135, 0.2)'
    );
  });

  it('hsla(60, 87.5%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(60, 87.5%, 75%, 1)'),
      'rgb(247, 247, 135)'
    );
  });

  it('hsl(60, 87.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(60, 87.5%, 87.5%)'), 'rgb(251, 251, 195)');
  });

  it('hsla(60, 87.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 87.5%, 87.5%, 0)'),
      'rgba(251, 251, 195, 0)'
    );
  });

  it('hsla(60, 87.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 87.5%, 87.5%, 0.2)'),
      'rgba(251, 251, 195, 0.2)'
    );
  });

  it('hsla(60, 87.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(60, 87.5%, 87.5%, 1)'),
      'rgb(251, 251, 195)'
    );
  });

  it('hsl(60, 87.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(60, 87.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(60, 87.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 87.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(60, 87.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 87.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(60, 87.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(60, 87.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(60, 100%, 0%)', () => {
    assert.strictEqual(resolve('hsl(60, 100%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(60, 100%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(60, 100%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(60, 100%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 100%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(60, 100%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 100%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(60, 100%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(60, 100%, 12.5%)'), 'rgb(64, 64, 0)');
  });

  it('hsla(60, 100%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 100%, 12.5%, 0)'),
      'rgba(64, 64, 0, 0)'
    );
  });

  it('hsla(60, 100%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 100%, 12.5%, 0.2)'),
      'rgba(64, 64, 0, 0.2)'
    );
  });

  it('hsla(60, 100%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 100%, 12.5%, 1)'), 'rgb(64, 64, 0)');
  });

  it('hsl(60, 100%, 25%)', () => {
    assert.strictEqual(resolve('hsl(60, 100%, 25%)'), 'rgb(128, 128, 0)');
  });

  it('hsla(60, 100%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 100%, 25%, 0)'),
      'rgba(128, 128, 0, 0)'
    );
  });

  it('hsla(60, 100%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 100%, 25%, 0.2)'),
      'rgba(128, 128, 0, 0.2)'
    );
  });

  it('hsla(60, 100%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 100%, 25%, 1)'), 'rgb(128, 128, 0)');
  });

  it('hsl(60, 100%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(60, 100%, 37.5%)'), 'rgb(191, 191, 0)');
  });

  it('hsla(60, 100%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 100%, 37.5%, 0)'),
      'rgba(191, 191, 0, 0)'
    );
  });

  it('hsla(60, 100%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 100%, 37.5%, 0.2)'),
      'rgba(191, 191, 0, 0.2)'
    );
  });

  it('hsla(60, 100%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 100%, 37.5%, 1)'), 'rgb(191, 191, 0)');
  });

  it('hsl(60, 100%, 50%)', () => {
    assert.strictEqual(resolve('hsl(60, 100%, 50%)'), 'rgb(255, 255, 0)');
  });

  it('hsla(60, 100%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 100%, 50%, 0)'),
      'rgba(255, 255, 0, 0)'
    );
  });

  it('hsla(60, 100%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 100%, 50%, 0.2)'),
      'rgba(255, 255, 0, 0.2)'
    );
  });

  it('hsla(60, 100%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 100%, 50%, 1)'), 'rgb(255, 255, 0)');
  });

  it('hsl(60, 100%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(60, 100%, 62.5%)'), 'rgb(255, 255, 64)');
  });

  it('hsla(60, 100%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 100%, 62.5%, 0)'),
      'rgba(255, 255, 64, 0)'
    );
  });

  it('hsla(60, 100%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 100%, 62.5%, 0.2)'),
      'rgba(255, 255, 64, 0.2)'
    );
  });

  it('hsla(60, 100%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(60, 100%, 62.5%, 1)'),
      'rgb(255, 255, 64)'
    );
  });

  it('hsl(60, 100%, 75%)', () => {
    assert.strictEqual(resolve('hsl(60, 100%, 75%)'), 'rgb(255, 255, 128)');
  });

  it('hsla(60, 100%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 100%, 75%, 0)'),
      'rgba(255, 255, 128, 0)'
    );
  });

  it('hsla(60, 100%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 100%, 75%, 0.2)'),
      'rgba(255, 255, 128, 0.2)'
    );
  });

  it('hsla(60, 100%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(60, 100%, 75%, 1)'), 'rgb(255, 255, 128)');
  });

  it('hsl(60, 100%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(60, 100%, 87.5%)'), 'rgb(255, 255, 191)');
  });

  it('hsla(60, 100%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 100%, 87.5%, 0)'),
      'rgba(255, 255, 191, 0)'
    );
  });

  it('hsla(60, 100%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 100%, 87.5%, 0.2)'),
      'rgba(255, 255, 191, 0.2)'
    );
  });

  it('hsla(60, 100%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(60, 100%, 87.5%, 1)'),
      'rgb(255, 255, 191)'
    );
  });

  it('hsl(60, 100%, 100%)', () => {
    assert.strictEqual(resolve('hsl(60, 100%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(60, 100%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(60, 100%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(60, 100%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(60, 100%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(60, 100%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(60, 100%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(90, 0%, 0%)', () => {
    assert.strictEqual(resolve('hsl(90, 0%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(90, 0%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(90, 0%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(90, 0%, 0%, 0.2)', () => {
    assert.strictEqual(resolve('hsla(90, 0%, 0%, 0.2)'), 'rgba(0, 0, 0, 0.2)');
  });

  it('hsla(90, 0%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 0%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(90, 0%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(90, 0%, 12.5%)'), 'rgb(32, 32, 32)');
  });

  it('hsla(90, 0%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 0%, 12.5%, 0)'),
      'rgba(32, 32, 32, 0)'
    );
  });

  it('hsla(90, 0%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 0%, 12.5%, 0.2)'),
      'rgba(32, 32, 32, 0.2)'
    );
  });

  it('hsla(90, 0%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 0%, 12.5%, 1)'), 'rgb(32, 32, 32)');
  });

  it('hsl(90, 0%, 25%)', () => {
    assert.strictEqual(resolve('hsl(90, 0%, 25%)'), 'rgb(64, 64, 64)');
  });

  it('hsla(90, 0%, 25%, 0)', () => {
    assert.strictEqual(resolve('hsla(90, 0%, 25%, 0)'), 'rgba(64, 64, 64, 0)');
  });

  it('hsla(90, 0%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 0%, 25%, 0.2)'),
      'rgba(64, 64, 64, 0.2)'
    );
  });

  it('hsla(90, 0%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 0%, 25%, 1)'), 'rgb(64, 64, 64)');
  });

  it('hsl(90, 0%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(90, 0%, 37.5%)'), 'rgb(96, 96, 96)');
  });

  it('hsla(90, 0%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 0%, 37.5%, 0)'),
      'rgba(96, 96, 96, 0)'
    );
  });

  it('hsla(90, 0%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 0%, 37.5%, 0.2)'),
      'rgba(96, 96, 96, 0.2)'
    );
  });

  it('hsla(90, 0%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 0%, 37.5%, 1)'), 'rgb(96, 96, 96)');
  });

  it('hsl(90, 0%, 50%)', () => {
    assert.strictEqual(resolve('hsl(90, 0%, 50%)'), 'rgb(128, 128, 128)');
  });

  it('hsla(90, 0%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 0%, 50%, 0)'),
      'rgba(128, 128, 128, 0)'
    );
  });

  it('hsla(90, 0%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 0%, 50%, 0.2)'),
      'rgba(128, 128, 128, 0.2)'
    );
  });

  it('hsla(90, 0%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 0%, 50%, 1)'), 'rgb(128, 128, 128)');
  });

  it('hsl(90, 0%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(90, 0%, 62.5%)'), 'rgb(159, 159, 159)');
  });

  it('hsla(90, 0%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 0%, 62.5%, 0)'),
      'rgba(159, 159, 159, 0)'
    );
  });

  it('hsla(90, 0%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 0%, 62.5%, 0.2)'),
      'rgba(159, 159, 159, 0.2)'
    );
  });

  it('hsla(90, 0%, 62.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 0%, 62.5%, 1)'), 'rgb(159, 159, 159)');
  });

  it('hsl(90, 0%, 75%)', () => {
    assert.strictEqual(resolve('hsl(90, 0%, 75%)'), 'rgb(191, 191, 191)');
  });

  it('hsla(90, 0%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 0%, 75%, 0)'),
      'rgba(191, 191, 191, 0)'
    );
  });

  it('hsla(90, 0%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 0%, 75%, 0.2)'),
      'rgba(191, 191, 191, 0.2)'
    );
  });

  it('hsla(90, 0%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 0%, 75%, 1)'), 'rgb(191, 191, 191)');
  });

  it('hsl(90, 0%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(90, 0%, 87.5%)'), 'rgb(223, 223, 223)');
  });

  it('hsla(90, 0%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 0%, 87.5%, 0)'),
      'rgba(223, 223, 223, 0)'
    );
  });

  it('hsla(90, 0%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 0%, 87.5%, 0.2)'),
      'rgba(223, 223, 223, 0.2)'
    );
  });

  it('hsla(90, 0%, 87.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 0%, 87.5%, 1)'), 'rgb(223, 223, 223)');
  });

  it('hsl(90, 0%, 100%)', () => {
    assert.strictEqual(resolve('hsl(90, 0%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(90, 0%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 0%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(90, 0%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 0%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(90, 0%, 100%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 0%, 100%, 1)'), 'rgb(255, 255, 255)');
  });

  it('hsl(90, 12.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(90, 12.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(90, 12.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(90, 12.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(90, 12.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 12.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(90, 12.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 12.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(90, 12.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(90, 12.5%, 12.5%)'), 'rgb(32, 36, 28)');
  });

  it('hsla(90, 12.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 12.5%, 12.5%, 0)'),
      'rgba(32, 36, 28, 0)'
    );
  });

  it('hsla(90, 12.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 12.5%, 12.5%, 0.2)'),
      'rgba(32, 36, 28, 0.2)'
    );
  });

  it('hsla(90, 12.5%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 12.5%, 12.5%, 1)'), 'rgb(32, 36, 28)');
  });

  it('hsl(90, 12.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(90, 12.5%, 25%)'), 'rgb(64, 72, 56)');
  });

  it('hsla(90, 12.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 12.5%, 25%, 0)'),
      'rgba(64, 72, 56, 0)'
    );
  });

  it('hsla(90, 12.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 12.5%, 25%, 0.2)'),
      'rgba(64, 72, 56, 0.2)'
    );
  });

  it('hsla(90, 12.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 12.5%, 25%, 1)'), 'rgb(64, 72, 56)');
  });

  it('hsl(90, 12.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(90, 12.5%, 37.5%)'), 'rgb(96, 108, 84)');
  });

  it('hsla(90, 12.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 12.5%, 37.5%, 0)'),
      'rgba(96, 108, 84, 0)'
    );
  });

  it('hsla(90, 12.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 12.5%, 37.5%, 0.2)'),
      'rgba(96, 108, 84, 0.2)'
    );
  });

  it('hsla(90, 12.5%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(90, 12.5%, 37.5%, 1)'),
      'rgb(96, 108, 84)'
    );
  });

  it('hsl(90, 12.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(90, 12.5%, 50%)'), 'rgb(128, 143, 112)');
  });

  it('hsla(90, 12.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 12.5%, 50%, 0)'),
      'rgba(128, 143, 112, 0)'
    );
  });

  it('hsla(90, 12.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 12.5%, 50%, 0.2)'),
      'rgba(128, 143, 112, 0.2)'
    );
  });

  it('hsla(90, 12.5%, 50%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(90, 12.5%, 50%, 1)'),
      'rgb(128, 143, 112)'
    );
  });

  it('hsl(90, 12.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(90, 12.5%, 62.5%)'), 'rgb(159, 171, 147)');
  });

  it('hsla(90, 12.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 12.5%, 62.5%, 0)'),
      'rgba(159, 171, 147, 0)'
    );
  });

  it('hsla(90, 12.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 12.5%, 62.5%, 0.2)'),
      'rgba(159, 171, 147, 0.2)'
    );
  });

  it('hsla(90, 12.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(90, 12.5%, 62.5%, 1)'),
      'rgb(159, 171, 147)'
    );
  });

  it('hsl(90, 12.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(90, 12.5%, 75%)'), 'rgb(191, 199, 183)');
  });

  it('hsla(90, 12.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 12.5%, 75%, 0)'),
      'rgba(191, 199, 183, 0)'
    );
  });

  it('hsla(90, 12.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 12.5%, 75%, 0.2)'),
      'rgba(191, 199, 183, 0.2)'
    );
  });

  it('hsla(90, 12.5%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(90, 12.5%, 75%, 1)'),
      'rgb(191, 199, 183)'
    );
  });

  it('hsl(90, 12.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(90, 12.5%, 87.5%)'), 'rgb(223, 227, 219)');
  });

  it('hsla(90, 12.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 12.5%, 87.5%, 0)'),
      'rgba(223, 227, 219, 0)'
    );
  });

  it('hsla(90, 12.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 12.5%, 87.5%, 0.2)'),
      'rgba(223, 227, 219, 0.2)'
    );
  });

  it('hsla(90, 12.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(90, 12.5%, 87.5%, 1)'),
      'rgb(223, 227, 219)'
    );
  });

  it('hsl(90, 12.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(90, 12.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(90, 12.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 12.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(90, 12.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 12.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(90, 12.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(90, 12.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(90, 25%, 0%)', () => {
    assert.strictEqual(resolve('hsl(90, 25%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(90, 25%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(90, 25%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(90, 25%, 0%, 0.2)', () => {
    assert.strictEqual(resolve('hsla(90, 25%, 0%, 0.2)'), 'rgba(0, 0, 0, 0.2)');
  });

  it('hsla(90, 25%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 25%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(90, 25%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(90, 25%, 12.5%)'), 'rgb(32, 40, 24)');
  });

  it('hsla(90, 25%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 25%, 12.5%, 0)'),
      'rgba(32, 40, 24, 0)'
    );
  });

  it('hsla(90, 25%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 25%, 12.5%, 0.2)'),
      'rgba(32, 40, 24, 0.2)'
    );
  });

  it('hsla(90, 25%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 25%, 12.5%, 1)'), 'rgb(32, 40, 24)');
  });

  it('hsl(90, 25%, 25%)', () => {
    assert.strictEqual(resolve('hsl(90, 25%, 25%)'), 'rgb(64, 80, 48)');
  });

  it('hsla(90, 25%, 25%, 0)', () => {
    assert.strictEqual(resolve('hsla(90, 25%, 25%, 0)'), 'rgba(64, 80, 48, 0)');
  });

  it('hsla(90, 25%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 25%, 25%, 0.2)'),
      'rgba(64, 80, 48, 0.2)'
    );
  });

  it('hsla(90, 25%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 25%, 25%, 1)'), 'rgb(64, 80, 48)');
  });

  it('hsl(90, 25%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(90, 25%, 37.5%)'), 'rgb(96, 120, 72)');
  });

  it('hsla(90, 25%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 25%, 37.5%, 0)'),
      'rgba(96, 120, 72, 0)'
    );
  });

  it('hsla(90, 25%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 25%, 37.5%, 0.2)'),
      'rgba(96, 120, 72, 0.2)'
    );
  });

  it('hsla(90, 25%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 25%, 37.5%, 1)'), 'rgb(96, 120, 72)');
  });

  it('hsl(90, 25%, 50%)', () => {
    assert.strictEqual(resolve('hsl(90, 25%, 50%)'), 'rgb(128, 159, 96)');
  });

  it('hsla(90, 25%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 25%, 50%, 0)'),
      'rgba(128, 159, 96, 0)'
    );
  });

  it('hsla(90, 25%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 25%, 50%, 0.2)'),
      'rgba(128, 159, 96, 0.2)'
    );
  });

  it('hsla(90, 25%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 25%, 50%, 1)'), 'rgb(128, 159, 96)');
  });

  it('hsl(90, 25%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(90, 25%, 62.5%)'), 'rgb(159, 183, 135)');
  });

  it('hsla(90, 25%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 25%, 62.5%, 0)'),
      'rgba(159, 183, 135, 0)'
    );
  });

  it('hsla(90, 25%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 25%, 62.5%, 0.2)'),
      'rgba(159, 183, 135, 0.2)'
    );
  });

  it('hsla(90, 25%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(90, 25%, 62.5%, 1)'),
      'rgb(159, 183, 135)'
    );
  });

  it('hsl(90, 25%, 75%)', () => {
    assert.strictEqual(resolve('hsl(90, 25%, 75%)'), 'rgb(191, 207, 175)');
  });

  it('hsla(90, 25%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 25%, 75%, 0)'),
      'rgba(191, 207, 175, 0)'
    );
  });

  it('hsla(90, 25%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 25%, 75%, 0.2)'),
      'rgba(191, 207, 175, 0.2)'
    );
  });

  it('hsla(90, 25%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 25%, 75%, 1)'), 'rgb(191, 207, 175)');
  });

  it('hsl(90, 25%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(90, 25%, 87.5%)'), 'rgb(223, 231, 215)');
  });

  it('hsla(90, 25%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 25%, 87.5%, 0)'),
      'rgba(223, 231, 215, 0)'
    );
  });

  it('hsla(90, 25%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 25%, 87.5%, 0.2)'),
      'rgba(223, 231, 215, 0.2)'
    );
  });

  it('hsla(90, 25%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(90, 25%, 87.5%, 1)'),
      'rgb(223, 231, 215)'
    );
  });

  it('hsl(90, 25%, 100%)', () => {
    assert.strictEqual(resolve('hsl(90, 25%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(90, 25%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 25%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(90, 25%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 25%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(90, 25%, 100%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 25%, 100%, 1)'), 'rgb(255, 255, 255)');
  });

  it('hsl(90, 37.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(90, 37.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(90, 37.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(90, 37.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(90, 37.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 37.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(90, 37.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 37.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(90, 37.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(90, 37.5%, 12.5%)'), 'rgb(32, 44, 20)');
  });

  it('hsla(90, 37.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 37.5%, 12.5%, 0)'),
      'rgba(32, 44, 20, 0)'
    );
  });

  it('hsla(90, 37.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 37.5%, 12.5%, 0.2)'),
      'rgba(32, 44, 20, 0.2)'
    );
  });

  it('hsla(90, 37.5%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 37.5%, 12.5%, 1)'), 'rgb(32, 44, 20)');
  });

  it('hsl(90, 37.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(90, 37.5%, 25%)'), 'rgb(64, 88, 40)');
  });

  it('hsla(90, 37.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 37.5%, 25%, 0)'),
      'rgba(64, 88, 40, 0)'
    );
  });

  it('hsla(90, 37.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 37.5%, 25%, 0.2)'),
      'rgba(64, 88, 40, 0.2)'
    );
  });

  it('hsla(90, 37.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 37.5%, 25%, 1)'), 'rgb(64, 88, 40)');
  });

  it('hsl(90, 37.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(90, 37.5%, 37.5%)'), 'rgb(96, 131, 60)');
  });

  it('hsla(90, 37.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 37.5%, 37.5%, 0)'),
      'rgba(96, 131, 60, 0)'
    );
  });

  it('hsla(90, 37.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 37.5%, 37.5%, 0.2)'),
      'rgba(96, 131, 60, 0.2)'
    );
  });

  it('hsla(90, 37.5%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(90, 37.5%, 37.5%, 1)'),
      'rgb(96, 131, 60)'
    );
  });

  it('hsl(90, 37.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(90, 37.5%, 50%)'), 'rgb(128, 175, 80)');
  });

  it('hsla(90, 37.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 37.5%, 50%, 0)'),
      'rgba(128, 175, 80, 0)'
    );
  });

  it('hsla(90, 37.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 37.5%, 50%, 0.2)'),
      'rgba(128, 175, 80, 0.2)'
    );
  });

  it('hsla(90, 37.5%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 37.5%, 50%, 1)'), 'rgb(128, 175, 80)');
  });

  it('hsl(90, 37.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(90, 37.5%, 62.5%)'), 'rgb(159, 195, 124)');
  });

  it('hsla(90, 37.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 37.5%, 62.5%, 0)'),
      'rgba(159, 195, 124, 0)'
    );
  });

  it('hsla(90, 37.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 37.5%, 62.5%, 0.2)'),
      'rgba(159, 195, 124, 0.2)'
    );
  });

  it('hsla(90, 37.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(90, 37.5%, 62.5%, 1)'),
      'rgb(159, 195, 124)'
    );
  });

  it('hsl(90, 37.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(90, 37.5%, 75%)'), 'rgb(191, 215, 167)');
  });

  it('hsla(90, 37.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 37.5%, 75%, 0)'),
      'rgba(191, 215, 167, 0)'
    );
  });

  it('hsla(90, 37.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 37.5%, 75%, 0.2)'),
      'rgba(191, 215, 167, 0.2)'
    );
  });

  it('hsla(90, 37.5%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(90, 37.5%, 75%, 1)'),
      'rgb(191, 215, 167)'
    );
  });

  it('hsl(90, 37.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(90, 37.5%, 87.5%)'), 'rgb(223, 235, 211)');
  });

  it('hsla(90, 37.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 37.5%, 87.5%, 0)'),
      'rgba(223, 235, 211, 0)'
    );
  });

  it('hsla(90, 37.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 37.5%, 87.5%, 0.2)'),
      'rgba(223, 235, 211, 0.2)'
    );
  });

  it('hsla(90, 37.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(90, 37.5%, 87.5%, 1)'),
      'rgb(223, 235, 211)'
    );
  });

  it('hsl(90, 37.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(90, 37.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(90, 37.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 37.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(90, 37.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 37.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(90, 37.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(90, 37.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(90, 50%, 0%)', () => {
    assert.strictEqual(resolve('hsl(90, 50%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(90, 50%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(90, 50%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(90, 50%, 0%, 0.2)', () => {
    assert.strictEqual(resolve('hsla(90, 50%, 0%, 0.2)'), 'rgba(0, 0, 0, 0.2)');
  });

  it('hsla(90, 50%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 50%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(90, 50%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(90, 50%, 12.5%)'), 'rgb(32, 48, 16)');
  });

  it('hsla(90, 50%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 50%, 12.5%, 0)'),
      'rgba(32, 48, 16, 0)'
    );
  });

  it('hsla(90, 50%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 50%, 12.5%, 0.2)'),
      'rgba(32, 48, 16, 0.2)'
    );
  });

  it('hsla(90, 50%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 50%, 12.5%, 1)'), 'rgb(32, 48, 16)');
  });

  it('hsl(90, 50%, 25%)', () => {
    assert.strictEqual(resolve('hsl(90, 50%, 25%)'), 'rgb(64, 96, 32)');
  });

  it('hsla(90, 50%, 25%, 0)', () => {
    assert.strictEqual(resolve('hsla(90, 50%, 25%, 0)'), 'rgba(64, 96, 32, 0)');
  });

  it('hsla(90, 50%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 50%, 25%, 0.2)'),
      'rgba(64, 96, 32, 0.2)'
    );
  });

  it('hsla(90, 50%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 50%, 25%, 1)'), 'rgb(64, 96, 32)');
  });

  it('hsl(90, 50%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(90, 50%, 37.5%)'), 'rgb(96, 143, 48)');
  });

  it('hsla(90, 50%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 50%, 37.5%, 0)'),
      'rgba(96, 143, 48, 0)'
    );
  });

  it('hsla(90, 50%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 50%, 37.5%, 0.2)'),
      'rgba(96, 143, 48, 0.2)'
    );
  });

  it('hsla(90, 50%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 50%, 37.5%, 1)'), 'rgb(96, 143, 48)');
  });

  it('hsl(90, 50%, 50%)', () => {
    assert.strictEqual(resolve('hsl(90, 50%, 50%)'), 'rgb(128, 191, 64)');
  });

  it('hsla(90, 50%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 50%, 50%, 0)'),
      'rgba(128, 191, 64, 0)'
    );
  });

  it('hsla(90, 50%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 50%, 50%, 0.2)'),
      'rgba(128, 191, 64, 0.2)'
    );
  });

  it('hsla(90, 50%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 50%, 50%, 1)'), 'rgb(128, 191, 64)');
  });

  it('hsl(90, 50%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(90, 50%, 62.5%)'), 'rgb(159, 207, 112)');
  });

  it('hsla(90, 50%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 50%, 62.5%, 0)'),
      'rgba(159, 207, 112, 0)'
    );
  });

  it('hsla(90, 50%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 50%, 62.5%, 0.2)'),
      'rgba(159, 207, 112, 0.2)'
    );
  });

  it('hsla(90, 50%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(90, 50%, 62.5%, 1)'),
      'rgb(159, 207, 112)'
    );
  });

  it('hsl(90, 50%, 75%)', () => {
    assert.strictEqual(resolve('hsl(90, 50%, 75%)'), 'rgb(191, 223, 159)');
  });

  it('hsla(90, 50%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 50%, 75%, 0)'),
      'rgba(191, 223, 159, 0)'
    );
  });

  it('hsla(90, 50%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 50%, 75%, 0.2)'),
      'rgba(191, 223, 159, 0.2)'
    );
  });

  it('hsla(90, 50%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 50%, 75%, 1)'), 'rgb(191, 223, 159)');
  });

  it('hsl(90, 50%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(90, 50%, 87.5%)'), 'rgb(223, 239, 207)');
  });

  it('hsla(90, 50%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 50%, 87.5%, 0)'),
      'rgba(223, 239, 207, 0)'
    );
  });

  it('hsla(90, 50%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 50%, 87.5%, 0.2)'),
      'rgba(223, 239, 207, 0.2)'
    );
  });

  it('hsla(90, 50%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(90, 50%, 87.5%, 1)'),
      'rgb(223, 239, 207)'
    );
  });

  it('hsl(90, 50%, 100%)', () => {
    assert.strictEqual(resolve('hsl(90, 50%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(90, 50%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 50%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(90, 50%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 50%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(90, 50%, 100%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 50%, 100%, 1)'), 'rgb(255, 255, 255)');
  });

  it('hsl(90, 62.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(90, 62.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(90, 62.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(90, 62.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(90, 62.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 62.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(90, 62.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 62.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(90, 62.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(90, 62.5%, 12.5%)'), 'rgb(32, 52, 12)');
  });

  it('hsla(90, 62.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 62.5%, 12.5%, 0)'),
      'rgba(32, 52, 12, 0)'
    );
  });

  it('hsla(90, 62.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 62.5%, 12.5%, 0.2)'),
      'rgba(32, 52, 12, 0.2)'
    );
  });

  it('hsla(90, 62.5%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 62.5%, 12.5%, 1)'), 'rgb(32, 52, 12)');
  });

  it('hsl(90, 62.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(90, 62.5%, 25%)'), 'rgb(64, 104, 24)');
  });

  it('hsla(90, 62.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 62.5%, 25%, 0)'),
      'rgba(64, 104, 24, 0)'
    );
  });

  it('hsla(90, 62.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 62.5%, 25%, 0.2)'),
      'rgba(64, 104, 24, 0.2)'
    );
  });

  it('hsla(90, 62.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 62.5%, 25%, 1)'), 'rgb(64, 104, 24)');
  });

  it('hsl(90, 62.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(90, 62.5%, 37.5%)'), 'rgb(96, 155, 36)');
  });

  it('hsla(90, 62.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 62.5%, 37.5%, 0)'),
      'rgba(96, 155, 36, 0)'
    );
  });

  it('hsla(90, 62.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 62.5%, 37.5%, 0.2)'),
      'rgba(96, 155, 36, 0.2)'
    );
  });

  it('hsla(90, 62.5%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(90, 62.5%, 37.5%, 1)'),
      'rgb(96, 155, 36)'
    );
  });

  it('hsl(90, 62.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(90, 62.5%, 50%)'), 'rgb(128, 207, 48)');
  });

  it('hsla(90, 62.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 62.5%, 50%, 0)'),
      'rgba(128, 207, 48, 0)'
    );
  });

  it('hsla(90, 62.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 62.5%, 50%, 0.2)'),
      'rgba(128, 207, 48, 0.2)'
    );
  });

  it('hsla(90, 62.5%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 62.5%, 50%, 1)'), 'rgb(128, 207, 48)');
  });

  it('hsl(90, 62.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(90, 62.5%, 62.5%)'), 'rgb(159, 219, 100)');
  });

  it('hsla(90, 62.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 62.5%, 62.5%, 0)'),
      'rgba(159, 219, 100, 0)'
    );
  });

  it('hsla(90, 62.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 62.5%, 62.5%, 0.2)'),
      'rgba(159, 219, 100, 0.2)'
    );
  });

  it('hsla(90, 62.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(90, 62.5%, 62.5%, 1)'),
      'rgb(159, 219, 100)'
    );
  });

  it('hsl(90, 62.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(90, 62.5%, 75%)'), 'rgb(191, 231, 151)');
  });

  it('hsla(90, 62.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 62.5%, 75%, 0)'),
      'rgba(191, 231, 151, 0)'
    );
  });

  it('hsla(90, 62.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 62.5%, 75%, 0.2)'),
      'rgba(191, 231, 151, 0.2)'
    );
  });

  it('hsla(90, 62.5%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(90, 62.5%, 75%, 1)'),
      'rgb(191, 231, 151)'
    );
  });

  it('hsl(90, 62.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(90, 62.5%, 87.5%)'), 'rgb(223, 243, 203)');
  });

  it('hsla(90, 62.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 62.5%, 87.5%, 0)'),
      'rgba(223, 243, 203, 0)'
    );
  });

  it('hsla(90, 62.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 62.5%, 87.5%, 0.2)'),
      'rgba(223, 243, 203, 0.2)'
    );
  });

  it('hsla(90, 62.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(90, 62.5%, 87.5%, 1)'),
      'rgb(223, 243, 203)'
    );
  });

  it('hsl(90, 62.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(90, 62.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(90, 62.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 62.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(90, 62.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 62.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(90, 62.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(90, 62.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(90, 75%, 0%)', () => {
    assert.strictEqual(resolve('hsl(90, 75%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(90, 75%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(90, 75%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(90, 75%, 0%, 0.2)', () => {
    assert.strictEqual(resolve('hsla(90, 75%, 0%, 0.2)'), 'rgba(0, 0, 0, 0.2)');
  });

  it('hsla(90, 75%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 75%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(90, 75%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(90, 75%, 12.5%)'), 'rgb(32, 56, 8)');
  });

  it('hsla(90, 75%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 75%, 12.5%, 0)'),
      'rgba(32, 56, 8, 0)'
    );
  });

  it('hsla(90, 75%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 75%, 12.5%, 0.2)'),
      'rgba(32, 56, 8, 0.2)'
    );
  });

  it('hsla(90, 75%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 75%, 12.5%, 1)'), 'rgb(32, 56, 8)');
  });

  it('hsl(90, 75%, 25%)', () => {
    assert.strictEqual(resolve('hsl(90, 75%, 25%)'), 'rgb(64, 112, 16)');
  });

  it('hsla(90, 75%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 75%, 25%, 0)'),
      'rgba(64, 112, 16, 0)'
    );
  });

  it('hsla(90, 75%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 75%, 25%, 0.2)'),
      'rgba(64, 112, 16, 0.2)'
    );
  });

  it('hsla(90, 75%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 75%, 25%, 1)'), 'rgb(64, 112, 16)');
  });

  it('hsl(90, 75%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(90, 75%, 37.5%)'), 'rgb(96, 167, 24)');
  });

  it('hsla(90, 75%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 75%, 37.5%, 0)'),
      'rgba(96, 167, 24, 0)'
    );
  });

  it('hsla(90, 75%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 75%, 37.5%, 0.2)'),
      'rgba(96, 167, 24, 0.2)'
    );
  });

  it('hsla(90, 75%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 75%, 37.5%, 1)'), 'rgb(96, 167, 24)');
  });

  it('hsl(90, 75%, 50%)', () => {
    assert.strictEqual(resolve('hsl(90, 75%, 50%)'), 'rgb(128, 223, 32)');
  });

  it('hsla(90, 75%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 75%, 50%, 0)'),
      'rgba(128, 223, 32, 0)'
    );
  });

  it('hsla(90, 75%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 75%, 50%, 0.2)'),
      'rgba(128, 223, 32, 0.2)'
    );
  });

  it('hsla(90, 75%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 75%, 50%, 1)'), 'rgb(128, 223, 32)');
  });

  it('hsl(90, 75%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(90, 75%, 62.5%)'), 'rgb(159, 231, 88)');
  });

  it('hsla(90, 75%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 75%, 62.5%, 0)'),
      'rgba(159, 231, 88, 0)'
    );
  });

  it('hsla(90, 75%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 75%, 62.5%, 0.2)'),
      'rgba(159, 231, 88, 0.2)'
    );
  });

  it('hsla(90, 75%, 62.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 75%, 62.5%, 1)'), 'rgb(159, 231, 88)');
  });

  it('hsl(90, 75%, 75%)', () => {
    assert.strictEqual(resolve('hsl(90, 75%, 75%)'), 'rgb(191, 239, 143)');
  });

  it('hsla(90, 75%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 75%, 75%, 0)'),
      'rgba(191, 239, 143, 0)'
    );
  });

  it('hsla(90, 75%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 75%, 75%, 0.2)'),
      'rgba(191, 239, 143, 0.2)'
    );
  });

  it('hsla(90, 75%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 75%, 75%, 1)'), 'rgb(191, 239, 143)');
  });

  it('hsl(90, 75%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(90, 75%, 87.5%)'), 'rgb(223, 247, 199)');
  });

  it('hsla(90, 75%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 75%, 87.5%, 0)'),
      'rgba(223, 247, 199, 0)'
    );
  });

  it('hsla(90, 75%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 75%, 87.5%, 0.2)'),
      'rgba(223, 247, 199, 0.2)'
    );
  });

  it('hsla(90, 75%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(90, 75%, 87.5%, 1)'),
      'rgb(223, 247, 199)'
    );
  });

  it('hsl(90, 75%, 100%)', () => {
    assert.strictEqual(resolve('hsl(90, 75%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(90, 75%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 75%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(90, 75%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 75%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(90, 75%, 100%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 75%, 100%, 1)'), 'rgb(255, 255, 255)');
  });

  it('hsl(90, 87.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(90, 87.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(90, 87.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(90, 87.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(90, 87.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 87.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(90, 87.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 87.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(90, 87.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(90, 87.5%, 12.5%)'), 'rgb(32, 60, 4)');
  });

  it('hsla(90, 87.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 87.5%, 12.5%, 0)'),
      'rgba(32, 60, 4, 0)'
    );
  });

  it('hsla(90, 87.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 87.5%, 12.5%, 0.2)'),
      'rgba(32, 60, 4, 0.2)'
    );
  });

  it('hsla(90, 87.5%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 87.5%, 12.5%, 1)'), 'rgb(32, 60, 4)');
  });

  it('hsl(90, 87.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(90, 87.5%, 25%)'), 'rgb(64, 120, 8)');
  });

  it('hsla(90, 87.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 87.5%, 25%, 0)'),
      'rgba(64, 120, 8, 0)'
    );
  });

  it('hsla(90, 87.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 87.5%, 25%, 0.2)'),
      'rgba(64, 120, 8, 0.2)'
    );
  });

  it('hsla(90, 87.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 87.5%, 25%, 1)'), 'rgb(64, 120, 8)');
  });

  it('hsl(90, 87.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(90, 87.5%, 37.5%)'), 'rgb(96, 179, 12)');
  });

  it('hsla(90, 87.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 87.5%, 37.5%, 0)'),
      'rgba(96, 179, 12, 0)'
    );
  });

  it('hsla(90, 87.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 87.5%, 37.5%, 0.2)'),
      'rgba(96, 179, 12, 0.2)'
    );
  });

  it('hsla(90, 87.5%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(90, 87.5%, 37.5%, 1)'),
      'rgb(96, 179, 12)'
    );
  });

  it('hsl(90, 87.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(90, 87.5%, 50%)'), 'rgb(128, 239, 16)');
  });

  it('hsla(90, 87.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 87.5%, 50%, 0)'),
      'rgba(128, 239, 16, 0)'
    );
  });

  it('hsla(90, 87.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 87.5%, 50%, 0.2)'),
      'rgba(128, 239, 16, 0.2)'
    );
  });

  it('hsla(90, 87.5%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 87.5%, 50%, 1)'), 'rgb(128, 239, 16)');
  });

  it('hsl(90, 87.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(90, 87.5%, 62.5%)'), 'rgb(159, 243, 76)');
  });

  it('hsla(90, 87.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 87.5%, 62.5%, 0)'),
      'rgba(159, 243, 76, 0)'
    );
  });

  it('hsla(90, 87.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 87.5%, 62.5%, 0.2)'),
      'rgba(159, 243, 76, 0.2)'
    );
  });

  it('hsla(90, 87.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(90, 87.5%, 62.5%, 1)'),
      'rgb(159, 243, 76)'
    );
  });

  it('hsl(90, 87.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(90, 87.5%, 75%)'), 'rgb(191, 247, 135)');
  });

  it('hsla(90, 87.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 87.5%, 75%, 0)'),
      'rgba(191, 247, 135, 0)'
    );
  });

  it('hsla(90, 87.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 87.5%, 75%, 0.2)'),
      'rgba(191, 247, 135, 0.2)'
    );
  });

  it('hsla(90, 87.5%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(90, 87.5%, 75%, 1)'),
      'rgb(191, 247, 135)'
    );
  });

  it('hsl(90, 87.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(90, 87.5%, 87.5%)'), 'rgb(223, 251, 195)');
  });

  it('hsla(90, 87.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 87.5%, 87.5%, 0)'),
      'rgba(223, 251, 195, 0)'
    );
  });

  it('hsla(90, 87.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 87.5%, 87.5%, 0.2)'),
      'rgba(223, 251, 195, 0.2)'
    );
  });

  it('hsla(90, 87.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(90, 87.5%, 87.5%, 1)'),
      'rgb(223, 251, 195)'
    );
  });

  it('hsl(90, 87.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(90, 87.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(90, 87.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 87.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(90, 87.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 87.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(90, 87.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(90, 87.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(90, 100%, 0%)', () => {
    assert.strictEqual(resolve('hsl(90, 100%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(90, 100%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(90, 100%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(90, 100%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 100%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(90, 100%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 100%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(90, 100%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(90, 100%, 12.5%)'), 'rgb(32, 64, 0)');
  });

  it('hsla(90, 100%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 100%, 12.5%, 0)'),
      'rgba(32, 64, 0, 0)'
    );
  });

  it('hsla(90, 100%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 100%, 12.5%, 0.2)'),
      'rgba(32, 64, 0, 0.2)'
    );
  });

  it('hsla(90, 100%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 100%, 12.5%, 1)'), 'rgb(32, 64, 0)');
  });

  it('hsl(90, 100%, 25%)', () => {
    assert.strictEqual(resolve('hsl(90, 100%, 25%)'), 'rgb(64, 128, 0)');
  });

  it('hsla(90, 100%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 100%, 25%, 0)'),
      'rgba(64, 128, 0, 0)'
    );
  });

  it('hsla(90, 100%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 100%, 25%, 0.2)'),
      'rgba(64, 128, 0, 0.2)'
    );
  });

  it('hsla(90, 100%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 100%, 25%, 1)'), 'rgb(64, 128, 0)');
  });

  it('hsl(90, 100%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(90, 100%, 37.5%)'), 'rgb(96, 191, 0)');
  });

  it('hsla(90, 100%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 100%, 37.5%, 0)'),
      'rgba(96, 191, 0, 0)'
    );
  });

  it('hsla(90, 100%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 100%, 37.5%, 0.2)'),
      'rgba(96, 191, 0, 0.2)'
    );
  });

  it('hsla(90, 100%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 100%, 37.5%, 1)'), 'rgb(96, 191, 0)');
  });

  it('hsl(90, 100%, 50%)', () => {
    assert.strictEqual(resolve('hsl(90, 100%, 50%)'), 'rgb(128, 255, 0)');
  });

  it('hsla(90, 100%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 100%, 50%, 0)'),
      'rgba(128, 255, 0, 0)'
    );
  });

  it('hsla(90, 100%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 100%, 50%, 0.2)'),
      'rgba(128, 255, 0, 0.2)'
    );
  });

  it('hsla(90, 100%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 100%, 50%, 1)'), 'rgb(128, 255, 0)');
  });

  it('hsl(90, 100%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(90, 100%, 62.5%)'), 'rgb(159, 255, 64)');
  });

  it('hsla(90, 100%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 100%, 62.5%, 0)'),
      'rgba(159, 255, 64, 0)'
    );
  });

  it('hsla(90, 100%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 100%, 62.5%, 0.2)'),
      'rgba(159, 255, 64, 0.2)'
    );
  });

  it('hsla(90, 100%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(90, 100%, 62.5%, 1)'),
      'rgb(159, 255, 64)'
    );
  });

  it('hsl(90, 100%, 75%)', () => {
    assert.strictEqual(resolve('hsl(90, 100%, 75%)'), 'rgb(191, 255, 128)');
  });

  it('hsla(90, 100%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 100%, 75%, 0)'),
      'rgba(191, 255, 128, 0)'
    );
  });

  it('hsla(90, 100%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 100%, 75%, 0.2)'),
      'rgba(191, 255, 128, 0.2)'
    );
  });

  it('hsla(90, 100%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(90, 100%, 75%, 1)'), 'rgb(191, 255, 128)');
  });

  it('hsl(90, 100%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(90, 100%, 87.5%)'), 'rgb(223, 255, 191)');
  });

  it('hsla(90, 100%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 100%, 87.5%, 0)'),
      'rgba(223, 255, 191, 0)'
    );
  });

  it('hsla(90, 100%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 100%, 87.5%, 0.2)'),
      'rgba(223, 255, 191, 0.2)'
    );
  });

  it('hsla(90, 100%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(90, 100%, 87.5%, 1)'),
      'rgb(223, 255, 191)'
    );
  });

  it('hsl(90, 100%, 100%)', () => {
    assert.strictEqual(resolve('hsl(90, 100%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(90, 100%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(90, 100%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(90, 100%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(90, 100%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(90, 100%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(90, 100%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(120, 0%, 0%)', () => {
    assert.strictEqual(resolve('hsl(120, 0%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(120, 0%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(120, 0%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(120, 0%, 0%, 0.2)', () => {
    assert.strictEqual(resolve('hsla(120, 0%, 0%, 0.2)'), 'rgba(0, 0, 0, 0.2)');
  });

  it('hsla(120, 0%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 0%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(120, 0%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(120, 0%, 12.5%)'), 'rgb(32, 32, 32)');
  });

  it('hsla(120, 0%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 0%, 12.5%, 0)'),
      'rgba(32, 32, 32, 0)'
    );
  });

  it('hsla(120, 0%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 0%, 12.5%, 0.2)'),
      'rgba(32, 32, 32, 0.2)'
    );
  });

  it('hsla(120, 0%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 0%, 12.5%, 1)'), 'rgb(32, 32, 32)');
  });

  it('hsl(120, 0%, 25%)', () => {
    assert.strictEqual(resolve('hsl(120, 0%, 25%)'), 'rgb(64, 64, 64)');
  });

  it('hsla(120, 0%, 25%, 0)', () => {
    assert.strictEqual(resolve('hsla(120, 0%, 25%, 0)'), 'rgba(64, 64, 64, 0)');
  });

  it('hsla(120, 0%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 0%, 25%, 0.2)'),
      'rgba(64, 64, 64, 0.2)'
    );
  });

  it('hsla(120, 0%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 0%, 25%, 1)'), 'rgb(64, 64, 64)');
  });

  it('hsl(120, 0%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(120, 0%, 37.5%)'), 'rgb(96, 96, 96)');
  });

  it('hsla(120, 0%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 0%, 37.5%, 0)'),
      'rgba(96, 96, 96, 0)'
    );
  });

  it('hsla(120, 0%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 0%, 37.5%, 0.2)'),
      'rgba(96, 96, 96, 0.2)'
    );
  });

  it('hsla(120, 0%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 0%, 37.5%, 1)'), 'rgb(96, 96, 96)');
  });

  it('hsl(120, 0%, 50%)', () => {
    assert.strictEqual(resolve('hsl(120, 0%, 50%)'), 'rgb(128, 128, 128)');
  });

  it('hsla(120, 0%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 0%, 50%, 0)'),
      'rgba(128, 128, 128, 0)'
    );
  });

  it('hsla(120, 0%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 0%, 50%, 0.2)'),
      'rgba(128, 128, 128, 0.2)'
    );
  });

  it('hsla(120, 0%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 0%, 50%, 1)'), 'rgb(128, 128, 128)');
  });

  it('hsl(120, 0%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(120, 0%, 62.5%)'), 'rgb(159, 159, 159)');
  });

  it('hsla(120, 0%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 0%, 62.5%, 0)'),
      'rgba(159, 159, 159, 0)'
    );
  });

  it('hsla(120, 0%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 0%, 62.5%, 0.2)'),
      'rgba(159, 159, 159, 0.2)'
    );
  });

  it('hsla(120, 0%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(120, 0%, 62.5%, 1)'),
      'rgb(159, 159, 159)'
    );
  });

  it('hsl(120, 0%, 75%)', () => {
    assert.strictEqual(resolve('hsl(120, 0%, 75%)'), 'rgb(191, 191, 191)');
  });

  it('hsla(120, 0%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 0%, 75%, 0)'),
      'rgba(191, 191, 191, 0)'
    );
  });

  it('hsla(120, 0%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 0%, 75%, 0.2)'),
      'rgba(191, 191, 191, 0.2)'
    );
  });

  it('hsla(120, 0%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 0%, 75%, 1)'), 'rgb(191, 191, 191)');
  });

  it('hsl(120, 0%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(120, 0%, 87.5%)'), 'rgb(223, 223, 223)');
  });

  it('hsla(120, 0%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 0%, 87.5%, 0)'),
      'rgba(223, 223, 223, 0)'
    );
  });

  it('hsla(120, 0%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 0%, 87.5%, 0.2)'),
      'rgba(223, 223, 223, 0.2)'
    );
  });

  it('hsla(120, 0%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(120, 0%, 87.5%, 1)'),
      'rgb(223, 223, 223)'
    );
  });

  it('hsl(120, 0%, 100%)', () => {
    assert.strictEqual(resolve('hsl(120, 0%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(120, 0%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 0%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(120, 0%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 0%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(120, 0%, 100%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 0%, 100%, 1)'), 'rgb(255, 255, 255)');
  });

  it('hsl(120, 12.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(120, 12.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(120, 12.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(120, 12.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(120, 12.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 12.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(120, 12.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 12.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(120, 12.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(120, 12.5%, 12.5%)'), 'rgb(28, 36, 28)');
  });

  it('hsla(120, 12.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 12.5%, 12.5%, 0)'),
      'rgba(28, 36, 28, 0)'
    );
  });

  it('hsla(120, 12.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 12.5%, 12.5%, 0.2)'),
      'rgba(28, 36, 28, 0.2)'
    );
  });

  it('hsla(120, 12.5%, 12.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(120, 12.5%, 12.5%, 1)'),
      'rgb(28, 36, 28)'
    );
  });

  it('hsl(120, 12.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(120, 12.5%, 25%)'), 'rgb(56, 72, 56)');
  });

  it('hsla(120, 12.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 12.5%, 25%, 0)'),
      'rgba(56, 72, 56, 0)'
    );
  });

  it('hsla(120, 12.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 12.5%, 25%, 0.2)'),
      'rgba(56, 72, 56, 0.2)'
    );
  });

  it('hsla(120, 12.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 12.5%, 25%, 1)'), 'rgb(56, 72, 56)');
  });

  it('hsl(120, 12.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(120, 12.5%, 37.5%)'), 'rgb(84, 108, 84)');
  });

  it('hsla(120, 12.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 12.5%, 37.5%, 0)'),
      'rgba(84, 108, 84, 0)'
    );
  });

  it('hsla(120, 12.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 12.5%, 37.5%, 0.2)'),
      'rgba(84, 108, 84, 0.2)'
    );
  });

  it('hsla(120, 12.5%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(120, 12.5%, 37.5%, 1)'),
      'rgb(84, 108, 84)'
    );
  });

  it('hsl(120, 12.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(120, 12.5%, 50%)'), 'rgb(112, 143, 112)');
  });

  it('hsla(120, 12.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 12.5%, 50%, 0)'),
      'rgba(112, 143, 112, 0)'
    );
  });

  it('hsla(120, 12.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 12.5%, 50%, 0.2)'),
      'rgba(112, 143, 112, 0.2)'
    );
  });

  it('hsla(120, 12.5%, 50%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(120, 12.5%, 50%, 1)'),
      'rgb(112, 143, 112)'
    );
  });

  it('hsl(120, 12.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(120, 12.5%, 62.5%)'), 'rgb(147, 171, 147)');
  });

  it('hsla(120, 12.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 12.5%, 62.5%, 0)'),
      'rgba(147, 171, 147, 0)'
    );
  });

  it('hsla(120, 12.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 12.5%, 62.5%, 0.2)'),
      'rgba(147, 171, 147, 0.2)'
    );
  });

  it('hsla(120, 12.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(120, 12.5%, 62.5%, 1)'),
      'rgb(147, 171, 147)'
    );
  });

  it('hsl(120, 12.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(120, 12.5%, 75%)'), 'rgb(183, 199, 183)');
  });

  it('hsla(120, 12.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 12.5%, 75%, 0)'),
      'rgba(183, 199, 183, 0)'
    );
  });

  it('hsla(120, 12.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 12.5%, 75%, 0.2)'),
      'rgba(183, 199, 183, 0.2)'
    );
  });

  it('hsla(120, 12.5%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(120, 12.5%, 75%, 1)'),
      'rgb(183, 199, 183)'
    );
  });

  it('hsl(120, 12.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(120, 12.5%, 87.5%)'), 'rgb(219, 227, 219)');
  });

  it('hsla(120, 12.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 12.5%, 87.5%, 0)'),
      'rgba(219, 227, 219, 0)'
    );
  });

  it('hsla(120, 12.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 12.5%, 87.5%, 0.2)'),
      'rgba(219, 227, 219, 0.2)'
    );
  });

  it('hsla(120, 12.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(120, 12.5%, 87.5%, 1)'),
      'rgb(219, 227, 219)'
    );
  });

  it('hsl(120, 12.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(120, 12.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(120, 12.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 12.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(120, 12.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 12.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(120, 12.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(120, 12.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(120, 25%, 0%)', () => {
    assert.strictEqual(resolve('hsl(120, 25%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(120, 25%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(120, 25%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(120, 25%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 25%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(120, 25%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 25%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(120, 25%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(120, 25%, 12.5%)'), 'rgb(24, 40, 24)');
  });

  it('hsla(120, 25%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 25%, 12.5%, 0)'),
      'rgba(24, 40, 24, 0)'
    );
  });

  it('hsla(120, 25%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 25%, 12.5%, 0.2)'),
      'rgba(24, 40, 24, 0.2)'
    );
  });

  it('hsla(120, 25%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 25%, 12.5%, 1)'), 'rgb(24, 40, 24)');
  });

  it('hsl(120, 25%, 25%)', () => {
    assert.strictEqual(resolve('hsl(120, 25%, 25%)'), 'rgb(48, 80, 48)');
  });

  it('hsla(120, 25%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 25%, 25%, 0)'),
      'rgba(48, 80, 48, 0)'
    );
  });

  it('hsla(120, 25%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 25%, 25%, 0.2)'),
      'rgba(48, 80, 48, 0.2)'
    );
  });

  it('hsla(120, 25%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 25%, 25%, 1)'), 'rgb(48, 80, 48)');
  });

  it('hsl(120, 25%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(120, 25%, 37.5%)'), 'rgb(72, 120, 72)');
  });

  it('hsla(120, 25%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 25%, 37.5%, 0)'),
      'rgba(72, 120, 72, 0)'
    );
  });

  it('hsla(120, 25%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 25%, 37.5%, 0.2)'),
      'rgba(72, 120, 72, 0.2)'
    );
  });

  it('hsla(120, 25%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 25%, 37.5%, 1)'), 'rgb(72, 120, 72)');
  });

  it('hsl(120, 25%, 50%)', () => {
    assert.strictEqual(resolve('hsl(120, 25%, 50%)'), 'rgb(96, 159, 96)');
  });

  it('hsla(120, 25%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 25%, 50%, 0)'),
      'rgba(96, 159, 96, 0)'
    );
  });

  it('hsla(120, 25%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 25%, 50%, 0.2)'),
      'rgba(96, 159, 96, 0.2)'
    );
  });

  it('hsla(120, 25%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 25%, 50%, 1)'), 'rgb(96, 159, 96)');
  });

  it('hsl(120, 25%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(120, 25%, 62.5%)'), 'rgb(135, 183, 135)');
  });

  it('hsla(120, 25%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 25%, 62.5%, 0)'),
      'rgba(135, 183, 135, 0)'
    );
  });

  it('hsla(120, 25%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 25%, 62.5%, 0.2)'),
      'rgba(135, 183, 135, 0.2)'
    );
  });

  it('hsla(120, 25%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(120, 25%, 62.5%, 1)'),
      'rgb(135, 183, 135)'
    );
  });

  it('hsl(120, 25%, 75%)', () => {
    assert.strictEqual(resolve('hsl(120, 25%, 75%)'), 'rgb(175, 207, 175)');
  });

  it('hsla(120, 25%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 25%, 75%, 0)'),
      'rgba(175, 207, 175, 0)'
    );
  });

  it('hsla(120, 25%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 25%, 75%, 0.2)'),
      'rgba(175, 207, 175, 0.2)'
    );
  });

  it('hsla(120, 25%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 25%, 75%, 1)'), 'rgb(175, 207, 175)');
  });

  it('hsl(120, 25%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(120, 25%, 87.5%)'), 'rgb(215, 231, 215)');
  });

  it('hsla(120, 25%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 25%, 87.5%, 0)'),
      'rgba(215, 231, 215, 0)'
    );
  });

  it('hsla(120, 25%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 25%, 87.5%, 0.2)'),
      'rgba(215, 231, 215, 0.2)'
    );
  });

  it('hsla(120, 25%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(120, 25%, 87.5%, 1)'),
      'rgb(215, 231, 215)'
    );
  });

  it('hsl(120, 25%, 100%)', () => {
    assert.strictEqual(resolve('hsl(120, 25%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(120, 25%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 25%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(120, 25%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 25%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(120, 25%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(120, 25%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(120, 37.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(120, 37.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(120, 37.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(120, 37.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(120, 37.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 37.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(120, 37.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 37.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(120, 37.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(120, 37.5%, 12.5%)'), 'rgb(20, 44, 20)');
  });

  it('hsla(120, 37.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 37.5%, 12.5%, 0)'),
      'rgba(20, 44, 20, 0)'
    );
  });

  it('hsla(120, 37.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 37.5%, 12.5%, 0.2)'),
      'rgba(20, 44, 20, 0.2)'
    );
  });

  it('hsla(120, 37.5%, 12.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(120, 37.5%, 12.5%, 1)'),
      'rgb(20, 44, 20)'
    );
  });

  it('hsl(120, 37.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(120, 37.5%, 25%)'), 'rgb(40, 88, 40)');
  });

  it('hsla(120, 37.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 37.5%, 25%, 0)'),
      'rgba(40, 88, 40, 0)'
    );
  });

  it('hsla(120, 37.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 37.5%, 25%, 0.2)'),
      'rgba(40, 88, 40, 0.2)'
    );
  });

  it('hsla(120, 37.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 37.5%, 25%, 1)'), 'rgb(40, 88, 40)');
  });

  it('hsl(120, 37.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(120, 37.5%, 37.5%)'), 'rgb(60, 131, 60)');
  });

  it('hsla(120, 37.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 37.5%, 37.5%, 0)'),
      'rgba(60, 131, 60, 0)'
    );
  });

  it('hsla(120, 37.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 37.5%, 37.5%, 0.2)'),
      'rgba(60, 131, 60, 0.2)'
    );
  });

  it('hsla(120, 37.5%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(120, 37.5%, 37.5%, 1)'),
      'rgb(60, 131, 60)'
    );
  });

  it('hsl(120, 37.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(120, 37.5%, 50%)'), 'rgb(80, 175, 80)');
  });

  it('hsla(120, 37.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 37.5%, 50%, 0)'),
      'rgba(80, 175, 80, 0)'
    );
  });

  it('hsla(120, 37.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 37.5%, 50%, 0.2)'),
      'rgba(80, 175, 80, 0.2)'
    );
  });

  it('hsla(120, 37.5%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 37.5%, 50%, 1)'), 'rgb(80, 175, 80)');
  });

  it('hsl(120, 37.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(120, 37.5%, 62.5%)'), 'rgb(124, 195, 124)');
  });

  it('hsla(120, 37.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 37.5%, 62.5%, 0)'),
      'rgba(124, 195, 124, 0)'
    );
  });

  it('hsla(120, 37.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 37.5%, 62.5%, 0.2)'),
      'rgba(124, 195, 124, 0.2)'
    );
  });

  it('hsla(120, 37.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(120, 37.5%, 62.5%, 1)'),
      'rgb(124, 195, 124)'
    );
  });

  it('hsl(120, 37.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(120, 37.5%, 75%)'), 'rgb(167, 215, 167)');
  });

  it('hsla(120, 37.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 37.5%, 75%, 0)'),
      'rgba(167, 215, 167, 0)'
    );
  });

  it('hsla(120, 37.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 37.5%, 75%, 0.2)'),
      'rgba(167, 215, 167, 0.2)'
    );
  });

  it('hsla(120, 37.5%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(120, 37.5%, 75%, 1)'),
      'rgb(167, 215, 167)'
    );
  });

  it('hsl(120, 37.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(120, 37.5%, 87.5%)'), 'rgb(211, 235, 211)');
  });

  it('hsla(120, 37.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 37.5%, 87.5%, 0)'),
      'rgba(211, 235, 211, 0)'
    );
  });

  it('hsla(120, 37.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 37.5%, 87.5%, 0.2)'),
      'rgba(211, 235, 211, 0.2)'
    );
  });

  it('hsla(120, 37.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(120, 37.5%, 87.5%, 1)'),
      'rgb(211, 235, 211)'
    );
  });

  it('hsl(120, 37.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(120, 37.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(120, 37.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 37.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(120, 37.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 37.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(120, 37.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(120, 37.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(120, 50%, 0%)', () => {
    assert.strictEqual(resolve('hsl(120, 50%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(120, 50%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(120, 50%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(120, 50%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 50%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(120, 50%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 50%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(120, 50%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(120, 50%, 12.5%)'), 'rgb(16, 48, 16)');
  });

  it('hsla(120, 50%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 50%, 12.5%, 0)'),
      'rgba(16, 48, 16, 0)'
    );
  });

  it('hsla(120, 50%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 50%, 12.5%, 0.2)'),
      'rgba(16, 48, 16, 0.2)'
    );
  });

  it('hsla(120, 50%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 50%, 12.5%, 1)'), 'rgb(16, 48, 16)');
  });

  it('hsl(120, 50%, 25%)', () => {
    assert.strictEqual(resolve('hsl(120, 50%, 25%)'), 'rgb(32, 96, 32)');
  });

  it('hsla(120, 50%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 50%, 25%, 0)'),
      'rgba(32, 96, 32, 0)'
    );
  });

  it('hsla(120, 50%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 50%, 25%, 0.2)'),
      'rgba(32, 96, 32, 0.2)'
    );
  });

  it('hsla(120, 50%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 50%, 25%, 1)'), 'rgb(32, 96, 32)');
  });

  it('hsl(120, 50%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(120, 50%, 37.5%)'), 'rgb(48, 143, 48)');
  });

  it('hsla(120, 50%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 50%, 37.5%, 0)'),
      'rgba(48, 143, 48, 0)'
    );
  });

  it('hsla(120, 50%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 50%, 37.5%, 0.2)'),
      'rgba(48, 143, 48, 0.2)'
    );
  });

  it('hsla(120, 50%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 50%, 37.5%, 1)'), 'rgb(48, 143, 48)');
  });

  it('hsl(120, 50%, 50%)', () => {
    assert.strictEqual(resolve('hsl(120, 50%, 50%)'), 'rgb(64, 191, 64)');
  });

  it('hsla(120, 50%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 50%, 50%, 0)'),
      'rgba(64, 191, 64, 0)'
    );
  });

  it('hsla(120, 50%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 50%, 50%, 0.2)'),
      'rgba(64, 191, 64, 0.2)'
    );
  });

  it('hsla(120, 50%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 50%, 50%, 1)'), 'rgb(64, 191, 64)');
  });

  it('hsl(120, 50%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(120, 50%, 62.5%)'), 'rgb(112, 207, 112)');
  });

  it('hsla(120, 50%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 50%, 62.5%, 0)'),
      'rgba(112, 207, 112, 0)'
    );
  });

  it('hsla(120, 50%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 50%, 62.5%, 0.2)'),
      'rgba(112, 207, 112, 0.2)'
    );
  });

  it('hsla(120, 50%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(120, 50%, 62.5%, 1)'),
      'rgb(112, 207, 112)'
    );
  });

  it('hsl(120, 50%, 75%)', () => {
    assert.strictEqual(resolve('hsl(120, 50%, 75%)'), 'rgb(159, 223, 159)');
  });

  it('hsla(120, 50%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 50%, 75%, 0)'),
      'rgba(159, 223, 159, 0)'
    );
  });

  it('hsla(120, 50%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 50%, 75%, 0.2)'),
      'rgba(159, 223, 159, 0.2)'
    );
  });

  it('hsla(120, 50%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 50%, 75%, 1)'), 'rgb(159, 223, 159)');
  });

  it('hsl(120, 50%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(120, 50%, 87.5%)'), 'rgb(207, 239, 207)');
  });

  it('hsla(120, 50%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 50%, 87.5%, 0)'),
      'rgba(207, 239, 207, 0)'
    );
  });

  it('hsla(120, 50%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 50%, 87.5%, 0.2)'),
      'rgba(207, 239, 207, 0.2)'
    );
  });

  it('hsla(120, 50%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(120, 50%, 87.5%, 1)'),
      'rgb(207, 239, 207)'
    );
  });

  it('hsl(120, 50%, 100%)', () => {
    assert.strictEqual(resolve('hsl(120, 50%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(120, 50%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 50%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(120, 50%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 50%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(120, 50%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(120, 50%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(120, 62.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(120, 62.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(120, 62.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(120, 62.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(120, 62.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 62.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(120, 62.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 62.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(120, 62.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(120, 62.5%, 12.5%)'), 'rgb(12, 52, 12)');
  });

  it('hsla(120, 62.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 62.5%, 12.5%, 0)'),
      'rgba(12, 52, 12, 0)'
    );
  });

  it('hsla(120, 62.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 62.5%, 12.5%, 0.2)'),
      'rgba(12, 52, 12, 0.2)'
    );
  });

  it('hsla(120, 62.5%, 12.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(120, 62.5%, 12.5%, 1)'),
      'rgb(12, 52, 12)'
    );
  });

  it('hsl(120, 62.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(120, 62.5%, 25%)'), 'rgb(24, 104, 24)');
  });

  it('hsla(120, 62.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 62.5%, 25%, 0)'),
      'rgba(24, 104, 24, 0)'
    );
  });

  it('hsla(120, 62.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 62.5%, 25%, 0.2)'),
      'rgba(24, 104, 24, 0.2)'
    );
  });

  it('hsla(120, 62.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 62.5%, 25%, 1)'), 'rgb(24, 104, 24)');
  });

  it('hsl(120, 62.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(120, 62.5%, 37.5%)'), 'rgb(36, 155, 36)');
  });

  it('hsla(120, 62.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 62.5%, 37.5%, 0)'),
      'rgba(36, 155, 36, 0)'
    );
  });

  it('hsla(120, 62.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 62.5%, 37.5%, 0.2)'),
      'rgba(36, 155, 36, 0.2)'
    );
  });

  it('hsla(120, 62.5%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(120, 62.5%, 37.5%, 1)'),
      'rgb(36, 155, 36)'
    );
  });

  it('hsl(120, 62.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(120, 62.5%, 50%)'), 'rgb(48, 207, 48)');
  });

  it('hsla(120, 62.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 62.5%, 50%, 0)'),
      'rgba(48, 207, 48, 0)'
    );
  });

  it('hsla(120, 62.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 62.5%, 50%, 0.2)'),
      'rgba(48, 207, 48, 0.2)'
    );
  });

  it('hsla(120, 62.5%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 62.5%, 50%, 1)'), 'rgb(48, 207, 48)');
  });

  it('hsl(120, 62.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(120, 62.5%, 62.5%)'), 'rgb(100, 219, 100)');
  });

  it('hsla(120, 62.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 62.5%, 62.5%, 0)'),
      'rgba(100, 219, 100, 0)'
    );
  });

  it('hsla(120, 62.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 62.5%, 62.5%, 0.2)'),
      'rgba(100, 219, 100, 0.2)'
    );
  });

  it('hsla(120, 62.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(120, 62.5%, 62.5%, 1)'),
      'rgb(100, 219, 100)'
    );
  });

  it('hsl(120, 62.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(120, 62.5%, 75%)'), 'rgb(151, 231, 151)');
  });

  it('hsla(120, 62.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 62.5%, 75%, 0)'),
      'rgba(151, 231, 151, 0)'
    );
  });

  it('hsla(120, 62.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 62.5%, 75%, 0.2)'),
      'rgba(151, 231, 151, 0.2)'
    );
  });

  it('hsla(120, 62.5%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(120, 62.5%, 75%, 1)'),
      'rgb(151, 231, 151)'
    );
  });

  it('hsl(120, 62.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(120, 62.5%, 87.5%)'), 'rgb(203, 243, 203)');
  });

  it('hsla(120, 62.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 62.5%, 87.5%, 0)'),
      'rgba(203, 243, 203, 0)'
    );
  });

  it('hsla(120, 62.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 62.5%, 87.5%, 0.2)'),
      'rgba(203, 243, 203, 0.2)'
    );
  });

  it('hsla(120, 62.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(120, 62.5%, 87.5%, 1)'),
      'rgb(203, 243, 203)'
    );
  });

  it('hsl(120, 62.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(120, 62.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(120, 62.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 62.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(120, 62.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 62.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(120, 62.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(120, 62.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(120, 75%, 0%)', () => {
    assert.strictEqual(resolve('hsl(120, 75%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(120, 75%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(120, 75%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(120, 75%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 75%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(120, 75%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 75%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(120, 75%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(120, 75%, 12.5%)'), 'rgb(8, 56, 8)');
  });

  it('hsla(120, 75%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 75%, 12.5%, 0)'),
      'rgba(8, 56, 8, 0)'
    );
  });

  it('hsla(120, 75%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 75%, 12.5%, 0.2)'),
      'rgba(8, 56, 8, 0.2)'
    );
  });

  it('hsla(120, 75%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 75%, 12.5%, 1)'), 'rgb(8, 56, 8)');
  });

  it('hsl(120, 75%, 25%)', () => {
    assert.strictEqual(resolve('hsl(120, 75%, 25%)'), 'rgb(16, 112, 16)');
  });

  it('hsla(120, 75%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 75%, 25%, 0)'),
      'rgba(16, 112, 16, 0)'
    );
  });

  it('hsla(120, 75%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 75%, 25%, 0.2)'),
      'rgba(16, 112, 16, 0.2)'
    );
  });

  it('hsla(120, 75%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 75%, 25%, 1)'), 'rgb(16, 112, 16)');
  });

  it('hsl(120, 75%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(120, 75%, 37.5%)'), 'rgb(24, 167, 24)');
  });

  it('hsla(120, 75%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 75%, 37.5%, 0)'),
      'rgba(24, 167, 24, 0)'
    );
  });

  it('hsla(120, 75%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 75%, 37.5%, 0.2)'),
      'rgba(24, 167, 24, 0.2)'
    );
  });

  it('hsla(120, 75%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 75%, 37.5%, 1)'), 'rgb(24, 167, 24)');
  });

  it('hsl(120, 75%, 50%)', () => {
    assert.strictEqual(resolve('hsl(120, 75%, 50%)'), 'rgb(32, 223, 32)');
  });

  it('hsla(120, 75%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 75%, 50%, 0)'),
      'rgba(32, 223, 32, 0)'
    );
  });

  it('hsla(120, 75%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 75%, 50%, 0.2)'),
      'rgba(32, 223, 32, 0.2)'
    );
  });

  it('hsla(120, 75%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 75%, 50%, 1)'), 'rgb(32, 223, 32)');
  });

  it('hsl(120, 75%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(120, 75%, 62.5%)'), 'rgb(88, 231, 88)');
  });

  it('hsla(120, 75%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 75%, 62.5%, 0)'),
      'rgba(88, 231, 88, 0)'
    );
  });

  it('hsla(120, 75%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 75%, 62.5%, 0.2)'),
      'rgba(88, 231, 88, 0.2)'
    );
  });

  it('hsla(120, 75%, 62.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 75%, 62.5%, 1)'), 'rgb(88, 231, 88)');
  });

  it('hsl(120, 75%, 75%)', () => {
    assert.strictEqual(resolve('hsl(120, 75%, 75%)'), 'rgb(143, 239, 143)');
  });

  it('hsla(120, 75%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 75%, 75%, 0)'),
      'rgba(143, 239, 143, 0)'
    );
  });

  it('hsla(120, 75%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 75%, 75%, 0.2)'),
      'rgba(143, 239, 143, 0.2)'
    );
  });

  it('hsla(120, 75%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 75%, 75%, 1)'), 'rgb(143, 239, 143)');
  });

  it('hsl(120, 75%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(120, 75%, 87.5%)'), 'rgb(199, 247, 199)');
  });

  it('hsla(120, 75%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 75%, 87.5%, 0)'),
      'rgba(199, 247, 199, 0)'
    );
  });

  it('hsla(120, 75%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 75%, 87.5%, 0.2)'),
      'rgba(199, 247, 199, 0.2)'
    );
  });

  it('hsla(120, 75%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(120, 75%, 87.5%, 1)'),
      'rgb(199, 247, 199)'
    );
  });

  it('hsl(120, 75%, 100%)', () => {
    assert.strictEqual(resolve('hsl(120, 75%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(120, 75%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 75%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(120, 75%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 75%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(120, 75%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(120, 75%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(120, 87.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(120, 87.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(120, 87.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(120, 87.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(120, 87.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 87.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(120, 87.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 87.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(120, 87.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(120, 87.5%, 12.5%)'), 'rgb(4, 60, 4)');
  });

  it('hsla(120, 87.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 87.5%, 12.5%, 0)'),
      'rgba(4, 60, 4, 0)'
    );
  });

  it('hsla(120, 87.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 87.5%, 12.5%, 0.2)'),
      'rgba(4, 60, 4, 0.2)'
    );
  });

  it('hsla(120, 87.5%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 87.5%, 12.5%, 1)'), 'rgb(4, 60, 4)');
  });

  it('hsl(120, 87.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(120, 87.5%, 25%)'), 'rgb(8, 120, 8)');
  });

  it('hsla(120, 87.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 87.5%, 25%, 0)'),
      'rgba(8, 120, 8, 0)'
    );
  });

  it('hsla(120, 87.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 87.5%, 25%, 0.2)'),
      'rgba(8, 120, 8, 0.2)'
    );
  });

  it('hsla(120, 87.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 87.5%, 25%, 1)'), 'rgb(8, 120, 8)');
  });

  it('hsl(120, 87.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(120, 87.5%, 37.5%)'), 'rgb(12, 179, 12)');
  });

  it('hsla(120, 87.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 87.5%, 37.5%, 0)'),
      'rgba(12, 179, 12, 0)'
    );
  });

  it('hsla(120, 87.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 87.5%, 37.5%, 0.2)'),
      'rgba(12, 179, 12, 0.2)'
    );
  });

  it('hsla(120, 87.5%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(120, 87.5%, 37.5%, 1)'),
      'rgb(12, 179, 12)'
    );
  });

  it('hsl(120, 87.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(120, 87.5%, 50%)'), 'rgb(16, 239, 16)');
  });

  it('hsla(120, 87.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 87.5%, 50%, 0)'),
      'rgba(16, 239, 16, 0)'
    );
  });

  it('hsla(120, 87.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 87.5%, 50%, 0.2)'),
      'rgba(16, 239, 16, 0.2)'
    );
  });

  it('hsla(120, 87.5%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 87.5%, 50%, 1)'), 'rgb(16, 239, 16)');
  });

  it('hsl(120, 87.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(120, 87.5%, 62.5%)'), 'rgb(76, 243, 76)');
  });

  it('hsla(120, 87.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 87.5%, 62.5%, 0)'),
      'rgba(76, 243, 76, 0)'
    );
  });

  it('hsla(120, 87.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 87.5%, 62.5%, 0.2)'),
      'rgba(76, 243, 76, 0.2)'
    );
  });

  it('hsla(120, 87.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(120, 87.5%, 62.5%, 1)'),
      'rgb(76, 243, 76)'
    );
  });

  it('hsl(120, 87.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(120, 87.5%, 75%)'), 'rgb(135, 247, 135)');
  });

  it('hsla(120, 87.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 87.5%, 75%, 0)'),
      'rgba(135, 247, 135, 0)'
    );
  });

  it('hsla(120, 87.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 87.5%, 75%, 0.2)'),
      'rgba(135, 247, 135, 0.2)'
    );
  });

  it('hsla(120, 87.5%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(120, 87.5%, 75%, 1)'),
      'rgb(135, 247, 135)'
    );
  });

  it('hsl(120, 87.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(120, 87.5%, 87.5%)'), 'rgb(195, 251, 195)');
  });

  it('hsla(120, 87.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 87.5%, 87.5%, 0)'),
      'rgba(195, 251, 195, 0)'
    );
  });

  it('hsla(120, 87.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 87.5%, 87.5%, 0.2)'),
      'rgba(195, 251, 195, 0.2)'
    );
  });

  it('hsla(120, 87.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(120, 87.5%, 87.5%, 1)'),
      'rgb(195, 251, 195)'
    );
  });

  it('hsl(120, 87.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(120, 87.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(120, 87.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 87.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(120, 87.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 87.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(120, 87.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(120, 87.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(120, 100%, 0%)', () => {
    assert.strictEqual(resolve('hsl(120, 100%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(120, 100%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(120, 100%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(120, 100%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 100%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(120, 100%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 100%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(120, 100%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(120, 100%, 12.5%)'), 'rgb(0, 64, 0)');
  });

  it('hsla(120, 100%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 100%, 12.5%, 0)'),
      'rgba(0, 64, 0, 0)'
    );
  });

  it('hsla(120, 100%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 100%, 12.5%, 0.2)'),
      'rgba(0, 64, 0, 0.2)'
    );
  });

  it('hsla(120, 100%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 100%, 12.5%, 1)'), 'rgb(0, 64, 0)');
  });

  it('hsl(120, 100%, 25%)', () => {
    assert.strictEqual(resolve('hsl(120, 100%, 25%)'), 'rgb(0, 128, 0)');
  });

  it('hsla(120, 100%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 100%, 25%, 0)'),
      'rgba(0, 128, 0, 0)'
    );
  });

  it('hsla(120, 100%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 100%, 25%, 0.2)'),
      'rgba(0, 128, 0, 0.2)'
    );
  });

  it('hsla(120, 100%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 100%, 25%, 1)'), 'rgb(0, 128, 0)');
  });

  it('hsl(120, 100%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(120, 100%, 37.5%)'), 'rgb(0, 191, 0)');
  });

  it('hsla(120, 100%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 100%, 37.5%, 0)'),
      'rgba(0, 191, 0, 0)'
    );
  });

  it('hsla(120, 100%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 100%, 37.5%, 0.2)'),
      'rgba(0, 191, 0, 0.2)'
    );
  });

  it('hsla(120, 100%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 100%, 37.5%, 1)'), 'rgb(0, 191, 0)');
  });

  it('hsl(120, 100%, 50%)', () => {
    assert.strictEqual(resolve('hsl(120, 100%, 50%)'), 'rgb(0, 255, 0)');
  });

  it('hsla(120, 100%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 100%, 50%, 0)'),
      'rgba(0, 255, 0, 0)'
    );
  });

  it('hsla(120, 100%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 100%, 50%, 0.2)'),
      'rgba(0, 255, 0, 0.2)'
    );
  });

  it('hsla(120, 100%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(120, 100%, 50%, 1)'), 'rgb(0, 255, 0)');
  });

  it('hsl(120, 100%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(120, 100%, 62.5%)'), 'rgb(64, 255, 64)');
  });

  it('hsla(120, 100%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 100%, 62.5%, 0)'),
      'rgba(64, 255, 64, 0)'
    );
  });

  it('hsla(120, 100%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 100%, 62.5%, 0.2)'),
      'rgba(64, 255, 64, 0.2)'
    );
  });

  it('hsla(120, 100%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(120, 100%, 62.5%, 1)'),
      'rgb(64, 255, 64)'
    );
  });

  it('hsl(120, 100%, 75%)', () => {
    assert.strictEqual(resolve('hsl(120, 100%, 75%)'), 'rgb(128, 255, 128)');
  });

  it('hsla(120, 100%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 100%, 75%, 0)'),
      'rgba(128, 255, 128, 0)'
    );
  });

  it('hsla(120, 100%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 100%, 75%, 0.2)'),
      'rgba(128, 255, 128, 0.2)'
    );
  });

  it('hsla(120, 100%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(120, 100%, 75%, 1)'),
      'rgb(128, 255, 128)'
    );
  });

  it('hsl(120, 100%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(120, 100%, 87.5%)'), 'rgb(191, 255, 191)');
  });

  it('hsla(120, 100%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 100%, 87.5%, 0)'),
      'rgba(191, 255, 191, 0)'
    );
  });

  it('hsla(120, 100%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 100%, 87.5%, 0.2)'),
      'rgba(191, 255, 191, 0.2)'
    );
  });

  it('hsla(120, 100%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(120, 100%, 87.5%, 1)'),
      'rgb(191, 255, 191)'
    );
  });

  it('hsl(120, 100%, 100%)', () => {
    assert.strictEqual(resolve('hsl(120, 100%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(120, 100%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(120, 100%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(120, 100%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(120, 100%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(120, 100%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(120, 100%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(180, 0%, 0%)', () => {
    assert.strictEqual(resolve('hsl(180, 0%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(180, 0%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(180, 0%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(180, 0%, 0%, 0.2)', () => {
    assert.strictEqual(resolve('hsla(180, 0%, 0%, 0.2)'), 'rgba(0, 0, 0, 0.2)');
  });

  it('hsla(180, 0%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(180, 0%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(180, 0%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(180, 0%, 12.5%)'), 'rgb(32, 32, 32)');
  });

  it('hsla(180, 0%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 0%, 12.5%, 0)'),
      'rgba(32, 32, 32, 0)'
    );
  });

  it('hsla(180, 0%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 0%, 12.5%, 0.2)'),
      'rgba(32, 32, 32, 0.2)'
    );
  });

  it('hsla(180, 0%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(180, 0%, 12.5%, 1)'), 'rgb(32, 32, 32)');
  });

  it('hsl(180, 0%, 25%)', () => {
    assert.strictEqual(resolve('hsl(180, 0%, 25%)'), 'rgb(64, 64, 64)');
  });

  it('hsla(180, 0%, 25%, 0)', () => {
    assert.strictEqual(resolve('hsla(180, 0%, 25%, 0)'), 'rgba(64, 64, 64, 0)');
  });

  it('hsla(180, 0%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 0%, 25%, 0.2)'),
      'rgba(64, 64, 64, 0.2)'
    );
  });

  it('hsla(180, 0%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(180, 0%, 25%, 1)'), 'rgb(64, 64, 64)');
  });

  it('hsl(180, 0%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(180, 0%, 37.5%)'), 'rgb(96, 96, 96)');
  });

  it('hsla(180, 0%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 0%, 37.5%, 0)'),
      'rgba(96, 96, 96, 0)'
    );
  });

  it('hsla(180, 0%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 0%, 37.5%, 0.2)'),
      'rgba(96, 96, 96, 0.2)'
    );
  });

  it('hsla(180, 0%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(180, 0%, 37.5%, 1)'), 'rgb(96, 96, 96)');
  });

  it('hsl(180, 0%, 50%)', () => {
    assert.strictEqual(resolve('hsl(180, 0%, 50%)'), 'rgb(128, 128, 128)');
  });

  it('hsla(180, 0%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 0%, 50%, 0)'),
      'rgba(128, 128, 128, 0)'
    );
  });

  it('hsla(180, 0%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 0%, 50%, 0.2)'),
      'rgba(128, 128, 128, 0.2)'
    );
  });

  it('hsla(180, 0%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(180, 0%, 50%, 1)'), 'rgb(128, 128, 128)');
  });

  it('hsl(180, 0%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(180, 0%, 62.5%)'), 'rgb(159, 159, 159)');
  });

  it('hsla(180, 0%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 0%, 62.5%, 0)'),
      'rgba(159, 159, 159, 0)'
    );
  });

  it('hsla(180, 0%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 0%, 62.5%, 0.2)'),
      'rgba(159, 159, 159, 0.2)'
    );
  });

  it('hsla(180, 0%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 0%, 62.5%, 1)'),
      'rgb(159, 159, 159)'
    );
  });

  it('hsl(180, 0%, 75%)', () => {
    assert.strictEqual(resolve('hsl(180, 0%, 75%)'), 'rgb(191, 191, 191)');
  });

  it('hsla(180, 0%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 0%, 75%, 0)'),
      'rgba(191, 191, 191, 0)'
    );
  });

  it('hsla(180, 0%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 0%, 75%, 0.2)'),
      'rgba(191, 191, 191, 0.2)'
    );
  });

  it('hsla(180, 0%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(180, 0%, 75%, 1)'), 'rgb(191, 191, 191)');
  });

  it('hsl(180, 0%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(180, 0%, 87.5%)'), 'rgb(223, 223, 223)');
  });

  it('hsla(180, 0%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 0%, 87.5%, 0)'),
      'rgba(223, 223, 223, 0)'
    );
  });

  it('hsla(180, 0%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 0%, 87.5%, 0.2)'),
      'rgba(223, 223, 223, 0.2)'
    );
  });

  it('hsla(180, 0%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 0%, 87.5%, 1)'),
      'rgb(223, 223, 223)'
    );
  });

  it('hsl(180, 0%, 100%)', () => {
    assert.strictEqual(resolve('hsl(180, 0%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(180, 0%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 0%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(180, 0%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 0%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(180, 0%, 100%, 1)', () => {
    assert.strictEqual(resolve('hsla(180, 0%, 100%, 1)'), 'rgb(255, 255, 255)');
  });

  it('hsl(180, 12.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(180, 12.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(180, 12.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(180, 12.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(180, 12.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 12.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(180, 12.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(180, 12.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(180, 12.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(180, 12.5%, 12.5%)'), 'rgb(28, 36, 36)');
  });

  it('hsla(180, 12.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 12.5%, 12.5%, 0)'),
      'rgba(28, 36, 36, 0)'
    );
  });

  it('hsla(180, 12.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 12.5%, 12.5%, 0.2)'),
      'rgba(28, 36, 36, 0.2)'
    );
  });

  it('hsla(180, 12.5%, 12.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 12.5%, 12.5%, 1)'),
      'rgb(28, 36, 36)'
    );
  });

  it('hsl(180, 12.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(180, 12.5%, 25%)'), 'rgb(56, 72, 72)');
  });

  it('hsla(180, 12.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 12.5%, 25%, 0)'),
      'rgba(56, 72, 72, 0)'
    );
  });

  it('hsla(180, 12.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 12.5%, 25%, 0.2)'),
      'rgba(56, 72, 72, 0.2)'
    );
  });

  it('hsla(180, 12.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(180, 12.5%, 25%, 1)'), 'rgb(56, 72, 72)');
  });

  it('hsl(180, 12.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(180, 12.5%, 37.5%)'), 'rgb(84, 108, 108)');
  });

  it('hsla(180, 12.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 12.5%, 37.5%, 0)'),
      'rgba(84, 108, 108, 0)'
    );
  });

  it('hsla(180, 12.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 12.5%, 37.5%, 0.2)'),
      'rgba(84, 108, 108, 0.2)'
    );
  });

  it('hsla(180, 12.5%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 12.5%, 37.5%, 1)'),
      'rgb(84, 108, 108)'
    );
  });

  it('hsl(180, 12.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(180, 12.5%, 50%)'), 'rgb(112, 143, 143)');
  });

  it('hsla(180, 12.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 12.5%, 50%, 0)'),
      'rgba(112, 143, 143, 0)'
    );
  });

  it('hsla(180, 12.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 12.5%, 50%, 0.2)'),
      'rgba(112, 143, 143, 0.2)'
    );
  });

  it('hsla(180, 12.5%, 50%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 12.5%, 50%, 1)'),
      'rgb(112, 143, 143)'
    );
  });

  it('hsl(180, 12.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(180, 12.5%, 62.5%)'), 'rgb(147, 171, 171)');
  });

  it('hsla(180, 12.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 12.5%, 62.5%, 0)'),
      'rgba(147, 171, 171, 0)'
    );
  });

  it('hsla(180, 12.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 12.5%, 62.5%, 0.2)'),
      'rgba(147, 171, 171, 0.2)'
    );
  });

  it('hsla(180, 12.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 12.5%, 62.5%, 1)'),
      'rgb(147, 171, 171)'
    );
  });

  it('hsl(180, 12.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(180, 12.5%, 75%)'), 'rgb(183, 199, 199)');
  });

  it('hsla(180, 12.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 12.5%, 75%, 0)'),
      'rgba(183, 199, 199, 0)'
    );
  });

  it('hsla(180, 12.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 12.5%, 75%, 0.2)'),
      'rgba(183, 199, 199, 0.2)'
    );
  });

  it('hsla(180, 12.5%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 12.5%, 75%, 1)'),
      'rgb(183, 199, 199)'
    );
  });

  it('hsl(180, 12.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(180, 12.5%, 87.5%)'), 'rgb(219, 227, 227)');
  });

  it('hsla(180, 12.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 12.5%, 87.5%, 0)'),
      'rgba(219, 227, 227, 0)'
    );
  });

  it('hsla(180, 12.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 12.5%, 87.5%, 0.2)'),
      'rgba(219, 227, 227, 0.2)'
    );
  });

  it('hsla(180, 12.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 12.5%, 87.5%, 1)'),
      'rgb(219, 227, 227)'
    );
  });

  it('hsl(180, 12.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(180, 12.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(180, 12.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 12.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(180, 12.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 12.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(180, 12.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 12.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(180, 25%, 0%)', () => {
    assert.strictEqual(resolve('hsl(180, 25%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(180, 25%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(180, 25%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(180, 25%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 25%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(180, 25%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(180, 25%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(180, 25%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(180, 25%, 12.5%)'), 'rgb(24, 40, 40)');
  });

  it('hsla(180, 25%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 25%, 12.5%, 0)'),
      'rgba(24, 40, 40, 0)'
    );
  });

  it('hsla(180, 25%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 25%, 12.5%, 0.2)'),
      'rgba(24, 40, 40, 0.2)'
    );
  });

  it('hsla(180, 25%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(180, 25%, 12.5%, 1)'), 'rgb(24, 40, 40)');
  });

  it('hsl(180, 25%, 25%)', () => {
    assert.strictEqual(resolve('hsl(180, 25%, 25%)'), 'rgb(48, 80, 80)');
  });

  it('hsla(180, 25%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 25%, 25%, 0)'),
      'rgba(48, 80, 80, 0)'
    );
  });

  it('hsla(180, 25%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 25%, 25%, 0.2)'),
      'rgba(48, 80, 80, 0.2)'
    );
  });

  it('hsla(180, 25%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(180, 25%, 25%, 1)'), 'rgb(48, 80, 80)');
  });

  it('hsl(180, 25%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(180, 25%, 37.5%)'), 'rgb(72, 120, 120)');
  });

  it('hsla(180, 25%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 25%, 37.5%, 0)'),
      'rgba(72, 120, 120, 0)'
    );
  });

  it('hsla(180, 25%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 25%, 37.5%, 0.2)'),
      'rgba(72, 120, 120, 0.2)'
    );
  });

  it('hsla(180, 25%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 25%, 37.5%, 1)'),
      'rgb(72, 120, 120)'
    );
  });

  it('hsl(180, 25%, 50%)', () => {
    assert.strictEqual(resolve('hsl(180, 25%, 50%)'), 'rgb(96, 159, 159)');
  });

  it('hsla(180, 25%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 25%, 50%, 0)'),
      'rgba(96, 159, 159, 0)'
    );
  });

  it('hsla(180, 25%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 25%, 50%, 0.2)'),
      'rgba(96, 159, 159, 0.2)'
    );
  });

  it('hsla(180, 25%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(180, 25%, 50%, 1)'), 'rgb(96, 159, 159)');
  });

  it('hsl(180, 25%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(180, 25%, 62.5%)'), 'rgb(135, 183, 183)');
  });

  it('hsla(180, 25%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 25%, 62.5%, 0)'),
      'rgba(135, 183, 183, 0)'
    );
  });

  it('hsla(180, 25%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 25%, 62.5%, 0.2)'),
      'rgba(135, 183, 183, 0.2)'
    );
  });

  it('hsla(180, 25%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 25%, 62.5%, 1)'),
      'rgb(135, 183, 183)'
    );
  });

  it('hsl(180, 25%, 75%)', () => {
    assert.strictEqual(resolve('hsl(180, 25%, 75%)'), 'rgb(175, 207, 207)');
  });

  it('hsla(180, 25%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 25%, 75%, 0)'),
      'rgba(175, 207, 207, 0)'
    );
  });

  it('hsla(180, 25%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 25%, 75%, 0.2)'),
      'rgba(175, 207, 207, 0.2)'
    );
  });

  it('hsla(180, 25%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(180, 25%, 75%, 1)'), 'rgb(175, 207, 207)');
  });

  it('hsl(180, 25%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(180, 25%, 87.5%)'), 'rgb(215, 231, 231)');
  });

  it('hsla(180, 25%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 25%, 87.5%, 0)'),
      'rgba(215, 231, 231, 0)'
    );
  });

  it('hsla(180, 25%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 25%, 87.5%, 0.2)'),
      'rgba(215, 231, 231, 0.2)'
    );
  });

  it('hsla(180, 25%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 25%, 87.5%, 1)'),
      'rgb(215, 231, 231)'
    );
  });

  it('hsl(180, 25%, 100%)', () => {
    assert.strictEqual(resolve('hsl(180, 25%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(180, 25%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 25%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(180, 25%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 25%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(180, 25%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 25%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(180, 37.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(180, 37.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(180, 37.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(180, 37.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(180, 37.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 37.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(180, 37.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(180, 37.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(180, 37.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(180, 37.5%, 12.5%)'), 'rgb(20, 44, 44)');
  });

  it('hsla(180, 37.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 37.5%, 12.5%, 0)'),
      'rgba(20, 44, 44, 0)'
    );
  });

  it('hsla(180, 37.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 37.5%, 12.5%, 0.2)'),
      'rgba(20, 44, 44, 0.2)'
    );
  });

  it('hsla(180, 37.5%, 12.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 37.5%, 12.5%, 1)'),
      'rgb(20, 44, 44)'
    );
  });

  it('hsl(180, 37.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(180, 37.5%, 25%)'), 'rgb(40, 88, 88)');
  });

  it('hsla(180, 37.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 37.5%, 25%, 0)'),
      'rgba(40, 88, 88, 0)'
    );
  });

  it('hsla(180, 37.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 37.5%, 25%, 0.2)'),
      'rgba(40, 88, 88, 0.2)'
    );
  });

  it('hsla(180, 37.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(180, 37.5%, 25%, 1)'), 'rgb(40, 88, 88)');
  });

  it('hsl(180, 37.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(180, 37.5%, 37.5%)'), 'rgb(60, 131, 131)');
  });

  it('hsla(180, 37.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 37.5%, 37.5%, 0)'),
      'rgba(60, 131, 131, 0)'
    );
  });

  it('hsla(180, 37.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 37.5%, 37.5%, 0.2)'),
      'rgba(60, 131, 131, 0.2)'
    );
  });

  it('hsla(180, 37.5%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 37.5%, 37.5%, 1)'),
      'rgb(60, 131, 131)'
    );
  });

  it('hsl(180, 37.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(180, 37.5%, 50%)'), 'rgb(80, 175, 175)');
  });

  it('hsla(180, 37.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 37.5%, 50%, 0)'),
      'rgba(80, 175, 175, 0)'
    );
  });

  it('hsla(180, 37.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 37.5%, 50%, 0.2)'),
      'rgba(80, 175, 175, 0.2)'
    );
  });

  it('hsla(180, 37.5%, 50%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 37.5%, 50%, 1)'),
      'rgb(80, 175, 175)'
    );
  });

  it('hsl(180, 37.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(180, 37.5%, 62.5%)'), 'rgb(124, 195, 195)');
  });

  it('hsla(180, 37.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 37.5%, 62.5%, 0)'),
      'rgba(124, 195, 195, 0)'
    );
  });

  it('hsla(180, 37.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 37.5%, 62.5%, 0.2)'),
      'rgba(124, 195, 195, 0.2)'
    );
  });

  it('hsla(180, 37.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 37.5%, 62.5%, 1)'),
      'rgb(124, 195, 195)'
    );
  });

  it('hsl(180, 37.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(180, 37.5%, 75%)'), 'rgb(167, 215, 215)');
  });

  it('hsla(180, 37.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 37.5%, 75%, 0)'),
      'rgba(167, 215, 215, 0)'
    );
  });

  it('hsla(180, 37.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 37.5%, 75%, 0.2)'),
      'rgba(167, 215, 215, 0.2)'
    );
  });

  it('hsla(180, 37.5%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 37.5%, 75%, 1)'),
      'rgb(167, 215, 215)'
    );
  });

  it('hsl(180, 37.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(180, 37.5%, 87.5%)'), 'rgb(211, 235, 235)');
  });

  it('hsla(180, 37.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 37.5%, 87.5%, 0)'),
      'rgba(211, 235, 235, 0)'
    );
  });

  it('hsla(180, 37.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 37.5%, 87.5%, 0.2)'),
      'rgba(211, 235, 235, 0.2)'
    );
  });

  it('hsla(180, 37.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 37.5%, 87.5%, 1)'),
      'rgb(211, 235, 235)'
    );
  });

  it('hsl(180, 37.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(180, 37.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(180, 37.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 37.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(180, 37.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 37.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(180, 37.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 37.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(180, 50%, 0%)', () => {
    assert.strictEqual(resolve('hsl(180, 50%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(180, 50%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(180, 50%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(180, 50%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 50%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(180, 50%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(180, 50%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(180, 50%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(180, 50%, 12.5%)'), 'rgb(16, 48, 48)');
  });

  it('hsla(180, 50%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 50%, 12.5%, 0)'),
      'rgba(16, 48, 48, 0)'
    );
  });

  it('hsla(180, 50%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 50%, 12.5%, 0.2)'),
      'rgba(16, 48, 48, 0.2)'
    );
  });

  it('hsla(180, 50%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(180, 50%, 12.5%, 1)'), 'rgb(16, 48, 48)');
  });

  it('hsl(180, 50%, 25%)', () => {
    assert.strictEqual(resolve('hsl(180, 50%, 25%)'), 'rgb(32, 96, 96)');
  });

  it('hsla(180, 50%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 50%, 25%, 0)'),
      'rgba(32, 96, 96, 0)'
    );
  });

  it('hsla(180, 50%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 50%, 25%, 0.2)'),
      'rgba(32, 96, 96, 0.2)'
    );
  });

  it('hsla(180, 50%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(180, 50%, 25%, 1)'), 'rgb(32, 96, 96)');
  });

  it('hsl(180, 50%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(180, 50%, 37.5%)'), 'rgb(48, 143, 143)');
  });

  it('hsla(180, 50%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 50%, 37.5%, 0)'),
      'rgba(48, 143, 143, 0)'
    );
  });

  it('hsla(180, 50%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 50%, 37.5%, 0.2)'),
      'rgba(48, 143, 143, 0.2)'
    );
  });

  it('hsla(180, 50%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 50%, 37.5%, 1)'),
      'rgb(48, 143, 143)'
    );
  });

  it('hsl(180, 50%, 50%)', () => {
    assert.strictEqual(resolve('hsl(180, 50%, 50%)'), 'rgb(64, 191, 191)');
  });

  it('hsla(180, 50%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 50%, 50%, 0)'),
      'rgba(64, 191, 191, 0)'
    );
  });

  it('hsla(180, 50%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 50%, 50%, 0.2)'),
      'rgba(64, 191, 191, 0.2)'
    );
  });

  it('hsla(180, 50%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(180, 50%, 50%, 1)'), 'rgb(64, 191, 191)');
  });

  it('hsl(180, 50%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(180, 50%, 62.5%)'), 'rgb(112, 207, 207)');
  });

  it('hsla(180, 50%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 50%, 62.5%, 0)'),
      'rgba(112, 207, 207, 0)'
    );
  });

  it('hsla(180, 50%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 50%, 62.5%, 0.2)'),
      'rgba(112, 207, 207, 0.2)'
    );
  });

  it('hsla(180, 50%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 50%, 62.5%, 1)'),
      'rgb(112, 207, 207)'
    );
  });

  it('hsl(180, 50%, 75%)', () => {
    assert.strictEqual(resolve('hsl(180, 50%, 75%)'), 'rgb(159, 223, 223)');
  });

  it('hsla(180, 50%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 50%, 75%, 0)'),
      'rgba(159, 223, 223, 0)'
    );
  });

  it('hsla(180, 50%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 50%, 75%, 0.2)'),
      'rgba(159, 223, 223, 0.2)'
    );
  });

  it('hsla(180, 50%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(180, 50%, 75%, 1)'), 'rgb(159, 223, 223)');
  });

  it('hsl(180, 50%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(180, 50%, 87.5%)'), 'rgb(207, 239, 239)');
  });

  it('hsla(180, 50%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 50%, 87.5%, 0)'),
      'rgba(207, 239, 239, 0)'
    );
  });

  it('hsla(180, 50%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 50%, 87.5%, 0.2)'),
      'rgba(207, 239, 239, 0.2)'
    );
  });

  it('hsla(180, 50%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 50%, 87.5%, 1)'),
      'rgb(207, 239, 239)'
    );
  });

  it('hsl(180, 50%, 100%)', () => {
    assert.strictEqual(resolve('hsl(180, 50%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(180, 50%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 50%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(180, 50%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 50%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(180, 50%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 50%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(180, 62.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(180, 62.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(180, 62.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(180, 62.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(180, 62.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 62.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(180, 62.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(180, 62.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(180, 62.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(180, 62.5%, 12.5%)'), 'rgb(12, 52, 52)');
  });

  it('hsla(180, 62.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 62.5%, 12.5%, 0)'),
      'rgba(12, 52, 52, 0)'
    );
  });

  it('hsla(180, 62.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 62.5%, 12.5%, 0.2)'),
      'rgba(12, 52, 52, 0.2)'
    );
  });

  it('hsla(180, 62.5%, 12.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 62.5%, 12.5%, 1)'),
      'rgb(12, 52, 52)'
    );
  });

  it('hsl(180, 62.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(180, 62.5%, 25%)'), 'rgb(24, 104, 104)');
  });

  it('hsla(180, 62.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 62.5%, 25%, 0)'),
      'rgba(24, 104, 104, 0)'
    );
  });

  it('hsla(180, 62.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 62.5%, 25%, 0.2)'),
      'rgba(24, 104, 104, 0.2)'
    );
  });

  it('hsla(180, 62.5%, 25%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 62.5%, 25%, 1)'),
      'rgb(24, 104, 104)'
    );
  });

  it('hsl(180, 62.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(180, 62.5%, 37.5%)'), 'rgb(36, 155, 155)');
  });

  it('hsla(180, 62.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 62.5%, 37.5%, 0)'),
      'rgba(36, 155, 155, 0)'
    );
  });

  it('hsla(180, 62.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 62.5%, 37.5%, 0.2)'),
      'rgba(36, 155, 155, 0.2)'
    );
  });

  it('hsla(180, 62.5%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 62.5%, 37.5%, 1)'),
      'rgb(36, 155, 155)'
    );
  });

  it('hsl(180, 62.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(180, 62.5%, 50%)'), 'rgb(48, 207, 207)');
  });

  it('hsla(180, 62.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 62.5%, 50%, 0)'),
      'rgba(48, 207, 207, 0)'
    );
  });

  it('hsla(180, 62.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 62.5%, 50%, 0.2)'),
      'rgba(48, 207, 207, 0.2)'
    );
  });

  it('hsla(180, 62.5%, 50%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 62.5%, 50%, 1)'),
      'rgb(48, 207, 207)'
    );
  });

  it('hsl(180, 62.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(180, 62.5%, 62.5%)'), 'rgb(100, 219, 219)');
  });

  it('hsla(180, 62.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 62.5%, 62.5%, 0)'),
      'rgba(100, 219, 219, 0)'
    );
  });

  it('hsla(180, 62.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 62.5%, 62.5%, 0.2)'),
      'rgba(100, 219, 219, 0.2)'
    );
  });

  it('hsla(180, 62.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 62.5%, 62.5%, 1)'),
      'rgb(100, 219, 219)'
    );
  });

  it('hsl(180, 62.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(180, 62.5%, 75%)'), 'rgb(151, 231, 231)');
  });

  it('hsla(180, 62.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 62.5%, 75%, 0)'),
      'rgba(151, 231, 231, 0)'
    );
  });

  it('hsla(180, 62.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 62.5%, 75%, 0.2)'),
      'rgba(151, 231, 231, 0.2)'
    );
  });

  it('hsla(180, 62.5%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 62.5%, 75%, 1)'),
      'rgb(151, 231, 231)'
    );
  });

  it('hsl(180, 62.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(180, 62.5%, 87.5%)'), 'rgb(203, 243, 243)');
  });

  it('hsla(180, 62.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 62.5%, 87.5%, 0)'),
      'rgba(203, 243, 243, 0)'
    );
  });

  it('hsla(180, 62.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 62.5%, 87.5%, 0.2)'),
      'rgba(203, 243, 243, 0.2)'
    );
  });

  it('hsla(180, 62.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 62.5%, 87.5%, 1)'),
      'rgb(203, 243, 243)'
    );
  });

  it('hsl(180, 62.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(180, 62.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(180, 62.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 62.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(180, 62.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 62.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(180, 62.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 62.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(180, 75%, 0%)', () => {
    assert.strictEqual(resolve('hsl(180, 75%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(180, 75%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(180, 75%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(180, 75%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 75%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(180, 75%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(180, 75%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(180, 75%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(180, 75%, 12.5%)'), 'rgb(8, 56, 56)');
  });

  it('hsla(180, 75%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 75%, 12.5%, 0)'),
      'rgba(8, 56, 56, 0)'
    );
  });

  it('hsla(180, 75%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 75%, 12.5%, 0.2)'),
      'rgba(8, 56, 56, 0.2)'
    );
  });

  it('hsla(180, 75%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(180, 75%, 12.5%, 1)'), 'rgb(8, 56, 56)');
  });

  it('hsl(180, 75%, 25%)', () => {
    assert.strictEqual(resolve('hsl(180, 75%, 25%)'), 'rgb(16, 112, 112)');
  });

  it('hsla(180, 75%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 75%, 25%, 0)'),
      'rgba(16, 112, 112, 0)'
    );
  });

  it('hsla(180, 75%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 75%, 25%, 0.2)'),
      'rgba(16, 112, 112, 0.2)'
    );
  });

  it('hsla(180, 75%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(180, 75%, 25%, 1)'), 'rgb(16, 112, 112)');
  });

  it('hsl(180, 75%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(180, 75%, 37.5%)'), 'rgb(24, 167, 167)');
  });

  it('hsla(180, 75%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 75%, 37.5%, 0)'),
      'rgba(24, 167, 167, 0)'
    );
  });

  it('hsla(180, 75%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 75%, 37.5%, 0.2)'),
      'rgba(24, 167, 167, 0.2)'
    );
  });

  it('hsla(180, 75%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 75%, 37.5%, 1)'),
      'rgb(24, 167, 167)'
    );
  });

  it('hsl(180, 75%, 50%)', () => {
    assert.strictEqual(resolve('hsl(180, 75%, 50%)'), 'rgb(32, 223, 223)');
  });

  it('hsla(180, 75%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 75%, 50%, 0)'),
      'rgba(32, 223, 223, 0)'
    );
  });

  it('hsla(180, 75%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 75%, 50%, 0.2)'),
      'rgba(32, 223, 223, 0.2)'
    );
  });

  it('hsla(180, 75%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(180, 75%, 50%, 1)'), 'rgb(32, 223, 223)');
  });

  it('hsl(180, 75%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(180, 75%, 62.5%)'), 'rgb(88, 231, 231)');
  });

  it('hsla(180, 75%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 75%, 62.5%, 0)'),
      'rgba(88, 231, 231, 0)'
    );
  });

  it('hsla(180, 75%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 75%, 62.5%, 0.2)'),
      'rgba(88, 231, 231, 0.2)'
    );
  });

  it('hsla(180, 75%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 75%, 62.5%, 1)'),
      'rgb(88, 231, 231)'
    );
  });

  it('hsl(180, 75%, 75%)', () => {
    assert.strictEqual(resolve('hsl(180, 75%, 75%)'), 'rgb(143, 239, 239)');
  });

  it('hsla(180, 75%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 75%, 75%, 0)'),
      'rgba(143, 239, 239, 0)'
    );
  });

  it('hsla(180, 75%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 75%, 75%, 0.2)'),
      'rgba(143, 239, 239, 0.2)'
    );
  });

  it('hsla(180, 75%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(180, 75%, 75%, 1)'), 'rgb(143, 239, 239)');
  });

  it('hsl(180, 75%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(180, 75%, 87.5%)'), 'rgb(199, 247, 247)');
  });

  it('hsla(180, 75%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 75%, 87.5%, 0)'),
      'rgba(199, 247, 247, 0)'
    );
  });

  it('hsla(180, 75%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 75%, 87.5%, 0.2)'),
      'rgba(199, 247, 247, 0.2)'
    );
  });

  it('hsla(180, 75%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 75%, 87.5%, 1)'),
      'rgb(199, 247, 247)'
    );
  });

  it('hsl(180, 75%, 100%)', () => {
    assert.strictEqual(resolve('hsl(180, 75%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(180, 75%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 75%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(180, 75%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 75%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(180, 75%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 75%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(180, 87.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(180, 87.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(180, 87.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(180, 87.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(180, 87.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 87.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(180, 87.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(180, 87.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(180, 87.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(180, 87.5%, 12.5%)'), 'rgb(4, 60, 60)');
  });

  it('hsla(180, 87.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 87.5%, 12.5%, 0)'),
      'rgba(4, 60, 60, 0)'
    );
  });

  it('hsla(180, 87.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 87.5%, 12.5%, 0.2)'),
      'rgba(4, 60, 60, 0.2)'
    );
  });

  it('hsla(180, 87.5%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(180, 87.5%, 12.5%, 1)'), 'rgb(4, 60, 60)');
  });

  it('hsl(180, 87.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(180, 87.5%, 25%)'), 'rgb(8, 120, 120)');
  });

  it('hsla(180, 87.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 87.5%, 25%, 0)'),
      'rgba(8, 120, 120, 0)'
    );
  });

  it('hsla(180, 87.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 87.5%, 25%, 0.2)'),
      'rgba(8, 120, 120, 0.2)'
    );
  });

  it('hsla(180, 87.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(180, 87.5%, 25%, 1)'), 'rgb(8, 120, 120)');
  });

  it('hsl(180, 87.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(180, 87.5%, 37.5%)'), 'rgb(12, 179, 179)');
  });

  it('hsla(180, 87.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 87.5%, 37.5%, 0)'),
      'rgba(12, 179, 179, 0)'
    );
  });

  it('hsla(180, 87.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 87.5%, 37.5%, 0.2)'),
      'rgba(12, 179, 179, 0.2)'
    );
  });

  it('hsla(180, 87.5%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 87.5%, 37.5%, 1)'),
      'rgb(12, 179, 179)'
    );
  });

  it('hsl(180, 87.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(180, 87.5%, 50%)'), 'rgb(16, 239, 239)');
  });

  it('hsla(180, 87.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 87.5%, 50%, 0)'),
      'rgba(16, 239, 239, 0)'
    );
  });

  it('hsla(180, 87.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 87.5%, 50%, 0.2)'),
      'rgba(16, 239, 239, 0.2)'
    );
  });

  it('hsla(180, 87.5%, 50%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 87.5%, 50%, 1)'),
      'rgb(16, 239, 239)'
    );
  });

  it('hsl(180, 87.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(180, 87.5%, 62.5%)'), 'rgb(76, 243, 243)');
  });

  it('hsla(180, 87.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 87.5%, 62.5%, 0)'),
      'rgba(76, 243, 243, 0)'
    );
  });

  it('hsla(180, 87.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 87.5%, 62.5%, 0.2)'),
      'rgba(76, 243, 243, 0.2)'
    );
  });

  it('hsla(180, 87.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 87.5%, 62.5%, 1)'),
      'rgb(76, 243, 243)'
    );
  });

  it('hsl(180, 87.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(180, 87.5%, 75%)'), 'rgb(135, 247, 247)');
  });

  it('hsla(180, 87.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 87.5%, 75%, 0)'),
      'rgba(135, 247, 247, 0)'
    );
  });

  it('hsla(180, 87.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 87.5%, 75%, 0.2)'),
      'rgba(135, 247, 247, 0.2)'
    );
  });

  it('hsla(180, 87.5%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 87.5%, 75%, 1)'),
      'rgb(135, 247, 247)'
    );
  });

  it('hsl(180, 87.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(180, 87.5%, 87.5%)'), 'rgb(195, 251, 251)');
  });

  it('hsla(180, 87.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 87.5%, 87.5%, 0)'),
      'rgba(195, 251, 251, 0)'
    );
  });

  it('hsla(180, 87.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 87.5%, 87.5%, 0.2)'),
      'rgba(195, 251, 251, 0.2)'
    );
  });

  it('hsla(180, 87.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 87.5%, 87.5%, 1)'),
      'rgb(195, 251, 251)'
    );
  });

  it('hsl(180, 87.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(180, 87.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(180, 87.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 87.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(180, 87.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 87.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(180, 87.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 87.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(180, 100%, 0%)', () => {
    assert.strictEqual(resolve('hsl(180, 100%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(180, 100%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(180, 100%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(180, 100%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 100%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(180, 100%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(180, 100%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(180, 100%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(180, 100%, 12.5%)'), 'rgb(0, 64, 64)');
  });

  it('hsla(180, 100%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 100%, 12.5%, 0)'),
      'rgba(0, 64, 64, 0)'
    );
  });

  it('hsla(180, 100%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 100%, 12.5%, 0.2)'),
      'rgba(0, 64, 64, 0.2)'
    );
  });

  it('hsla(180, 100%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(180, 100%, 12.5%, 1)'), 'rgb(0, 64, 64)');
  });

  it('hsl(180, 100%, 25%)', () => {
    assert.strictEqual(resolve('hsl(180, 100%, 25%)'), 'rgb(0, 128, 128)');
  });

  it('hsla(180, 100%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 100%, 25%, 0)'),
      'rgba(0, 128, 128, 0)'
    );
  });

  it('hsla(180, 100%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 100%, 25%, 0.2)'),
      'rgba(0, 128, 128, 0.2)'
    );
  });

  it('hsla(180, 100%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(180, 100%, 25%, 1)'), 'rgb(0, 128, 128)');
  });

  it('hsl(180, 100%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(180, 100%, 37.5%)'), 'rgb(0, 191, 191)');
  });

  it('hsla(180, 100%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 100%, 37.5%, 0)'),
      'rgba(0, 191, 191, 0)'
    );
  });

  it('hsla(180, 100%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 100%, 37.5%, 0.2)'),
      'rgba(0, 191, 191, 0.2)'
    );
  });

  it('hsla(180, 100%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 100%, 37.5%, 1)'),
      'rgb(0, 191, 191)'
    );
  });

  it('hsl(180, 100%, 50%)', () => {
    assert.strictEqual(resolve('hsl(180, 100%, 50%)'), 'rgb(0, 255, 255)');
  });

  it('hsla(180, 100%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 100%, 50%, 0)'),
      'rgba(0, 255, 255, 0)'
    );
  });

  it('hsla(180, 100%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 100%, 50%, 0.2)'),
      'rgba(0, 255, 255, 0.2)'
    );
  });

  it('hsla(180, 100%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(180, 100%, 50%, 1)'), 'rgb(0, 255, 255)');
  });

  it('hsl(180, 100%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(180, 100%, 62.5%)'), 'rgb(64, 255, 255)');
  });

  it('hsla(180, 100%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 100%, 62.5%, 0)'),
      'rgba(64, 255, 255, 0)'
    );
  });

  it('hsla(180, 100%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 100%, 62.5%, 0.2)'),
      'rgba(64, 255, 255, 0.2)'
    );
  });

  it('hsla(180, 100%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 100%, 62.5%, 1)'),
      'rgb(64, 255, 255)'
    );
  });

  it('hsl(180, 100%, 75%)', () => {
    assert.strictEqual(resolve('hsl(180, 100%, 75%)'), 'rgb(128, 255, 255)');
  });

  it('hsla(180, 100%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 100%, 75%, 0)'),
      'rgba(128, 255, 255, 0)'
    );
  });

  it('hsla(180, 100%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 100%, 75%, 0.2)'),
      'rgba(128, 255, 255, 0.2)'
    );
  });

  it('hsla(180, 100%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 100%, 75%, 1)'),
      'rgb(128, 255, 255)'
    );
  });

  it('hsl(180, 100%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(180, 100%, 87.5%)'), 'rgb(191, 255, 255)');
  });

  it('hsla(180, 100%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 100%, 87.5%, 0)'),
      'rgba(191, 255, 255, 0)'
    );
  });

  it('hsla(180, 100%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 100%, 87.5%, 0.2)'),
      'rgba(191, 255, 255, 0.2)'
    );
  });

  it('hsla(180, 100%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 100%, 87.5%, 1)'),
      'rgb(191, 255, 255)'
    );
  });

  it('hsl(180, 100%, 100%)', () => {
    assert.strictEqual(resolve('hsl(180, 100%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(180, 100%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(180, 100%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(180, 100%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(180, 100%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(180, 100%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(180, 100%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(210, 0%, 0%)', () => {
    assert.strictEqual(resolve('hsl(210, 0%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(210, 0%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(210, 0%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(210, 0%, 0%, 0.2)', () => {
    assert.strictEqual(resolve('hsla(210, 0%, 0%, 0.2)'), 'rgba(0, 0, 0, 0.2)');
  });

  it('hsla(210, 0%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(210, 0%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(210, 0%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(210, 0%, 12.5%)'), 'rgb(32, 32, 32)');
  });

  it('hsla(210, 0%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 0%, 12.5%, 0)'),
      'rgba(32, 32, 32, 0)'
    );
  });

  it('hsla(210, 0%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 0%, 12.5%, 0.2)'),
      'rgba(32, 32, 32, 0.2)'
    );
  });

  it('hsla(210, 0%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(210, 0%, 12.5%, 1)'), 'rgb(32, 32, 32)');
  });

  it('hsl(210, 0%, 25%)', () => {
    assert.strictEqual(resolve('hsl(210, 0%, 25%)'), 'rgb(64, 64, 64)');
  });

  it('hsla(210, 0%, 25%, 0)', () => {
    assert.strictEqual(resolve('hsla(210, 0%, 25%, 0)'), 'rgba(64, 64, 64, 0)');
  });

  it('hsla(210, 0%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 0%, 25%, 0.2)'),
      'rgba(64, 64, 64, 0.2)'
    );
  });

  it('hsla(210, 0%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(210, 0%, 25%, 1)'), 'rgb(64, 64, 64)');
  });

  it('hsl(210, 0%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(210, 0%, 37.5%)'), 'rgb(96, 96, 96)');
  });

  it('hsla(210, 0%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 0%, 37.5%, 0)'),
      'rgba(96, 96, 96, 0)'
    );
  });

  it('hsla(210, 0%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 0%, 37.5%, 0.2)'),
      'rgba(96, 96, 96, 0.2)'
    );
  });

  it('hsla(210, 0%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(210, 0%, 37.5%, 1)'), 'rgb(96, 96, 96)');
  });

  it('hsl(210, 0%, 50%)', () => {
    assert.strictEqual(resolve('hsl(210, 0%, 50%)'), 'rgb(128, 128, 128)');
  });

  it('hsla(210, 0%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 0%, 50%, 0)'),
      'rgba(128, 128, 128, 0)'
    );
  });

  it('hsla(210, 0%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 0%, 50%, 0.2)'),
      'rgba(128, 128, 128, 0.2)'
    );
  });

  it('hsla(210, 0%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(210, 0%, 50%, 1)'), 'rgb(128, 128, 128)');
  });

  it('hsl(210, 0%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(210, 0%, 62.5%)'), 'rgb(159, 159, 159)');
  });

  it('hsla(210, 0%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 0%, 62.5%, 0)'),
      'rgba(159, 159, 159, 0)'
    );
  });

  it('hsla(210, 0%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 0%, 62.5%, 0.2)'),
      'rgba(159, 159, 159, 0.2)'
    );
  });

  it('hsla(210, 0%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(210, 0%, 62.5%, 1)'),
      'rgb(159, 159, 159)'
    );
  });

  it('hsl(210, 0%, 75%)', () => {
    assert.strictEqual(resolve('hsl(210, 0%, 75%)'), 'rgb(191, 191, 191)');
  });

  it('hsla(210, 0%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 0%, 75%, 0)'),
      'rgba(191, 191, 191, 0)'
    );
  });

  it('hsla(210, 0%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 0%, 75%, 0.2)'),
      'rgba(191, 191, 191, 0.2)'
    );
  });

  it('hsla(210, 0%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(210, 0%, 75%, 1)'), 'rgb(191, 191, 191)');
  });

  it('hsl(210, 0%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(210, 0%, 87.5%)'), 'rgb(223, 223, 223)');
  });

  it('hsla(210, 0%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 0%, 87.5%, 0)'),
      'rgba(223, 223, 223, 0)'
    );
  });

  it('hsla(210, 0%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 0%, 87.5%, 0.2)'),
      'rgba(223, 223, 223, 0.2)'
    );
  });

  it('hsla(210, 0%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(210, 0%, 87.5%, 1)'),
      'rgb(223, 223, 223)'
    );
  });

  it('hsl(210, 0%, 100%)', () => {
    assert.strictEqual(resolve('hsl(210, 0%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(210, 0%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 0%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(210, 0%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 0%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(210, 0%, 100%, 1)', () => {
    assert.strictEqual(resolve('hsla(210, 0%, 100%, 1)'), 'rgb(255, 255, 255)');
  });

  it('hsl(210, 12.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(210, 12.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(210, 12.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(210, 12.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(210, 12.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 12.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(210, 12.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(210, 12.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(210, 12.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(210, 12.5%, 12.5%)'), 'rgb(28, 32, 36)');
  });

  it('hsla(210, 12.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 12.5%, 12.5%, 0)'),
      'rgba(28, 32, 36, 0)'
    );
  });

  it('hsla(210, 12.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 12.5%, 12.5%, 0.2)'),
      'rgba(28, 32, 36, 0.2)'
    );
  });

  it('hsla(210, 12.5%, 12.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(210, 12.5%, 12.5%, 1)'),
      'rgb(28, 32, 36)'
    );
  });

  it('hsl(210, 12.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(210, 12.5%, 25%)'), 'rgb(56, 64, 72)');
  });

  it('hsla(210, 12.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 12.5%, 25%, 0)'),
      'rgba(56, 64, 72, 0)'
    );
  });

  it('hsla(210, 12.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 12.5%, 25%, 0.2)'),
      'rgba(56, 64, 72, 0.2)'
    );
  });

  it('hsla(210, 12.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(210, 12.5%, 25%, 1)'), 'rgb(56, 64, 72)');
  });

  it('hsl(210, 12.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(210, 12.5%, 37.5%)'), 'rgb(84, 96, 108)');
  });

  it('hsla(210, 12.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 12.5%, 37.5%, 0)'),
      'rgba(84, 96, 108, 0)'
    );
  });

  it('hsla(210, 12.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 12.5%, 37.5%, 0.2)'),
      'rgba(84, 96, 108, 0.2)'
    );
  });

  it('hsla(210, 12.5%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(210, 12.5%, 37.5%, 1)'),
      'rgb(84, 96, 108)'
    );
  });

  it('hsl(210, 12.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(210, 12.5%, 50%)'), 'rgb(112, 128, 143)');
  });

  it('hsla(210, 12.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 12.5%, 50%, 0)'),
      'rgba(112, 128, 143, 0)'
    );
  });

  it('hsla(210, 12.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 12.5%, 50%, 0.2)'),
      'rgba(112, 128, 143, 0.2)'
    );
  });

  it('hsla(210, 12.5%, 50%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(210, 12.5%, 50%, 1)'),
      'rgb(112, 128, 143)'
    );
  });

  it('hsl(210, 12.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(210, 12.5%, 62.5%)'), 'rgb(147, 159, 171)');
  });

  it('hsla(210, 12.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 12.5%, 62.5%, 0)'),
      'rgba(147, 159, 171, 0)'
    );
  });

  it('hsla(210, 12.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 12.5%, 62.5%, 0.2)'),
      'rgba(147, 159, 171, 0.2)'
    );
  });

  it('hsla(210, 12.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(210, 12.5%, 62.5%, 1)'),
      'rgb(147, 159, 171)'
    );
  });

  it('hsl(210, 12.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(210, 12.5%, 75%)'), 'rgb(183, 191, 199)');
  });

  it('hsla(210, 12.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 12.5%, 75%, 0)'),
      'rgba(183, 191, 199, 0)'
    );
  });

  it('hsla(210, 12.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 12.5%, 75%, 0.2)'),
      'rgba(183, 191, 199, 0.2)'
    );
  });

  it('hsla(210, 12.5%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(210, 12.5%, 75%, 1)'),
      'rgb(183, 191, 199)'
    );
  });

  it('hsl(210, 12.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(210, 12.5%, 87.5%)'), 'rgb(219, 223, 227)');
  });

  it('hsla(210, 12.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 12.5%, 87.5%, 0)'),
      'rgba(219, 223, 227, 0)'
    );
  });

  it('hsla(210, 12.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 12.5%, 87.5%, 0.2)'),
      'rgba(219, 223, 227, 0.2)'
    );
  });

  it('hsla(210, 12.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(210, 12.5%, 87.5%, 1)'),
      'rgb(219, 223, 227)'
    );
  });

  it('hsl(210, 12.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(210, 12.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(210, 12.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 12.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(210, 12.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 12.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(210, 12.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(210, 12.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(210, 25%, 0%)', () => {
    assert.strictEqual(resolve('hsl(210, 25%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(210, 25%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(210, 25%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(210, 25%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 25%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(210, 25%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(210, 25%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(210, 25%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(210, 25%, 12.5%)'), 'rgb(24, 32, 40)');
  });

  it('hsla(210, 25%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 25%, 12.5%, 0)'),
      'rgba(24, 32, 40, 0)'
    );
  });

  it('hsla(210, 25%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 25%, 12.5%, 0.2)'),
      'rgba(24, 32, 40, 0.2)'
    );
  });

  it('hsla(210, 25%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(210, 25%, 12.5%, 1)'), 'rgb(24, 32, 40)');
  });

  it('hsl(210, 25%, 25%)', () => {
    assert.strictEqual(resolve('hsl(210, 25%, 25%)'), 'rgb(48, 64, 80)');
  });

  it('hsla(210, 25%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 25%, 25%, 0)'),
      'rgba(48, 64, 80, 0)'
    );
  });

  it('hsla(210, 25%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 25%, 25%, 0.2)'),
      'rgba(48, 64, 80, 0.2)'
    );
  });

  it('hsla(210, 25%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(210, 25%, 25%, 1)'), 'rgb(48, 64, 80)');
  });

  it('hsl(210, 25%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(210, 25%, 37.5%)'), 'rgb(72, 96, 120)');
  });

  it('hsla(210, 25%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 25%, 37.5%, 0)'),
      'rgba(72, 96, 120, 0)'
    );
  });

  it('hsla(210, 25%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 25%, 37.5%, 0.2)'),
      'rgba(72, 96, 120, 0.2)'
    );
  });

  it('hsla(210, 25%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(210, 25%, 37.5%, 1)'), 'rgb(72, 96, 120)');
  });

  it('hsl(210, 25%, 50%)', () => {
    assert.strictEqual(resolve('hsl(210, 25%, 50%)'), 'rgb(96, 128, 159)');
  });

  it('hsla(210, 25%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 25%, 50%, 0)'),
      'rgba(96, 128, 159, 0)'
    );
  });

  it('hsla(210, 25%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 25%, 50%, 0.2)'),
      'rgba(96, 128, 159, 0.2)'
    );
  });

  it('hsla(210, 25%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(210, 25%, 50%, 1)'), 'rgb(96, 128, 159)');
  });

  it('hsl(210, 25%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(210, 25%, 62.5%)'), 'rgb(135, 159, 183)');
  });

  it('hsla(210, 25%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 25%, 62.5%, 0)'),
      'rgba(135, 159, 183, 0)'
    );
  });

  it('hsla(210, 25%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 25%, 62.5%, 0.2)'),
      'rgba(135, 159, 183, 0.2)'
    );
  });

  it('hsla(210, 25%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(210, 25%, 62.5%, 1)'),
      'rgb(135, 159, 183)'
    );
  });

  it('hsl(210, 25%, 75%)', () => {
    assert.strictEqual(resolve('hsl(210, 25%, 75%)'), 'rgb(175, 191, 207)');
  });

  it('hsla(210, 25%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 25%, 75%, 0)'),
      'rgba(175, 191, 207, 0)'
    );
  });

  it('hsla(210, 25%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 25%, 75%, 0.2)'),
      'rgba(175, 191, 207, 0.2)'
    );
  });

  it('hsla(210, 25%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(210, 25%, 75%, 1)'), 'rgb(175, 191, 207)');
  });

  it('hsl(210, 25%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(210, 25%, 87.5%)'), 'rgb(215, 223, 231)');
  });

  it('hsla(210, 25%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 25%, 87.5%, 0)'),
      'rgba(215, 223, 231, 0)'
    );
  });

  it('hsla(210, 25%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 25%, 87.5%, 0.2)'),
      'rgba(215, 223, 231, 0.2)'
    );
  });

  it('hsla(210, 25%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(210, 25%, 87.5%, 1)'),
      'rgb(215, 223, 231)'
    );
  });

  it('hsl(210, 25%, 100%)', () => {
    assert.strictEqual(resolve('hsl(210, 25%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(210, 25%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 25%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(210, 25%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 25%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(210, 25%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(210, 25%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(210, 37.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(210, 37.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(210, 37.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(210, 37.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(210, 37.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 37.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(210, 37.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(210, 37.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(210, 37.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(210, 37.5%, 12.5%)'), 'rgb(20, 32, 44)');
  });

  it('hsla(210, 37.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 37.5%, 12.5%, 0)'),
      'rgba(20, 32, 44, 0)'
    );
  });

  it('hsla(210, 37.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 37.5%, 12.5%, 0.2)'),
      'rgba(20, 32, 44, 0.2)'
    );
  });

  it('hsla(210, 37.5%, 12.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(210, 37.5%, 12.5%, 1)'),
      'rgb(20, 32, 44)'
    );
  });

  it('hsl(210, 37.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(210, 37.5%, 25%)'), 'rgb(40, 64, 88)');
  });

  it('hsla(210, 37.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 37.5%, 25%, 0)'),
      'rgba(40, 64, 88, 0)'
    );
  });

  it('hsla(210, 37.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 37.5%, 25%, 0.2)'),
      'rgba(40, 64, 88, 0.2)'
    );
  });

  it('hsla(210, 37.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(210, 37.5%, 25%, 1)'), 'rgb(40, 64, 88)');
  });

  it('hsl(210, 37.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(210, 37.5%, 37.5%)'), 'rgb(60, 96, 131)');
  });

  it('hsla(210, 37.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 37.5%, 37.5%, 0)'),
      'rgba(60, 96, 131, 0)'
    );
  });

  it('hsla(210, 37.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 37.5%, 37.5%, 0.2)'),
      'rgba(60, 96, 131, 0.2)'
    );
  });

  it('hsla(210, 37.5%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(210, 37.5%, 37.5%, 1)'),
      'rgb(60, 96, 131)'
    );
  });

  it('hsl(210, 37.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(210, 37.5%, 50%)'), 'rgb(80, 128, 175)');
  });

  it('hsla(210, 37.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 37.5%, 50%, 0)'),
      'rgba(80, 128, 175, 0)'
    );
  });

  it('hsla(210, 37.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 37.5%, 50%, 0.2)'),
      'rgba(80, 128, 175, 0.2)'
    );
  });

  it('hsla(210, 37.5%, 50%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(210, 37.5%, 50%, 1)'),
      'rgb(80, 128, 175)'
    );
  });

  it('hsl(210, 37.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(210, 37.5%, 62.5%)'), 'rgb(124, 159, 195)');
  });

  it('hsla(210, 37.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 37.5%, 62.5%, 0)'),
      'rgba(124, 159, 195, 0)'
    );
  });

  it('hsla(210, 37.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 37.5%, 62.5%, 0.2)'),
      'rgba(124, 159, 195, 0.2)'
    );
  });

  it('hsla(210, 37.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(210, 37.5%, 62.5%, 1)'),
      'rgb(124, 159, 195)'
    );
  });

  it('hsl(210, 37.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(210, 37.5%, 75%)'), 'rgb(167, 191, 215)');
  });

  it('hsla(210, 37.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 37.5%, 75%, 0)'),
      'rgba(167, 191, 215, 0)'
    );
  });

  it('hsla(210, 37.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 37.5%, 75%, 0.2)'),
      'rgba(167, 191, 215, 0.2)'
    );
  });

  it('hsla(210, 37.5%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(210, 37.5%, 75%, 1)'),
      'rgb(167, 191, 215)'
    );
  });

  it('hsl(210, 37.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(210, 37.5%, 87.5%)'), 'rgb(211, 223, 235)');
  });

  it('hsla(210, 37.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 37.5%, 87.5%, 0)'),
      'rgba(211, 223, 235, 0)'
    );
  });

  it('hsla(210, 37.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 37.5%, 87.5%, 0.2)'),
      'rgba(211, 223, 235, 0.2)'
    );
  });

  it('hsla(210, 37.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(210, 37.5%, 87.5%, 1)'),
      'rgb(211, 223, 235)'
    );
  });

  it('hsl(210, 37.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(210, 37.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(210, 37.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 37.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(210, 37.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 37.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(210, 37.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(210, 37.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(210, 50%, 0%)', () => {
    assert.strictEqual(resolve('hsl(210, 50%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(210, 50%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(210, 50%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(210, 50%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 50%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(210, 50%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(210, 50%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(210, 50%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(210, 50%, 12.5%)'), 'rgb(16, 32, 48)');
  });

  it('hsla(210, 50%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 50%, 12.5%, 0)'),
      'rgba(16, 32, 48, 0)'
    );
  });

  it('hsla(210, 50%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 50%, 12.5%, 0.2)'),
      'rgba(16, 32, 48, 0.2)'
    );
  });

  it('hsla(210, 50%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(210, 50%, 12.5%, 1)'), 'rgb(16, 32, 48)');
  });

  it('hsl(210, 50%, 25%)', () => {
    assert.strictEqual(resolve('hsl(210, 50%, 25%)'), 'rgb(32, 64, 96)');
  });

  it('hsla(210, 50%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 50%, 25%, 0)'),
      'rgba(32, 64, 96, 0)'
    );
  });

  it('hsla(210, 50%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 50%, 25%, 0.2)'),
      'rgba(32, 64, 96, 0.2)'
    );
  });

  it('hsla(210, 50%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(210, 50%, 25%, 1)'), 'rgb(32, 64, 96)');
  });

  it('hsl(210, 50%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(210, 50%, 37.5%)'), 'rgb(48, 96, 143)');
  });

  it('hsla(210, 50%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 50%, 37.5%, 0)'),
      'rgba(48, 96, 143, 0)'
    );
  });

  it('hsla(210, 50%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 50%, 37.5%, 0.2)'),
      'rgba(48, 96, 143, 0.2)'
    );
  });

  it('hsla(210, 50%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(210, 50%, 37.5%, 1)'), 'rgb(48, 96, 143)');
  });

  it('hsl(210, 50%, 50%)', () => {
    assert.strictEqual(resolve('hsl(210, 50%, 50%)'), 'rgb(64, 128, 191)');
  });

  it('hsla(210, 50%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 50%, 50%, 0)'),
      'rgba(64, 128, 191, 0)'
    );
  });

  it('hsla(210, 50%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 50%, 50%, 0.2)'),
      'rgba(64, 128, 191, 0.2)'
    );
  });

  it('hsla(210, 50%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(210, 50%, 50%, 1)'), 'rgb(64, 128, 191)');
  });

  it('hsl(210, 50%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(210, 50%, 62.5%)'), 'rgb(112, 159, 207)');
  });

  it('hsla(210, 50%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 50%, 62.5%, 0)'),
      'rgba(112, 159, 207, 0)'
    );
  });

  it('hsla(210, 50%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 50%, 62.5%, 0.2)'),
      'rgba(112, 159, 207, 0.2)'
    );
  });

  it('hsla(210, 50%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(210, 50%, 62.5%, 1)'),
      'rgb(112, 159, 207)'
    );
  });

  it('hsl(210, 50%, 75%)', () => {
    assert.strictEqual(resolve('hsl(210, 50%, 75%)'), 'rgb(159, 191, 223)');
  });

  it('hsla(210, 50%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 50%, 75%, 0)'),
      'rgba(159, 191, 223, 0)'
    );
  });

  it('hsla(210, 50%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 50%, 75%, 0.2)'),
      'rgba(159, 191, 223, 0.2)'
    );
  });

  it('hsla(210, 50%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(210, 50%, 75%, 1)'), 'rgb(159, 191, 223)');
  });

  it('hsl(210, 50%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(210, 50%, 87.5%)'), 'rgb(207, 223, 239)');
  });

  it('hsla(210, 50%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 50%, 87.5%, 0)'),
      'rgba(207, 223, 239, 0)'
    );
  });

  it('hsla(210, 50%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 50%, 87.5%, 0.2)'),
      'rgba(207, 223, 239, 0.2)'
    );
  });

  it('hsla(210, 50%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(210, 50%, 87.5%, 1)'),
      'rgb(207, 223, 239)'
    );
  });

  it('hsl(210, 50%, 100%)', () => {
    assert.strictEqual(resolve('hsl(210, 50%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(210, 50%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 50%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(210, 50%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 50%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(210, 50%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(210, 50%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(210, 62.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(210, 62.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(210, 62.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(210, 62.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(210, 62.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 62.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(210, 62.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(210, 62.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(210, 62.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(210, 62.5%, 12.5%)'), 'rgb(12, 32, 52)');
  });

  it('hsla(210, 62.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 62.5%, 12.5%, 0)'),
      'rgba(12, 32, 52, 0)'
    );
  });

  it('hsla(210, 62.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 62.5%, 12.5%, 0.2)'),
      'rgba(12, 32, 52, 0.2)'
    );
  });

  it('hsla(210, 62.5%, 12.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(210, 62.5%, 12.5%, 1)'),
      'rgb(12, 32, 52)'
    );
  });

  it('hsl(210, 62.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(210, 62.5%, 25%)'), 'rgb(24, 64, 104)');
  });

  it('hsla(210, 62.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 62.5%, 25%, 0)'),
      'rgba(24, 64, 104, 0)'
    );
  });

  it('hsla(210, 62.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 62.5%, 25%, 0.2)'),
      'rgba(24, 64, 104, 0.2)'
    );
  });

  it('hsla(210, 62.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(210, 62.5%, 25%, 1)'), 'rgb(24, 64, 104)');
  });

  it('hsl(210, 62.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(210, 62.5%, 37.5%)'), 'rgb(36, 96, 155)');
  });

  it('hsla(210, 62.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 62.5%, 37.5%, 0)'),
      'rgba(36, 96, 155, 0)'
    );
  });

  it('hsla(210, 62.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 62.5%, 37.5%, 0.2)'),
      'rgba(36, 96, 155, 0.2)'
    );
  });

  it('hsla(210, 62.5%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(210, 62.5%, 37.5%, 1)'),
      'rgb(36, 96, 155)'
    );
  });

  it('hsl(210, 62.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(210, 62.5%, 50%)'), 'rgb(48, 128, 207)');
  });

  it('hsla(210, 62.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 62.5%, 50%, 0)'),
      'rgba(48, 128, 207, 0)'
    );
  });

  it('hsla(210, 62.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 62.5%, 50%, 0.2)'),
      'rgba(48, 128, 207, 0.2)'
    );
  });

  it('hsla(210, 62.5%, 50%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(210, 62.5%, 50%, 1)'),
      'rgb(48, 128, 207)'
    );
  });

  it('hsl(210, 62.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(210, 62.5%, 62.5%)'), 'rgb(100, 159, 219)');
  });

  it('hsla(210, 62.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 62.5%, 62.5%, 0)'),
      'rgba(100, 159, 219, 0)'
    );
  });

  it('hsla(210, 62.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 62.5%, 62.5%, 0.2)'),
      'rgba(100, 159, 219, 0.2)'
    );
  });

  it('hsla(210, 62.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(210, 62.5%, 62.5%, 1)'),
      'rgb(100, 159, 219)'
    );
  });

  it('hsl(210, 62.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(210, 62.5%, 75%)'), 'rgb(151, 191, 231)');
  });

  it('hsla(210, 62.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 62.5%, 75%, 0)'),
      'rgba(151, 191, 231, 0)'
    );
  });

  it('hsla(210, 62.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 62.5%, 75%, 0.2)'),
      'rgba(151, 191, 231, 0.2)'
    );
  });

  it('hsla(210, 62.5%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(210, 62.5%, 75%, 1)'),
      'rgb(151, 191, 231)'
    );
  });

  it('hsl(210, 62.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(210, 62.5%, 87.5%)'), 'rgb(203, 223, 243)');
  });

  it('hsla(210, 62.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 62.5%, 87.5%, 0)'),
      'rgba(203, 223, 243, 0)'
    );
  });

  it('hsla(210, 62.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 62.5%, 87.5%, 0.2)'),
      'rgba(203, 223, 243, 0.2)'
    );
  });

  it('hsla(210, 62.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(210, 62.5%, 87.5%, 1)'),
      'rgb(203, 223, 243)'
    );
  });

  it('hsl(210, 62.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(210, 62.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(210, 62.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 62.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(210, 62.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 62.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(210, 62.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(210, 62.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(210, 75%, 0%)', () => {
    assert.strictEqual(resolve('hsl(210, 75%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(210, 75%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(210, 75%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(210, 75%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 75%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(210, 75%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(210, 75%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(210, 75%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(210, 75%, 12.5%)'), 'rgb(8, 32, 56)');
  });

  it('hsla(210, 75%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 75%, 12.5%, 0)'),
      'rgba(8, 32, 56, 0)'
    );
  });

  it('hsla(210, 75%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 75%, 12.5%, 0.2)'),
      'rgba(8, 32, 56, 0.2)'
    );
  });

  it('hsla(210, 75%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(210, 75%, 12.5%, 1)'), 'rgb(8, 32, 56)');
  });

  it('hsl(210, 75%, 25%)', () => {
    assert.strictEqual(resolve('hsl(210, 75%, 25%)'), 'rgb(16, 64, 112)');
  });

  it('hsla(210, 75%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 75%, 25%, 0)'),
      'rgba(16, 64, 112, 0)'
    );
  });

  it('hsla(210, 75%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 75%, 25%, 0.2)'),
      'rgba(16, 64, 112, 0.2)'
    );
  });

  it('hsla(210, 75%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(210, 75%, 25%, 1)'), 'rgb(16, 64, 112)');
  });

  it('hsl(210, 75%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(210, 75%, 37.5%)'), 'rgb(24, 96, 167)');
  });

  it('hsla(210, 75%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 75%, 37.5%, 0)'),
      'rgba(24, 96, 167, 0)'
    );
  });

  it('hsla(210, 75%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 75%, 37.5%, 0.2)'),
      'rgba(24, 96, 167, 0.2)'
    );
  });

  it('hsla(210, 75%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(210, 75%, 37.5%, 1)'), 'rgb(24, 96, 167)');
  });

  it('hsl(210, 75%, 50%)', () => {
    assert.strictEqual(resolve('hsl(210, 75%, 50%)'), 'rgb(32, 128, 223)');
  });

  it('hsla(210, 75%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 75%, 50%, 0)'),
      'rgba(32, 128, 223, 0)'
    );
  });

  it('hsla(210, 75%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 75%, 50%, 0.2)'),
      'rgba(32, 128, 223, 0.2)'
    );
  });

  it('hsla(210, 75%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(210, 75%, 50%, 1)'), 'rgb(32, 128, 223)');
  });

  it('hsl(210, 75%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(210, 75%, 62.5%)'), 'rgb(88, 159, 231)');
  });

  it('hsla(210, 75%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 75%, 62.5%, 0)'),
      'rgba(88, 159, 231, 0)'
    );
  });

  it('hsla(210, 75%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 75%, 62.5%, 0.2)'),
      'rgba(88, 159, 231, 0.2)'
    );
  });

  it('hsla(210, 75%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(210, 75%, 62.5%, 1)'),
      'rgb(88, 159, 231)'
    );
  });

  it('hsl(210, 75%, 75%)', () => {
    assert.strictEqual(resolve('hsl(210, 75%, 75%)'), 'rgb(143, 191, 239)');
  });

  it('hsla(210, 75%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 75%, 75%, 0)'),
      'rgba(143, 191, 239, 0)'
    );
  });

  it('hsla(210, 75%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 75%, 75%, 0.2)'),
      'rgba(143, 191, 239, 0.2)'
    );
  });

  it('hsla(210, 75%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(210, 75%, 75%, 1)'), 'rgb(143, 191, 239)');
  });

  it('hsl(210, 75%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(210, 75%, 87.5%)'), 'rgb(199, 223, 247)');
  });

  it('hsla(210, 75%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 75%, 87.5%, 0)'),
      'rgba(199, 223, 247, 0)'
    );
  });

  it('hsla(210, 75%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 75%, 87.5%, 0.2)'),
      'rgba(199, 223, 247, 0.2)'
    );
  });

  it('hsla(210, 75%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(210, 75%, 87.5%, 1)'),
      'rgb(199, 223, 247)'
    );
  });

  it('hsl(210, 75%, 100%)', () => {
    assert.strictEqual(resolve('hsl(210, 75%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(210, 75%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 75%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(210, 75%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 75%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(210, 75%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(210, 75%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(210, 87.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(210, 87.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(210, 87.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(210, 87.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(210, 87.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 87.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(210, 87.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(210, 87.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(210, 87.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(210, 87.5%, 12.5%)'), 'rgb(4, 32, 60)');
  });

  it('hsla(210, 87.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 87.5%, 12.5%, 0)'),
      'rgba(4, 32, 60, 0)'
    );
  });

  it('hsla(210, 87.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 87.5%, 12.5%, 0.2)'),
      'rgba(4, 32, 60, 0.2)'
    );
  });

  it('hsla(210, 87.5%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(210, 87.5%, 12.5%, 1)'), 'rgb(4, 32, 60)');
  });

  it('hsl(210, 87.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(210, 87.5%, 25%)'), 'rgb(8, 64, 120)');
  });

  it('hsla(210, 87.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 87.5%, 25%, 0)'),
      'rgba(8, 64, 120, 0)'
    );
  });

  it('hsla(210, 87.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 87.5%, 25%, 0.2)'),
      'rgba(8, 64, 120, 0.2)'
    );
  });

  it('hsla(210, 87.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(210, 87.5%, 25%, 1)'), 'rgb(8, 64, 120)');
  });

  it('hsl(210, 87.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(210, 87.5%, 37.5%)'), 'rgb(12, 96, 179)');
  });

  it('hsla(210, 87.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 87.5%, 37.5%, 0)'),
      'rgba(12, 96, 179, 0)'
    );
  });

  it('hsla(210, 87.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 87.5%, 37.5%, 0.2)'),
      'rgba(12, 96, 179, 0.2)'
    );
  });

  it('hsla(210, 87.5%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(210, 87.5%, 37.5%, 1)'),
      'rgb(12, 96, 179)'
    );
  });

  it('hsl(210, 87.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(210, 87.5%, 50%)'), 'rgb(16, 128, 239)');
  });

  it('hsla(210, 87.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 87.5%, 50%, 0)'),
      'rgba(16, 128, 239, 0)'
    );
  });

  it('hsla(210, 87.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 87.5%, 50%, 0.2)'),
      'rgba(16, 128, 239, 0.2)'
    );
  });

  it('hsla(210, 87.5%, 50%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(210, 87.5%, 50%, 1)'),
      'rgb(16, 128, 239)'
    );
  });

  it('hsl(210, 87.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(210, 87.5%, 62.5%)'), 'rgb(76, 159, 243)');
  });

  it('hsla(210, 87.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 87.5%, 62.5%, 0)'),
      'rgba(76, 159, 243, 0)'
    );
  });

  it('hsla(210, 87.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 87.5%, 62.5%, 0.2)'),
      'rgba(76, 159, 243, 0.2)'
    );
  });

  it('hsla(210, 87.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(210, 87.5%, 62.5%, 1)'),
      'rgb(76, 159, 243)'
    );
  });

  it('hsl(210, 87.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(210, 87.5%, 75%)'), 'rgb(135, 191, 247)');
  });

  it('hsla(210, 87.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 87.5%, 75%, 0)'),
      'rgba(135, 191, 247, 0)'
    );
  });

  it('hsla(210, 87.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 87.5%, 75%, 0.2)'),
      'rgba(135, 191, 247, 0.2)'
    );
  });

  it('hsla(210, 87.5%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(210, 87.5%, 75%, 1)'),
      'rgb(135, 191, 247)'
    );
  });

  it('hsl(210, 87.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(210, 87.5%, 87.5%)'), 'rgb(195, 223, 251)');
  });

  it('hsla(210, 87.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 87.5%, 87.5%, 0)'),
      'rgba(195, 223, 251, 0)'
    );
  });

  it('hsla(210, 87.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 87.5%, 87.5%, 0.2)'),
      'rgba(195, 223, 251, 0.2)'
    );
  });

  it('hsla(210, 87.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(210, 87.5%, 87.5%, 1)'),
      'rgb(195, 223, 251)'
    );
  });

  it('hsl(210, 87.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(210, 87.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(210, 87.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 87.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(210, 87.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 87.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(210, 87.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(210, 87.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(210, 100%, 0%)', () => {
    assert.strictEqual(resolve('hsl(210, 100%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(210, 100%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(210, 100%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(210, 100%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 100%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(210, 100%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(210, 100%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(210, 100%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(210, 100%, 12.5%)'), 'rgb(0, 32, 64)');
  });

  it('hsla(210, 100%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 100%, 12.5%, 0)'),
      'rgba(0, 32, 64, 0)'
    );
  });

  it('hsla(210, 100%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 100%, 12.5%, 0.2)'),
      'rgba(0, 32, 64, 0.2)'
    );
  });

  it('hsla(210, 100%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(210, 100%, 12.5%, 1)'), 'rgb(0, 32, 64)');
  });

  it('hsl(210, 100%, 25%)', () => {
    assert.strictEqual(resolve('hsl(210, 100%, 25%)'), 'rgb(0, 64, 128)');
  });

  it('hsla(210, 100%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 100%, 25%, 0)'),
      'rgba(0, 64, 128, 0)'
    );
  });

  it('hsla(210, 100%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 100%, 25%, 0.2)'),
      'rgba(0, 64, 128, 0.2)'
    );
  });

  it('hsla(210, 100%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(210, 100%, 25%, 1)'), 'rgb(0, 64, 128)');
  });

  it('hsl(210, 100%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(210, 100%, 37.5%)'), 'rgb(0, 96, 191)');
  });

  it('hsla(210, 100%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 100%, 37.5%, 0)'),
      'rgba(0, 96, 191, 0)'
    );
  });

  it('hsla(210, 100%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 100%, 37.5%, 0.2)'),
      'rgba(0, 96, 191, 0.2)'
    );
  });

  it('hsla(210, 100%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(210, 100%, 37.5%, 1)'), 'rgb(0, 96, 191)');
  });

  it('hsl(210, 100%, 50%)', () => {
    assert.strictEqual(resolve('hsl(210, 100%, 50%)'), 'rgb(0, 128, 255)');
  });

  it('hsla(210, 100%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 100%, 50%, 0)'),
      'rgba(0, 128, 255, 0)'
    );
  });

  it('hsla(210, 100%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 100%, 50%, 0.2)'),
      'rgba(0, 128, 255, 0.2)'
    );
  });

  it('hsla(210, 100%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(210, 100%, 50%, 1)'), 'rgb(0, 128, 255)');
  });

  it('hsl(210, 100%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(210, 100%, 62.5%)'), 'rgb(64, 159, 255)');
  });

  it('hsla(210, 100%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 100%, 62.5%, 0)'),
      'rgba(64, 159, 255, 0)'
    );
  });

  it('hsla(210, 100%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 100%, 62.5%, 0.2)'),
      'rgba(64, 159, 255, 0.2)'
    );
  });

  it('hsla(210, 100%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(210, 100%, 62.5%, 1)'),
      'rgb(64, 159, 255)'
    );
  });

  it('hsl(210, 100%, 75%)', () => {
    assert.strictEqual(resolve('hsl(210, 100%, 75%)'), 'rgb(128, 191, 255)');
  });

  it('hsla(210, 100%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 100%, 75%, 0)'),
      'rgba(128, 191, 255, 0)'
    );
  });

  it('hsla(210, 100%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 100%, 75%, 0.2)'),
      'rgba(128, 191, 255, 0.2)'
    );
  });

  it('hsla(210, 100%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(210, 100%, 75%, 1)'),
      'rgb(128, 191, 255)'
    );
  });

  it('hsl(210, 100%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(210, 100%, 87.5%)'), 'rgb(191, 223, 255)');
  });

  it('hsla(210, 100%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 100%, 87.5%, 0)'),
      'rgba(191, 223, 255, 0)'
    );
  });

  it('hsla(210, 100%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 100%, 87.5%, 0.2)'),
      'rgba(191, 223, 255, 0.2)'
    );
  });

  it('hsla(210, 100%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(210, 100%, 87.5%, 1)'),
      'rgb(191, 223, 255)'
    );
  });

  it('hsl(210, 100%, 100%)', () => {
    assert.strictEqual(resolve('hsl(210, 100%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(210, 100%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(210, 100%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(210, 100%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(210, 100%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(210, 100%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(210, 100%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(240, 0%, 0%)', () => {
    assert.strictEqual(resolve('hsl(240, 0%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(240, 0%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(240, 0%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(240, 0%, 0%, 0.2)', () => {
    assert.strictEqual(resolve('hsla(240, 0%, 0%, 0.2)'), 'rgba(0, 0, 0, 0.2)');
  });

  it('hsla(240, 0%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 0%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(240, 0%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(240, 0%, 12.5%)'), 'rgb(32, 32, 32)');
  });

  it('hsla(240, 0%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 0%, 12.5%, 0)'),
      'rgba(32, 32, 32, 0)'
    );
  });

  it('hsla(240, 0%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 0%, 12.5%, 0.2)'),
      'rgba(32, 32, 32, 0.2)'
    );
  });

  it('hsla(240, 0%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 0%, 12.5%, 1)'), 'rgb(32, 32, 32)');
  });

  it('hsl(240, 0%, 25%)', () => {
    assert.strictEqual(resolve('hsl(240, 0%, 25%)'), 'rgb(64, 64, 64)');
  });

  it('hsla(240, 0%, 25%, 0)', () => {
    assert.strictEqual(resolve('hsla(240, 0%, 25%, 0)'), 'rgba(64, 64, 64, 0)');
  });

  it('hsla(240, 0%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 0%, 25%, 0.2)'),
      'rgba(64, 64, 64, 0.2)'
    );
  });

  it('hsla(240, 0%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 0%, 25%, 1)'), 'rgb(64, 64, 64)');
  });

  it('hsl(240, 0%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(240, 0%, 37.5%)'), 'rgb(96, 96, 96)');
  });

  it('hsla(240, 0%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 0%, 37.5%, 0)'),
      'rgba(96, 96, 96, 0)'
    );
  });

  it('hsla(240, 0%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 0%, 37.5%, 0.2)'),
      'rgba(96, 96, 96, 0.2)'
    );
  });

  it('hsla(240, 0%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 0%, 37.5%, 1)'), 'rgb(96, 96, 96)');
  });

  it('hsl(240, 0%, 50%)', () => {
    assert.strictEqual(resolve('hsl(240, 0%, 50%)'), 'rgb(128, 128, 128)');
  });

  it('hsla(240, 0%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 0%, 50%, 0)'),
      'rgba(128, 128, 128, 0)'
    );
  });

  it('hsla(240, 0%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 0%, 50%, 0.2)'),
      'rgba(128, 128, 128, 0.2)'
    );
  });

  it('hsla(240, 0%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 0%, 50%, 1)'), 'rgb(128, 128, 128)');
  });

  it('hsl(240, 0%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(240, 0%, 62.5%)'), 'rgb(159, 159, 159)');
  });

  it('hsla(240, 0%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 0%, 62.5%, 0)'),
      'rgba(159, 159, 159, 0)'
    );
  });

  it('hsla(240, 0%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 0%, 62.5%, 0.2)'),
      'rgba(159, 159, 159, 0.2)'
    );
  });

  it('hsla(240, 0%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(240, 0%, 62.5%, 1)'),
      'rgb(159, 159, 159)'
    );
  });

  it('hsl(240, 0%, 75%)', () => {
    assert.strictEqual(resolve('hsl(240, 0%, 75%)'), 'rgb(191, 191, 191)');
  });

  it('hsla(240, 0%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 0%, 75%, 0)'),
      'rgba(191, 191, 191, 0)'
    );
  });

  it('hsla(240, 0%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 0%, 75%, 0.2)'),
      'rgba(191, 191, 191, 0.2)'
    );
  });

  it('hsla(240, 0%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 0%, 75%, 1)'), 'rgb(191, 191, 191)');
  });

  it('hsl(240, 0%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(240, 0%, 87.5%)'), 'rgb(223, 223, 223)');
  });

  it('hsla(240, 0%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 0%, 87.5%, 0)'),
      'rgba(223, 223, 223, 0)'
    );
  });

  it('hsla(240, 0%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 0%, 87.5%, 0.2)'),
      'rgba(223, 223, 223, 0.2)'
    );
  });

  it('hsla(240, 0%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(240, 0%, 87.5%, 1)'),
      'rgb(223, 223, 223)'
    );
  });

  it('hsl(240, 0%, 100%)', () => {
    assert.strictEqual(resolve('hsl(240, 0%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(240, 0%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 0%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(240, 0%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 0%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(240, 0%, 100%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 0%, 100%, 1)'), 'rgb(255, 255, 255)');
  });

  it('hsl(240, 12.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(240, 12.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(240, 12.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(240, 12.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(240, 12.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 12.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(240, 12.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 12.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(240, 12.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(240, 12.5%, 12.5%)'), 'rgb(28, 28, 36)');
  });

  it('hsla(240, 12.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 12.5%, 12.5%, 0)'),
      'rgba(28, 28, 36, 0)'
    );
  });

  it('hsla(240, 12.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 12.5%, 12.5%, 0.2)'),
      'rgba(28, 28, 36, 0.2)'
    );
  });

  it('hsla(240, 12.5%, 12.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(240, 12.5%, 12.5%, 1)'),
      'rgb(28, 28, 36)'
    );
  });

  it('hsl(240, 12.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(240, 12.5%, 25%)'), 'rgb(56, 56, 72)');
  });

  it('hsla(240, 12.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 12.5%, 25%, 0)'),
      'rgba(56, 56, 72, 0)'
    );
  });

  it('hsla(240, 12.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 12.5%, 25%, 0.2)'),
      'rgba(56, 56, 72, 0.2)'
    );
  });

  it('hsla(240, 12.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 12.5%, 25%, 1)'), 'rgb(56, 56, 72)');
  });

  it('hsl(240, 12.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(240, 12.5%, 37.5%)'), 'rgb(84, 84, 108)');
  });

  it('hsla(240, 12.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 12.5%, 37.5%, 0)'),
      'rgba(84, 84, 108, 0)'
    );
  });

  it('hsla(240, 12.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 12.5%, 37.5%, 0.2)'),
      'rgba(84, 84, 108, 0.2)'
    );
  });

  it('hsla(240, 12.5%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(240, 12.5%, 37.5%, 1)'),
      'rgb(84, 84, 108)'
    );
  });

  it('hsl(240, 12.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(240, 12.5%, 50%)'), 'rgb(112, 112, 143)');
  });

  it('hsla(240, 12.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 12.5%, 50%, 0)'),
      'rgba(112, 112, 143, 0)'
    );
  });

  it('hsla(240, 12.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 12.5%, 50%, 0.2)'),
      'rgba(112, 112, 143, 0.2)'
    );
  });

  it('hsla(240, 12.5%, 50%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(240, 12.5%, 50%, 1)'),
      'rgb(112, 112, 143)'
    );
  });

  it('hsl(240, 12.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(240, 12.5%, 62.5%)'), 'rgb(147, 147, 171)');
  });

  it('hsla(240, 12.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 12.5%, 62.5%, 0)'),
      'rgba(147, 147, 171, 0)'
    );
  });

  it('hsla(240, 12.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 12.5%, 62.5%, 0.2)'),
      'rgba(147, 147, 171, 0.2)'
    );
  });

  it('hsla(240, 12.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(240, 12.5%, 62.5%, 1)'),
      'rgb(147, 147, 171)'
    );
  });

  it('hsl(240, 12.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(240, 12.5%, 75%)'), 'rgb(183, 183, 199)');
  });

  it('hsla(240, 12.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 12.5%, 75%, 0)'),
      'rgba(183, 183, 199, 0)'
    );
  });

  it('hsla(240, 12.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 12.5%, 75%, 0.2)'),
      'rgba(183, 183, 199, 0.2)'
    );
  });

  it('hsla(240, 12.5%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(240, 12.5%, 75%, 1)'),
      'rgb(183, 183, 199)'
    );
  });

  it('hsl(240, 12.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(240, 12.5%, 87.5%)'), 'rgb(219, 219, 227)');
  });

  it('hsla(240, 12.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 12.5%, 87.5%, 0)'),
      'rgba(219, 219, 227, 0)'
    );
  });

  it('hsla(240, 12.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 12.5%, 87.5%, 0.2)'),
      'rgba(219, 219, 227, 0.2)'
    );
  });

  it('hsla(240, 12.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(240, 12.5%, 87.5%, 1)'),
      'rgb(219, 219, 227)'
    );
  });

  it('hsl(240, 12.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(240, 12.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(240, 12.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 12.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(240, 12.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 12.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(240, 12.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(240, 12.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(240, 25%, 0%)', () => {
    assert.strictEqual(resolve('hsl(240, 25%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(240, 25%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(240, 25%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(240, 25%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 25%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(240, 25%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 25%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(240, 25%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(240, 25%, 12.5%)'), 'rgb(24, 24, 40)');
  });

  it('hsla(240, 25%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 25%, 12.5%, 0)'),
      'rgba(24, 24, 40, 0)'
    );
  });

  it('hsla(240, 25%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 25%, 12.5%, 0.2)'),
      'rgba(24, 24, 40, 0.2)'
    );
  });

  it('hsla(240, 25%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 25%, 12.5%, 1)'), 'rgb(24, 24, 40)');
  });

  it('hsl(240, 25%, 25%)', () => {
    assert.strictEqual(resolve('hsl(240, 25%, 25%)'), 'rgb(48, 48, 80)');
  });

  it('hsla(240, 25%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 25%, 25%, 0)'),
      'rgba(48, 48, 80, 0)'
    );
  });

  it('hsla(240, 25%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 25%, 25%, 0.2)'),
      'rgba(48, 48, 80, 0.2)'
    );
  });

  it('hsla(240, 25%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 25%, 25%, 1)'), 'rgb(48, 48, 80)');
  });

  it('hsl(240, 25%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(240, 25%, 37.5%)'), 'rgb(72, 72, 120)');
  });

  it('hsla(240, 25%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 25%, 37.5%, 0)'),
      'rgba(72, 72, 120, 0)'
    );
  });

  it('hsla(240, 25%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 25%, 37.5%, 0.2)'),
      'rgba(72, 72, 120, 0.2)'
    );
  });

  it('hsla(240, 25%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 25%, 37.5%, 1)'), 'rgb(72, 72, 120)');
  });

  it('hsl(240, 25%, 50%)', () => {
    assert.strictEqual(resolve('hsl(240, 25%, 50%)'), 'rgb(96, 96, 159)');
  });

  it('hsla(240, 25%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 25%, 50%, 0)'),
      'rgba(96, 96, 159, 0)'
    );
  });

  it('hsla(240, 25%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 25%, 50%, 0.2)'),
      'rgba(96, 96, 159, 0.2)'
    );
  });

  it('hsla(240, 25%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 25%, 50%, 1)'), 'rgb(96, 96, 159)');
  });

  it('hsl(240, 25%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(240, 25%, 62.5%)'), 'rgb(135, 135, 183)');
  });

  it('hsla(240, 25%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 25%, 62.5%, 0)'),
      'rgba(135, 135, 183, 0)'
    );
  });

  it('hsla(240, 25%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 25%, 62.5%, 0.2)'),
      'rgba(135, 135, 183, 0.2)'
    );
  });

  it('hsla(240, 25%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(240, 25%, 62.5%, 1)'),
      'rgb(135, 135, 183)'
    );
  });

  it('hsl(240, 25%, 75%)', () => {
    assert.strictEqual(resolve('hsl(240, 25%, 75%)'), 'rgb(175, 175, 207)');
  });

  it('hsla(240, 25%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 25%, 75%, 0)'),
      'rgba(175, 175, 207, 0)'
    );
  });

  it('hsla(240, 25%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 25%, 75%, 0.2)'),
      'rgba(175, 175, 207, 0.2)'
    );
  });

  it('hsla(240, 25%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 25%, 75%, 1)'), 'rgb(175, 175, 207)');
  });

  it('hsl(240, 25%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(240, 25%, 87.5%)'), 'rgb(215, 215, 231)');
  });

  it('hsla(240, 25%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 25%, 87.5%, 0)'),
      'rgba(215, 215, 231, 0)'
    );
  });

  it('hsla(240, 25%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 25%, 87.5%, 0.2)'),
      'rgba(215, 215, 231, 0.2)'
    );
  });

  it('hsla(240, 25%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(240, 25%, 87.5%, 1)'),
      'rgb(215, 215, 231)'
    );
  });

  it('hsl(240, 25%, 100%)', () => {
    assert.strictEqual(resolve('hsl(240, 25%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(240, 25%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 25%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(240, 25%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 25%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(240, 25%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(240, 25%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(240, 37.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(240, 37.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(240, 37.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(240, 37.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(240, 37.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 37.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(240, 37.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 37.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(240, 37.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(240, 37.5%, 12.5%)'), 'rgb(20, 20, 44)');
  });

  it('hsla(240, 37.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 37.5%, 12.5%, 0)'),
      'rgba(20, 20, 44, 0)'
    );
  });

  it('hsla(240, 37.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 37.5%, 12.5%, 0.2)'),
      'rgba(20, 20, 44, 0.2)'
    );
  });

  it('hsla(240, 37.5%, 12.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(240, 37.5%, 12.5%, 1)'),
      'rgb(20, 20, 44)'
    );
  });

  it('hsl(240, 37.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(240, 37.5%, 25%)'), 'rgb(40, 40, 88)');
  });

  it('hsla(240, 37.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 37.5%, 25%, 0)'),
      'rgba(40, 40, 88, 0)'
    );
  });

  it('hsla(240, 37.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 37.5%, 25%, 0.2)'),
      'rgba(40, 40, 88, 0.2)'
    );
  });

  it('hsla(240, 37.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 37.5%, 25%, 1)'), 'rgb(40, 40, 88)');
  });

  it('hsl(240, 37.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(240, 37.5%, 37.5%)'), 'rgb(60, 60, 131)');
  });

  it('hsla(240, 37.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 37.5%, 37.5%, 0)'),
      'rgba(60, 60, 131, 0)'
    );
  });

  it('hsla(240, 37.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 37.5%, 37.5%, 0.2)'),
      'rgba(60, 60, 131, 0.2)'
    );
  });

  it('hsla(240, 37.5%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(240, 37.5%, 37.5%, 1)'),
      'rgb(60, 60, 131)'
    );
  });

  it('hsl(240, 37.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(240, 37.5%, 50%)'), 'rgb(80, 80, 175)');
  });

  it('hsla(240, 37.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 37.5%, 50%, 0)'),
      'rgba(80, 80, 175, 0)'
    );
  });

  it('hsla(240, 37.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 37.5%, 50%, 0.2)'),
      'rgba(80, 80, 175, 0.2)'
    );
  });

  it('hsla(240, 37.5%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 37.5%, 50%, 1)'), 'rgb(80, 80, 175)');
  });

  it('hsl(240, 37.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(240, 37.5%, 62.5%)'), 'rgb(124, 124, 195)');
  });

  it('hsla(240, 37.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 37.5%, 62.5%, 0)'),
      'rgba(124, 124, 195, 0)'
    );
  });

  it('hsla(240, 37.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 37.5%, 62.5%, 0.2)'),
      'rgba(124, 124, 195, 0.2)'
    );
  });

  it('hsla(240, 37.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(240, 37.5%, 62.5%, 1)'),
      'rgb(124, 124, 195)'
    );
  });

  it('hsl(240, 37.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(240, 37.5%, 75%)'), 'rgb(167, 167, 215)');
  });

  it('hsla(240, 37.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 37.5%, 75%, 0)'),
      'rgba(167, 167, 215, 0)'
    );
  });

  it('hsla(240, 37.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 37.5%, 75%, 0.2)'),
      'rgba(167, 167, 215, 0.2)'
    );
  });

  it('hsla(240, 37.5%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(240, 37.5%, 75%, 1)'),
      'rgb(167, 167, 215)'
    );
  });

  it('hsl(240, 37.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(240, 37.5%, 87.5%)'), 'rgb(211, 211, 235)');
  });

  it('hsla(240, 37.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 37.5%, 87.5%, 0)'),
      'rgba(211, 211, 235, 0)'
    );
  });

  it('hsla(240, 37.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 37.5%, 87.5%, 0.2)'),
      'rgba(211, 211, 235, 0.2)'
    );
  });

  it('hsla(240, 37.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(240, 37.5%, 87.5%, 1)'),
      'rgb(211, 211, 235)'
    );
  });

  it('hsl(240, 37.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(240, 37.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(240, 37.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 37.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(240, 37.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 37.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(240, 37.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(240, 37.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(240, 50%, 0%)', () => {
    assert.strictEqual(resolve('hsl(240, 50%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(240, 50%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(240, 50%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(240, 50%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 50%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(240, 50%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 50%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(240, 50%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(240, 50%, 12.5%)'), 'rgb(16, 16, 48)');
  });

  it('hsla(240, 50%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 50%, 12.5%, 0)'),
      'rgba(16, 16, 48, 0)'
    );
  });

  it('hsla(240, 50%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 50%, 12.5%, 0.2)'),
      'rgba(16, 16, 48, 0.2)'
    );
  });

  it('hsla(240, 50%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 50%, 12.5%, 1)'), 'rgb(16, 16, 48)');
  });

  it('hsl(240, 50%, 25%)', () => {
    assert.strictEqual(resolve('hsl(240, 50%, 25%)'), 'rgb(32, 32, 96)');
  });

  it('hsla(240, 50%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 50%, 25%, 0)'),
      'rgba(32, 32, 96, 0)'
    );
  });

  it('hsla(240, 50%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 50%, 25%, 0.2)'),
      'rgba(32, 32, 96, 0.2)'
    );
  });

  it('hsla(240, 50%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 50%, 25%, 1)'), 'rgb(32, 32, 96)');
  });

  it('hsl(240, 50%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(240, 50%, 37.5%)'), 'rgb(48, 48, 143)');
  });

  it('hsla(240, 50%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 50%, 37.5%, 0)'),
      'rgba(48, 48, 143, 0)'
    );
  });

  it('hsla(240, 50%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 50%, 37.5%, 0.2)'),
      'rgba(48, 48, 143, 0.2)'
    );
  });

  it('hsla(240, 50%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 50%, 37.5%, 1)'), 'rgb(48, 48, 143)');
  });

  it('hsl(240, 50%, 50%)', () => {
    assert.strictEqual(resolve('hsl(240, 50%, 50%)'), 'rgb(64, 64, 191)');
  });

  it('hsla(240, 50%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 50%, 50%, 0)'),
      'rgba(64, 64, 191, 0)'
    );
  });

  it('hsla(240, 50%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 50%, 50%, 0.2)'),
      'rgba(64, 64, 191, 0.2)'
    );
  });

  it('hsla(240, 50%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 50%, 50%, 1)'), 'rgb(64, 64, 191)');
  });

  it('hsl(240, 50%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(240, 50%, 62.5%)'), 'rgb(112, 112, 207)');
  });

  it('hsla(240, 50%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 50%, 62.5%, 0)'),
      'rgba(112, 112, 207, 0)'
    );
  });

  it('hsla(240, 50%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 50%, 62.5%, 0.2)'),
      'rgba(112, 112, 207, 0.2)'
    );
  });

  it('hsla(240, 50%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(240, 50%, 62.5%, 1)'),
      'rgb(112, 112, 207)'
    );
  });

  it('hsl(240, 50%, 75%)', () => {
    assert.strictEqual(resolve('hsl(240, 50%, 75%)'), 'rgb(159, 159, 223)');
  });

  it('hsla(240, 50%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 50%, 75%, 0)'),
      'rgba(159, 159, 223, 0)'
    );
  });

  it('hsla(240, 50%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 50%, 75%, 0.2)'),
      'rgba(159, 159, 223, 0.2)'
    );
  });

  it('hsla(240, 50%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 50%, 75%, 1)'), 'rgb(159, 159, 223)');
  });

  it('hsl(240, 50%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(240, 50%, 87.5%)'), 'rgb(207, 207, 239)');
  });

  it('hsla(240, 50%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 50%, 87.5%, 0)'),
      'rgba(207, 207, 239, 0)'
    );
  });

  it('hsla(240, 50%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 50%, 87.5%, 0.2)'),
      'rgba(207, 207, 239, 0.2)'
    );
  });

  it('hsla(240, 50%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(240, 50%, 87.5%, 1)'),
      'rgb(207, 207, 239)'
    );
  });

  it('hsl(240, 50%, 100%)', () => {
    assert.strictEqual(resolve('hsl(240, 50%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(240, 50%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 50%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(240, 50%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 50%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(240, 50%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(240, 50%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(240, 62.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(240, 62.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(240, 62.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(240, 62.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(240, 62.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 62.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(240, 62.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 62.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(240, 62.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(240, 62.5%, 12.5%)'), 'rgb(12, 12, 52)');
  });

  it('hsla(240, 62.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 62.5%, 12.5%, 0)'),
      'rgba(12, 12, 52, 0)'
    );
  });

  it('hsla(240, 62.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 62.5%, 12.5%, 0.2)'),
      'rgba(12, 12, 52, 0.2)'
    );
  });

  it('hsla(240, 62.5%, 12.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(240, 62.5%, 12.5%, 1)'),
      'rgb(12, 12, 52)'
    );
  });

  it('hsl(240, 62.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(240, 62.5%, 25%)'), 'rgb(24, 24, 104)');
  });

  it('hsla(240, 62.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 62.5%, 25%, 0)'),
      'rgba(24, 24, 104, 0)'
    );
  });

  it('hsla(240, 62.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 62.5%, 25%, 0.2)'),
      'rgba(24, 24, 104, 0.2)'
    );
  });

  it('hsla(240, 62.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 62.5%, 25%, 1)'), 'rgb(24, 24, 104)');
  });

  it('hsl(240, 62.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(240, 62.5%, 37.5%)'), 'rgb(36, 36, 155)');
  });

  it('hsla(240, 62.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 62.5%, 37.5%, 0)'),
      'rgba(36, 36, 155, 0)'
    );
  });

  it('hsla(240, 62.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 62.5%, 37.5%, 0.2)'),
      'rgba(36, 36, 155, 0.2)'
    );
  });

  it('hsla(240, 62.5%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(240, 62.5%, 37.5%, 1)'),
      'rgb(36, 36, 155)'
    );
  });

  it('hsl(240, 62.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(240, 62.5%, 50%)'), 'rgb(48, 48, 207)');
  });

  it('hsla(240, 62.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 62.5%, 50%, 0)'),
      'rgba(48, 48, 207, 0)'
    );
  });

  it('hsla(240, 62.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 62.5%, 50%, 0.2)'),
      'rgba(48, 48, 207, 0.2)'
    );
  });

  it('hsla(240, 62.5%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 62.5%, 50%, 1)'), 'rgb(48, 48, 207)');
  });

  it('hsl(240, 62.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(240, 62.5%, 62.5%)'), 'rgb(100, 100, 219)');
  });

  it('hsla(240, 62.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 62.5%, 62.5%, 0)'),
      'rgba(100, 100, 219, 0)'
    );
  });

  it('hsla(240, 62.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 62.5%, 62.5%, 0.2)'),
      'rgba(100, 100, 219, 0.2)'
    );
  });

  it('hsla(240, 62.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(240, 62.5%, 62.5%, 1)'),
      'rgb(100, 100, 219)'
    );
  });

  it('hsl(240, 62.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(240, 62.5%, 75%)'), 'rgb(151, 151, 231)');
  });

  it('hsla(240, 62.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 62.5%, 75%, 0)'),
      'rgba(151, 151, 231, 0)'
    );
  });

  it('hsla(240, 62.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 62.5%, 75%, 0.2)'),
      'rgba(151, 151, 231, 0.2)'
    );
  });

  it('hsla(240, 62.5%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(240, 62.5%, 75%, 1)'),
      'rgb(151, 151, 231)'
    );
  });

  it('hsl(240, 62.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(240, 62.5%, 87.5%)'), 'rgb(203, 203, 243)');
  });

  it('hsla(240, 62.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 62.5%, 87.5%, 0)'),
      'rgba(203, 203, 243, 0)'
    );
  });

  it('hsla(240, 62.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 62.5%, 87.5%, 0.2)'),
      'rgba(203, 203, 243, 0.2)'
    );
  });

  it('hsla(240, 62.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(240, 62.5%, 87.5%, 1)'),
      'rgb(203, 203, 243)'
    );
  });

  it('hsl(240, 62.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(240, 62.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(240, 62.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 62.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(240, 62.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 62.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(240, 62.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(240, 62.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(240, 75%, 0%)', () => {
    assert.strictEqual(resolve('hsl(240, 75%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(240, 75%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(240, 75%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(240, 75%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 75%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(240, 75%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 75%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(240, 75%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(240, 75%, 12.5%)'), 'rgb(8, 8, 56)');
  });

  it('hsla(240, 75%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 75%, 12.5%, 0)'),
      'rgba(8, 8, 56, 0)'
    );
  });

  it('hsla(240, 75%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 75%, 12.5%, 0.2)'),
      'rgba(8, 8, 56, 0.2)'
    );
  });

  it('hsla(240, 75%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 75%, 12.5%, 1)'), 'rgb(8, 8, 56)');
  });

  it('hsl(240, 75%, 25%)', () => {
    assert.strictEqual(resolve('hsl(240, 75%, 25%)'), 'rgb(16, 16, 112)');
  });

  it('hsla(240, 75%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 75%, 25%, 0)'),
      'rgba(16, 16, 112, 0)'
    );
  });

  it('hsla(240, 75%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 75%, 25%, 0.2)'),
      'rgba(16, 16, 112, 0.2)'
    );
  });

  it('hsla(240, 75%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 75%, 25%, 1)'), 'rgb(16, 16, 112)');
  });

  it('hsl(240, 75%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(240, 75%, 37.5%)'), 'rgb(24, 24, 167)');
  });

  it('hsla(240, 75%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 75%, 37.5%, 0)'),
      'rgba(24, 24, 167, 0)'
    );
  });

  it('hsla(240, 75%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 75%, 37.5%, 0.2)'),
      'rgba(24, 24, 167, 0.2)'
    );
  });

  it('hsla(240, 75%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 75%, 37.5%, 1)'), 'rgb(24, 24, 167)');
  });

  it('hsl(240, 75%, 50%)', () => {
    assert.strictEqual(resolve('hsl(240, 75%, 50%)'), 'rgb(32, 32, 223)');
  });

  it('hsla(240, 75%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 75%, 50%, 0)'),
      'rgba(32, 32, 223, 0)'
    );
  });

  it('hsla(240, 75%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 75%, 50%, 0.2)'),
      'rgba(32, 32, 223, 0.2)'
    );
  });

  it('hsla(240, 75%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 75%, 50%, 1)'), 'rgb(32, 32, 223)');
  });

  it('hsl(240, 75%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(240, 75%, 62.5%)'), 'rgb(88, 88, 231)');
  });

  it('hsla(240, 75%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 75%, 62.5%, 0)'),
      'rgba(88, 88, 231, 0)'
    );
  });

  it('hsla(240, 75%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 75%, 62.5%, 0.2)'),
      'rgba(88, 88, 231, 0.2)'
    );
  });

  it('hsla(240, 75%, 62.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 75%, 62.5%, 1)'), 'rgb(88, 88, 231)');
  });

  it('hsl(240, 75%, 75%)', () => {
    assert.strictEqual(resolve('hsl(240, 75%, 75%)'), 'rgb(143, 143, 239)');
  });

  it('hsla(240, 75%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 75%, 75%, 0)'),
      'rgba(143, 143, 239, 0)'
    );
  });

  it('hsla(240, 75%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 75%, 75%, 0.2)'),
      'rgba(143, 143, 239, 0.2)'
    );
  });

  it('hsla(240, 75%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 75%, 75%, 1)'), 'rgb(143, 143, 239)');
  });

  it('hsl(240, 75%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(240, 75%, 87.5%)'), 'rgb(199, 199, 247)');
  });

  it('hsla(240, 75%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 75%, 87.5%, 0)'),
      'rgba(199, 199, 247, 0)'
    );
  });

  it('hsla(240, 75%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 75%, 87.5%, 0.2)'),
      'rgba(199, 199, 247, 0.2)'
    );
  });

  it('hsla(240, 75%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(240, 75%, 87.5%, 1)'),
      'rgb(199, 199, 247)'
    );
  });

  it('hsl(240, 75%, 100%)', () => {
    assert.strictEqual(resolve('hsl(240, 75%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(240, 75%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 75%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(240, 75%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 75%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(240, 75%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(240, 75%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(240, 87.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(240, 87.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(240, 87.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(240, 87.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(240, 87.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 87.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(240, 87.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 87.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(240, 87.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(240, 87.5%, 12.5%)'), 'rgb(4, 4, 60)');
  });

  it('hsla(240, 87.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 87.5%, 12.5%, 0)'),
      'rgba(4, 4, 60, 0)'
    );
  });

  it('hsla(240, 87.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 87.5%, 12.5%, 0.2)'),
      'rgba(4, 4, 60, 0.2)'
    );
  });

  it('hsla(240, 87.5%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 87.5%, 12.5%, 1)'), 'rgb(4, 4, 60)');
  });

  it('hsl(240, 87.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(240, 87.5%, 25%)'), 'rgb(8, 8, 120)');
  });

  it('hsla(240, 87.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 87.5%, 25%, 0)'),
      'rgba(8, 8, 120, 0)'
    );
  });

  it('hsla(240, 87.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 87.5%, 25%, 0.2)'),
      'rgba(8, 8, 120, 0.2)'
    );
  });

  it('hsla(240, 87.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 87.5%, 25%, 1)'), 'rgb(8, 8, 120)');
  });

  it('hsl(240, 87.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(240, 87.5%, 37.5%)'), 'rgb(12, 12, 179)');
  });

  it('hsla(240, 87.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 87.5%, 37.5%, 0)'),
      'rgba(12, 12, 179, 0)'
    );
  });

  it('hsla(240, 87.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 87.5%, 37.5%, 0.2)'),
      'rgba(12, 12, 179, 0.2)'
    );
  });

  it('hsla(240, 87.5%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(240, 87.5%, 37.5%, 1)'),
      'rgb(12, 12, 179)'
    );
  });

  it('hsl(240, 87.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(240, 87.5%, 50%)'), 'rgb(16, 16, 239)');
  });

  it('hsla(240, 87.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 87.5%, 50%, 0)'),
      'rgba(16, 16, 239, 0)'
    );
  });

  it('hsla(240, 87.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 87.5%, 50%, 0.2)'),
      'rgba(16, 16, 239, 0.2)'
    );
  });

  it('hsla(240, 87.5%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 87.5%, 50%, 1)'), 'rgb(16, 16, 239)');
  });

  it('hsl(240, 87.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(240, 87.5%, 62.5%)'), 'rgb(76, 76, 243)');
  });

  it('hsla(240, 87.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 87.5%, 62.5%, 0)'),
      'rgba(76, 76, 243, 0)'
    );
  });

  it('hsla(240, 87.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 87.5%, 62.5%, 0.2)'),
      'rgba(76, 76, 243, 0.2)'
    );
  });

  it('hsla(240, 87.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(240, 87.5%, 62.5%, 1)'),
      'rgb(76, 76, 243)'
    );
  });

  it('hsl(240, 87.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(240, 87.5%, 75%)'), 'rgb(135, 135, 247)');
  });

  it('hsla(240, 87.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 87.5%, 75%, 0)'),
      'rgba(135, 135, 247, 0)'
    );
  });

  it('hsla(240, 87.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 87.5%, 75%, 0.2)'),
      'rgba(135, 135, 247, 0.2)'
    );
  });

  it('hsla(240, 87.5%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(240, 87.5%, 75%, 1)'),
      'rgb(135, 135, 247)'
    );
  });

  it('hsl(240, 87.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(240, 87.5%, 87.5%)'), 'rgb(195, 195, 251)');
  });

  it('hsla(240, 87.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 87.5%, 87.5%, 0)'),
      'rgba(195, 195, 251, 0)'
    );
  });

  it('hsla(240, 87.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 87.5%, 87.5%, 0.2)'),
      'rgba(195, 195, 251, 0.2)'
    );
  });

  it('hsla(240, 87.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(240, 87.5%, 87.5%, 1)'),
      'rgb(195, 195, 251)'
    );
  });

  it('hsl(240, 87.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(240, 87.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(240, 87.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 87.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(240, 87.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 87.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(240, 87.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(240, 87.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(240, 100%, 0%)', () => {
    assert.strictEqual(resolve('hsl(240, 100%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(240, 100%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(240, 100%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(240, 100%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 100%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(240, 100%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 100%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(240, 100%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(240, 100%, 12.5%)'), 'rgb(0, 0, 64)');
  });

  it('hsla(240, 100%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 100%, 12.5%, 0)'),
      'rgba(0, 0, 64, 0)'
    );
  });

  it('hsla(240, 100%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 100%, 12.5%, 0.2)'),
      'rgba(0, 0, 64, 0.2)'
    );
  });

  it('hsla(240, 100%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 100%, 12.5%, 1)'), 'rgb(0, 0, 64)');
  });

  it('hsl(240, 100%, 25%)', () => {
    assert.strictEqual(resolve('hsl(240, 100%, 25%)'), 'rgb(0, 0, 128)');
  });

  it('hsla(240, 100%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 100%, 25%, 0)'),
      'rgba(0, 0, 128, 0)'
    );
  });

  it('hsla(240, 100%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 100%, 25%, 0.2)'),
      'rgba(0, 0, 128, 0.2)'
    );
  });

  it('hsla(240, 100%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 100%, 25%, 1)'), 'rgb(0, 0, 128)');
  });

  it('hsl(240, 100%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(240, 100%, 37.5%)'), 'rgb(0, 0, 191)');
  });

  it('hsla(240, 100%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 100%, 37.5%, 0)'),
      'rgba(0, 0, 191, 0)'
    );
  });

  it('hsla(240, 100%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 100%, 37.5%, 0.2)'),
      'rgba(0, 0, 191, 0.2)'
    );
  });

  it('hsla(240, 100%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 100%, 37.5%, 1)'), 'rgb(0, 0, 191)');
  });

  it('hsl(240, 100%, 50%)', () => {
    assert.strictEqual(resolve('hsl(240, 100%, 50%)'), 'rgb(0, 0, 255)');
  });

  it('hsla(240, 100%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 100%, 50%, 0)'),
      'rgba(0, 0, 255, 0)'
    );
  });

  it('hsla(240, 100%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 100%, 50%, 0.2)'),
      'rgba(0, 0, 255, 0.2)'
    );
  });

  it('hsla(240, 100%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(240, 100%, 50%, 1)'), 'rgb(0, 0, 255)');
  });

  it('hsl(240, 100%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(240, 100%, 62.5%)'), 'rgb(64, 64, 255)');
  });

  it('hsla(240, 100%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 100%, 62.5%, 0)'),
      'rgba(64, 64, 255, 0)'
    );
  });

  it('hsla(240, 100%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 100%, 62.5%, 0.2)'),
      'rgba(64, 64, 255, 0.2)'
    );
  });

  it('hsla(240, 100%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(240, 100%, 62.5%, 1)'),
      'rgb(64, 64, 255)'
    );
  });

  it('hsl(240, 100%, 75%)', () => {
    assert.strictEqual(resolve('hsl(240, 100%, 75%)'), 'rgb(128, 128, 255)');
  });

  it('hsla(240, 100%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 100%, 75%, 0)'),
      'rgba(128, 128, 255, 0)'
    );
  });

  it('hsla(240, 100%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 100%, 75%, 0.2)'),
      'rgba(128, 128, 255, 0.2)'
    );
  });

  it('hsla(240, 100%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(240, 100%, 75%, 1)'),
      'rgb(128, 128, 255)'
    );
  });

  it('hsl(240, 100%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(240, 100%, 87.5%)'), 'rgb(191, 191, 255)');
  });

  it('hsla(240, 100%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 100%, 87.5%, 0)'),
      'rgba(191, 191, 255, 0)'
    );
  });

  it('hsla(240, 100%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 100%, 87.5%, 0.2)'),
      'rgba(191, 191, 255, 0.2)'
    );
  });

  it('hsla(240, 100%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(240, 100%, 87.5%, 1)'),
      'rgb(191, 191, 255)'
    );
  });

  it('hsl(240, 100%, 100%)', () => {
    assert.strictEqual(resolve('hsl(240, 100%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(240, 100%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(240, 100%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(240, 100%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(240, 100%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(240, 100%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(240, 100%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(270, 0%, 0%)', () => {
    assert.strictEqual(resolve('hsl(270, 0%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(270, 0%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(270, 0%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(270, 0%, 0%, 0.2)', () => {
    assert.strictEqual(resolve('hsla(270, 0%, 0%, 0.2)'), 'rgba(0, 0, 0, 0.2)');
  });

  it('hsla(270, 0%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(270, 0%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(270, 0%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(270, 0%, 12.5%)'), 'rgb(32, 32, 32)');
  });

  it('hsla(270, 0%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 0%, 12.5%, 0)'),
      'rgba(32, 32, 32, 0)'
    );
  });

  it('hsla(270, 0%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 0%, 12.5%, 0.2)'),
      'rgba(32, 32, 32, 0.2)'
    );
  });

  it('hsla(270, 0%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(270, 0%, 12.5%, 1)'), 'rgb(32, 32, 32)');
  });

  it('hsl(270, 0%, 25%)', () => {
    assert.strictEqual(resolve('hsl(270, 0%, 25%)'), 'rgb(64, 64, 64)');
  });

  it('hsla(270, 0%, 25%, 0)', () => {
    assert.strictEqual(resolve('hsla(270, 0%, 25%, 0)'), 'rgba(64, 64, 64, 0)');
  });

  it('hsla(270, 0%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 0%, 25%, 0.2)'),
      'rgba(64, 64, 64, 0.2)'
    );
  });

  it('hsla(270, 0%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(270, 0%, 25%, 1)'), 'rgb(64, 64, 64)');
  });

  it('hsl(270, 0%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(270, 0%, 37.5%)'), 'rgb(96, 96, 96)');
  });

  it('hsla(270, 0%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 0%, 37.5%, 0)'),
      'rgba(96, 96, 96, 0)'
    );
  });

  it('hsla(270, 0%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 0%, 37.5%, 0.2)'),
      'rgba(96, 96, 96, 0.2)'
    );
  });

  it('hsla(270, 0%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(270, 0%, 37.5%, 1)'), 'rgb(96, 96, 96)');
  });

  it('hsl(270, 0%, 50%)', () => {
    assert.strictEqual(resolve('hsl(270, 0%, 50%)'), 'rgb(128, 128, 128)');
  });

  it('hsla(270, 0%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 0%, 50%, 0)'),
      'rgba(128, 128, 128, 0)'
    );
  });

  it('hsla(270, 0%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 0%, 50%, 0.2)'),
      'rgba(128, 128, 128, 0.2)'
    );
  });

  it('hsla(270, 0%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(270, 0%, 50%, 1)'), 'rgb(128, 128, 128)');
  });

  it('hsl(270, 0%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(270, 0%, 62.5%)'), 'rgb(159, 159, 159)');
  });

  it('hsla(270, 0%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 0%, 62.5%, 0)'),
      'rgba(159, 159, 159, 0)'
    );
  });

  it('hsla(270, 0%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 0%, 62.5%, 0.2)'),
      'rgba(159, 159, 159, 0.2)'
    );
  });

  it('hsla(270, 0%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(270, 0%, 62.5%, 1)'),
      'rgb(159, 159, 159)'
    );
  });

  it('hsl(270, 0%, 75%)', () => {
    assert.strictEqual(resolve('hsl(270, 0%, 75%)'), 'rgb(191, 191, 191)');
  });

  it('hsla(270, 0%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 0%, 75%, 0)'),
      'rgba(191, 191, 191, 0)'
    );
  });

  it('hsla(270, 0%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 0%, 75%, 0.2)'),
      'rgba(191, 191, 191, 0.2)'
    );
  });

  it('hsla(270, 0%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(270, 0%, 75%, 1)'), 'rgb(191, 191, 191)');
  });

  it('hsl(270, 0%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(270, 0%, 87.5%)'), 'rgb(223, 223, 223)');
  });

  it('hsla(270, 0%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 0%, 87.5%, 0)'),
      'rgba(223, 223, 223, 0)'
    );
  });

  it('hsla(270, 0%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 0%, 87.5%, 0.2)'),
      'rgba(223, 223, 223, 0.2)'
    );
  });

  it('hsla(270, 0%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(270, 0%, 87.5%, 1)'),
      'rgb(223, 223, 223)'
    );
  });

  it('hsl(270, 0%, 100%)', () => {
    assert.strictEqual(resolve('hsl(270, 0%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(270, 0%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 0%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(270, 0%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 0%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(270, 0%, 100%, 1)', () => {
    assert.strictEqual(resolve('hsla(270, 0%, 100%, 1)'), 'rgb(255, 255, 255)');
  });

  it('hsl(270, 12.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(270, 12.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(270, 12.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(270, 12.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(270, 12.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 12.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(270, 12.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(270, 12.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(270, 12.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(270, 12.5%, 12.5%)'), 'rgb(32, 28, 36)');
  });

  it('hsla(270, 12.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 12.5%, 12.5%, 0)'),
      'rgba(32, 28, 36, 0)'
    );
  });

  it('hsla(270, 12.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 12.5%, 12.5%, 0.2)'),
      'rgba(32, 28, 36, 0.2)'
    );
  });

  it('hsla(270, 12.5%, 12.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(270, 12.5%, 12.5%, 1)'),
      'rgb(32, 28, 36)'
    );
  });

  it('hsl(270, 12.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(270, 12.5%, 25%)'), 'rgb(64, 56, 72)');
  });

  it('hsla(270, 12.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 12.5%, 25%, 0)'),
      'rgba(64, 56, 72, 0)'
    );
  });

  it('hsla(270, 12.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 12.5%, 25%, 0.2)'),
      'rgba(64, 56, 72, 0.2)'
    );
  });

  it('hsla(270, 12.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(270, 12.5%, 25%, 1)'), 'rgb(64, 56, 72)');
  });

  it('hsl(270, 12.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(270, 12.5%, 37.5%)'), 'rgb(96, 84, 108)');
  });

  it('hsla(270, 12.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 12.5%, 37.5%, 0)'),
      'rgba(96, 84, 108, 0)'
    );
  });

  it('hsla(270, 12.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 12.5%, 37.5%, 0.2)'),
      'rgba(96, 84, 108, 0.2)'
    );
  });

  it('hsla(270, 12.5%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(270, 12.5%, 37.5%, 1)'),
      'rgb(96, 84, 108)'
    );
  });

  it('hsl(270, 12.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(270, 12.5%, 50%)'), 'rgb(128, 112, 143)');
  });

  it('hsla(270, 12.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 12.5%, 50%, 0)'),
      'rgba(128, 112, 143, 0)'
    );
  });

  it('hsla(270, 12.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 12.5%, 50%, 0.2)'),
      'rgba(128, 112, 143, 0.2)'
    );
  });

  it('hsla(270, 12.5%, 50%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(270, 12.5%, 50%, 1)'),
      'rgb(128, 112, 143)'
    );
  });

  it('hsl(270, 12.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(270, 12.5%, 62.5%)'), 'rgb(159, 147, 171)');
  });

  it('hsla(270, 12.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 12.5%, 62.5%, 0)'),
      'rgba(159, 147, 171, 0)'
    );
  });

  it('hsla(270, 12.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 12.5%, 62.5%, 0.2)'),
      'rgba(159, 147, 171, 0.2)'
    );
  });

  it('hsla(270, 12.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(270, 12.5%, 62.5%, 1)'),
      'rgb(159, 147, 171)'
    );
  });

  it('hsl(270, 12.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(270, 12.5%, 75%)'), 'rgb(191, 183, 199)');
  });

  it('hsla(270, 12.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 12.5%, 75%, 0)'),
      'rgba(191, 183, 199, 0)'
    );
  });

  it('hsla(270, 12.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 12.5%, 75%, 0.2)'),
      'rgba(191, 183, 199, 0.2)'
    );
  });

  it('hsla(270, 12.5%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(270, 12.5%, 75%, 1)'),
      'rgb(191, 183, 199)'
    );
  });

  it('hsl(270, 12.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(270, 12.5%, 87.5%)'), 'rgb(223, 219, 227)');
  });

  it('hsla(270, 12.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 12.5%, 87.5%, 0)'),
      'rgba(223, 219, 227, 0)'
    );
  });

  it('hsla(270, 12.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 12.5%, 87.5%, 0.2)'),
      'rgba(223, 219, 227, 0.2)'
    );
  });

  it('hsla(270, 12.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(270, 12.5%, 87.5%, 1)'),
      'rgb(223, 219, 227)'
    );
  });

  it('hsl(270, 12.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(270, 12.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(270, 12.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 12.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(270, 12.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 12.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(270, 12.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(270, 12.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(270, 25%, 0%)', () => {
    assert.strictEqual(resolve('hsl(270, 25%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(270, 25%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(270, 25%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(270, 25%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 25%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(270, 25%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(270, 25%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(270, 25%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(270, 25%, 12.5%)'), 'rgb(32, 24, 40)');
  });

  it('hsla(270, 25%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 25%, 12.5%, 0)'),
      'rgba(32, 24, 40, 0)'
    );
  });

  it('hsla(270, 25%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 25%, 12.5%, 0.2)'),
      'rgba(32, 24, 40, 0.2)'
    );
  });

  it('hsla(270, 25%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(270, 25%, 12.5%, 1)'), 'rgb(32, 24, 40)');
  });

  it('hsl(270, 25%, 25%)', () => {
    assert.strictEqual(resolve('hsl(270, 25%, 25%)'), 'rgb(64, 48, 80)');
  });

  it('hsla(270, 25%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 25%, 25%, 0)'),
      'rgba(64, 48, 80, 0)'
    );
  });

  it('hsla(270, 25%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 25%, 25%, 0.2)'),
      'rgba(64, 48, 80, 0.2)'
    );
  });

  it('hsla(270, 25%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(270, 25%, 25%, 1)'), 'rgb(64, 48, 80)');
  });

  it('hsl(270, 25%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(270, 25%, 37.5%)'), 'rgb(96, 72, 120)');
  });

  it('hsla(270, 25%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 25%, 37.5%, 0)'),
      'rgba(96, 72, 120, 0)'
    );
  });

  it('hsla(270, 25%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 25%, 37.5%, 0.2)'),
      'rgba(96, 72, 120, 0.2)'
    );
  });

  it('hsla(270, 25%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(270, 25%, 37.5%, 1)'), 'rgb(96, 72, 120)');
  });

  it('hsl(270, 25%, 50%)', () => {
    assert.strictEqual(resolve('hsl(270, 25%, 50%)'), 'rgb(128, 96, 159)');
  });

  it('hsla(270, 25%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 25%, 50%, 0)'),
      'rgba(128, 96, 159, 0)'
    );
  });

  it('hsla(270, 25%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 25%, 50%, 0.2)'),
      'rgba(128, 96, 159, 0.2)'
    );
  });

  it('hsla(270, 25%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(270, 25%, 50%, 1)'), 'rgb(128, 96, 159)');
  });

  it('hsl(270, 25%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(270, 25%, 62.5%)'), 'rgb(159, 135, 183)');
  });

  it('hsla(270, 25%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 25%, 62.5%, 0)'),
      'rgba(159, 135, 183, 0)'
    );
  });

  it('hsla(270, 25%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 25%, 62.5%, 0.2)'),
      'rgba(159, 135, 183, 0.2)'
    );
  });

  it('hsla(270, 25%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(270, 25%, 62.5%, 1)'),
      'rgb(159, 135, 183)'
    );
  });

  it('hsl(270, 25%, 75%)', () => {
    assert.strictEqual(resolve('hsl(270, 25%, 75%)'), 'rgb(191, 175, 207)');
  });

  it('hsla(270, 25%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 25%, 75%, 0)'),
      'rgba(191, 175, 207, 0)'
    );
  });

  it('hsla(270, 25%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 25%, 75%, 0.2)'),
      'rgba(191, 175, 207, 0.2)'
    );
  });

  it('hsla(270, 25%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(270, 25%, 75%, 1)'), 'rgb(191, 175, 207)');
  });

  it('hsl(270, 25%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(270, 25%, 87.5%)'), 'rgb(223, 215, 231)');
  });

  it('hsla(270, 25%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 25%, 87.5%, 0)'),
      'rgba(223, 215, 231, 0)'
    );
  });

  it('hsla(270, 25%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 25%, 87.5%, 0.2)'),
      'rgba(223, 215, 231, 0.2)'
    );
  });

  it('hsla(270, 25%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(270, 25%, 87.5%, 1)'),
      'rgb(223, 215, 231)'
    );
  });

  it('hsl(270, 25%, 100%)', () => {
    assert.strictEqual(resolve('hsl(270, 25%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(270, 25%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 25%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(270, 25%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 25%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(270, 25%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(270, 25%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(270, 37.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(270, 37.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(270, 37.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(270, 37.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(270, 37.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 37.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(270, 37.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(270, 37.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(270, 37.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(270, 37.5%, 12.5%)'), 'rgb(32, 20, 44)');
  });

  it('hsla(270, 37.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 37.5%, 12.5%, 0)'),
      'rgba(32, 20, 44, 0)'
    );
  });

  it('hsla(270, 37.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 37.5%, 12.5%, 0.2)'),
      'rgba(32, 20, 44, 0.2)'
    );
  });

  it('hsla(270, 37.5%, 12.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(270, 37.5%, 12.5%, 1)'),
      'rgb(32, 20, 44)'
    );
  });

  it('hsl(270, 37.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(270, 37.5%, 25%)'), 'rgb(64, 40, 88)');
  });

  it('hsla(270, 37.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 37.5%, 25%, 0)'),
      'rgba(64, 40, 88, 0)'
    );
  });

  it('hsla(270, 37.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 37.5%, 25%, 0.2)'),
      'rgba(64, 40, 88, 0.2)'
    );
  });

  it('hsla(270, 37.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(270, 37.5%, 25%, 1)'), 'rgb(64, 40, 88)');
  });

  it('hsl(270, 37.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(270, 37.5%, 37.5%)'), 'rgb(96, 60, 131)');
  });

  it('hsla(270, 37.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 37.5%, 37.5%, 0)'),
      'rgba(96, 60, 131, 0)'
    );
  });

  it('hsla(270, 37.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 37.5%, 37.5%, 0.2)'),
      'rgba(96, 60, 131, 0.2)'
    );
  });

  it('hsla(270, 37.5%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(270, 37.5%, 37.5%, 1)'),
      'rgb(96, 60, 131)'
    );
  });

  it('hsl(270, 37.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(270, 37.5%, 50%)'), 'rgb(128, 80, 175)');
  });

  it('hsla(270, 37.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 37.5%, 50%, 0)'),
      'rgba(128, 80, 175, 0)'
    );
  });

  it('hsla(270, 37.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 37.5%, 50%, 0.2)'),
      'rgba(128, 80, 175, 0.2)'
    );
  });

  it('hsla(270, 37.5%, 50%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(270, 37.5%, 50%, 1)'),
      'rgb(128, 80, 175)'
    );
  });

  it('hsl(270, 37.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(270, 37.5%, 62.5%)'), 'rgb(159, 124, 195)');
  });

  it('hsla(270, 37.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 37.5%, 62.5%, 0)'),
      'rgba(159, 124, 195, 0)'
    );
  });

  it('hsla(270, 37.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 37.5%, 62.5%, 0.2)'),
      'rgba(159, 124, 195, 0.2)'
    );
  });

  it('hsla(270, 37.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(270, 37.5%, 62.5%, 1)'),
      'rgb(159, 124, 195)'
    );
  });

  it('hsl(270, 37.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(270, 37.5%, 75%)'), 'rgb(191, 167, 215)');
  });

  it('hsla(270, 37.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 37.5%, 75%, 0)'),
      'rgba(191, 167, 215, 0)'
    );
  });

  it('hsla(270, 37.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 37.5%, 75%, 0.2)'),
      'rgba(191, 167, 215, 0.2)'
    );
  });

  it('hsla(270, 37.5%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(270, 37.5%, 75%, 1)'),
      'rgb(191, 167, 215)'
    );
  });

  it('hsl(270, 37.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(270, 37.5%, 87.5%)'), 'rgb(223, 211, 235)');
  });

  it('hsla(270, 37.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 37.5%, 87.5%, 0)'),
      'rgba(223, 211, 235, 0)'
    );
  });

  it('hsla(270, 37.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 37.5%, 87.5%, 0.2)'),
      'rgba(223, 211, 235, 0.2)'
    );
  });

  it('hsla(270, 37.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(270, 37.5%, 87.5%, 1)'),
      'rgb(223, 211, 235)'
    );
  });

  it('hsl(270, 37.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(270, 37.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(270, 37.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 37.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(270, 37.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 37.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(270, 37.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(270, 37.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(270, 50%, 0%)', () => {
    assert.strictEqual(resolve('hsl(270, 50%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(270, 50%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(270, 50%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(270, 50%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 50%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(270, 50%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(270, 50%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(270, 50%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(270, 50%, 12.5%)'), 'rgb(32, 16, 48)');
  });

  it('hsla(270, 50%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 50%, 12.5%, 0)'),
      'rgba(32, 16, 48, 0)'
    );
  });

  it('hsla(270, 50%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 50%, 12.5%, 0.2)'),
      'rgba(32, 16, 48, 0.2)'
    );
  });

  it('hsla(270, 50%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(270, 50%, 12.5%, 1)'), 'rgb(32, 16, 48)');
  });

  it('hsl(270, 50%, 25%)', () => {
    assert.strictEqual(resolve('hsl(270, 50%, 25%)'), 'rgb(64, 32, 96)');
  });

  it('hsla(270, 50%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 50%, 25%, 0)'),
      'rgba(64, 32, 96, 0)'
    );
  });

  it('hsla(270, 50%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 50%, 25%, 0.2)'),
      'rgba(64, 32, 96, 0.2)'
    );
  });

  it('hsla(270, 50%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(270, 50%, 25%, 1)'), 'rgb(64, 32, 96)');
  });

  it('hsl(270, 50%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(270, 50%, 37.5%)'), 'rgb(96, 48, 143)');
  });

  it('hsla(270, 50%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 50%, 37.5%, 0)'),
      'rgba(96, 48, 143, 0)'
    );
  });

  it('hsla(270, 50%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 50%, 37.5%, 0.2)'),
      'rgba(96, 48, 143, 0.2)'
    );
  });

  it('hsla(270, 50%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(270, 50%, 37.5%, 1)'), 'rgb(96, 48, 143)');
  });

  it('hsl(270, 50%, 50%)', () => {
    assert.strictEqual(resolve('hsl(270, 50%, 50%)'), 'rgb(128, 64, 191)');
  });

  it('hsla(270, 50%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 50%, 50%, 0)'),
      'rgba(128, 64, 191, 0)'
    );
  });

  it('hsla(270, 50%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 50%, 50%, 0.2)'),
      'rgba(128, 64, 191, 0.2)'
    );
  });

  it('hsla(270, 50%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(270, 50%, 50%, 1)'), 'rgb(128, 64, 191)');
  });

  it('hsl(270, 50%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(270, 50%, 62.5%)'), 'rgb(159, 112, 207)');
  });

  it('hsla(270, 50%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 50%, 62.5%, 0)'),
      'rgba(159, 112, 207, 0)'
    );
  });

  it('hsla(270, 50%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 50%, 62.5%, 0.2)'),
      'rgba(159, 112, 207, 0.2)'
    );
  });

  it('hsla(270, 50%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(270, 50%, 62.5%, 1)'),
      'rgb(159, 112, 207)'
    );
  });

  it('hsl(270, 50%, 75%)', () => {
    assert.strictEqual(resolve('hsl(270, 50%, 75%)'), 'rgb(191, 159, 223)');
  });

  it('hsla(270, 50%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 50%, 75%, 0)'),
      'rgba(191, 159, 223, 0)'
    );
  });

  it('hsla(270, 50%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 50%, 75%, 0.2)'),
      'rgba(191, 159, 223, 0.2)'
    );
  });

  it('hsla(270, 50%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(270, 50%, 75%, 1)'), 'rgb(191, 159, 223)');
  });

  it('hsl(270, 50%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(270, 50%, 87.5%)'), 'rgb(223, 207, 239)');
  });

  it('hsla(270, 50%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 50%, 87.5%, 0)'),
      'rgba(223, 207, 239, 0)'
    );
  });

  it('hsla(270, 50%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 50%, 87.5%, 0.2)'),
      'rgba(223, 207, 239, 0.2)'
    );
  });

  it('hsla(270, 50%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(270, 50%, 87.5%, 1)'),
      'rgb(223, 207, 239)'
    );
  });

  it('hsl(270, 50%, 100%)', () => {
    assert.strictEqual(resolve('hsl(270, 50%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(270, 50%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 50%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(270, 50%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 50%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(270, 50%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(270, 50%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(270, 62.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(270, 62.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(270, 62.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(270, 62.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(270, 62.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 62.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(270, 62.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(270, 62.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(270, 62.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(270, 62.5%, 12.5%)'), 'rgb(32, 12, 52)');
  });

  it('hsla(270, 62.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 62.5%, 12.5%, 0)'),
      'rgba(32, 12, 52, 0)'
    );
  });

  it('hsla(270, 62.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 62.5%, 12.5%, 0.2)'),
      'rgba(32, 12, 52, 0.2)'
    );
  });

  it('hsla(270, 62.5%, 12.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(270, 62.5%, 12.5%, 1)'),
      'rgb(32, 12, 52)'
    );
  });

  it('hsl(270, 62.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(270, 62.5%, 25%)'), 'rgb(64, 24, 104)');
  });

  it('hsla(270, 62.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 62.5%, 25%, 0)'),
      'rgba(64, 24, 104, 0)'
    );
  });

  it('hsla(270, 62.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 62.5%, 25%, 0.2)'),
      'rgba(64, 24, 104, 0.2)'
    );
  });

  it('hsla(270, 62.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(270, 62.5%, 25%, 1)'), 'rgb(64, 24, 104)');
  });

  it('hsl(270, 62.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(270, 62.5%, 37.5%)'), 'rgb(96, 36, 155)');
  });

  it('hsla(270, 62.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 62.5%, 37.5%, 0)'),
      'rgba(96, 36, 155, 0)'
    );
  });

  it('hsla(270, 62.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 62.5%, 37.5%, 0.2)'),
      'rgba(96, 36, 155, 0.2)'
    );
  });

  it('hsla(270, 62.5%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(270, 62.5%, 37.5%, 1)'),
      'rgb(96, 36, 155)'
    );
  });

  it('hsl(270, 62.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(270, 62.5%, 50%)'), 'rgb(128, 48, 207)');
  });

  it('hsla(270, 62.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 62.5%, 50%, 0)'),
      'rgba(128, 48, 207, 0)'
    );
  });

  it('hsla(270, 62.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 62.5%, 50%, 0.2)'),
      'rgba(128, 48, 207, 0.2)'
    );
  });

  it('hsla(270, 62.5%, 50%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(270, 62.5%, 50%, 1)'),
      'rgb(128, 48, 207)'
    );
  });

  it('hsl(270, 62.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(270, 62.5%, 62.5%)'), 'rgb(159, 100, 219)');
  });

  it('hsla(270, 62.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 62.5%, 62.5%, 0)'),
      'rgba(159, 100, 219, 0)'
    );
  });

  it('hsla(270, 62.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 62.5%, 62.5%, 0.2)'),
      'rgba(159, 100, 219, 0.2)'
    );
  });

  it('hsla(270, 62.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(270, 62.5%, 62.5%, 1)'),
      'rgb(159, 100, 219)'
    );
  });

  it('hsl(270, 62.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(270, 62.5%, 75%)'), 'rgb(191, 151, 231)');
  });

  it('hsla(270, 62.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 62.5%, 75%, 0)'),
      'rgba(191, 151, 231, 0)'
    );
  });

  it('hsla(270, 62.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 62.5%, 75%, 0.2)'),
      'rgba(191, 151, 231, 0.2)'
    );
  });

  it('hsla(270, 62.5%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(270, 62.5%, 75%, 1)'),
      'rgb(191, 151, 231)'
    );
  });

  it('hsl(270, 62.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(270, 62.5%, 87.5%)'), 'rgb(223, 203, 243)');
  });

  it('hsla(270, 62.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 62.5%, 87.5%, 0)'),
      'rgba(223, 203, 243, 0)'
    );
  });

  it('hsla(270, 62.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 62.5%, 87.5%, 0.2)'),
      'rgba(223, 203, 243, 0.2)'
    );
  });

  it('hsla(270, 62.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(270, 62.5%, 87.5%, 1)'),
      'rgb(223, 203, 243)'
    );
  });

  it('hsl(270, 62.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(270, 62.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(270, 62.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 62.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(270, 62.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 62.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(270, 62.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(270, 62.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(270, 75%, 0%)', () => {
    assert.strictEqual(resolve('hsl(270, 75%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(270, 75%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(270, 75%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(270, 75%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 75%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(270, 75%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(270, 75%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(270, 75%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(270, 75%, 12.5%)'), 'rgb(32, 8, 56)');
  });

  it('hsla(270, 75%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 75%, 12.5%, 0)'),
      'rgba(32, 8, 56, 0)'
    );
  });

  it('hsla(270, 75%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 75%, 12.5%, 0.2)'),
      'rgba(32, 8, 56, 0.2)'
    );
  });

  it('hsla(270, 75%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(270, 75%, 12.5%, 1)'), 'rgb(32, 8, 56)');
  });

  it('hsl(270, 75%, 25%)', () => {
    assert.strictEqual(resolve('hsl(270, 75%, 25%)'), 'rgb(64, 16, 112)');
  });

  it('hsla(270, 75%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 75%, 25%, 0)'),
      'rgba(64, 16, 112, 0)'
    );
  });

  it('hsla(270, 75%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 75%, 25%, 0.2)'),
      'rgba(64, 16, 112, 0.2)'
    );
  });

  it('hsla(270, 75%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(270, 75%, 25%, 1)'), 'rgb(64, 16, 112)');
  });

  it('hsl(270, 75%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(270, 75%, 37.5%)'), 'rgb(96, 24, 167)');
  });

  it('hsla(270, 75%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 75%, 37.5%, 0)'),
      'rgba(96, 24, 167, 0)'
    );
  });

  it('hsla(270, 75%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 75%, 37.5%, 0.2)'),
      'rgba(96, 24, 167, 0.2)'
    );
  });

  it('hsla(270, 75%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(270, 75%, 37.5%, 1)'), 'rgb(96, 24, 167)');
  });

  it('hsl(270, 75%, 50%)', () => {
    assert.strictEqual(resolve('hsl(270, 75%, 50%)'), 'rgb(128, 32, 223)');
  });

  it('hsla(270, 75%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 75%, 50%, 0)'),
      'rgba(128, 32, 223, 0)'
    );
  });

  it('hsla(270, 75%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 75%, 50%, 0.2)'),
      'rgba(128, 32, 223, 0.2)'
    );
  });

  it('hsla(270, 75%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(270, 75%, 50%, 1)'), 'rgb(128, 32, 223)');
  });

  it('hsl(270, 75%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(270, 75%, 62.5%)'), 'rgb(159, 88, 231)');
  });

  it('hsla(270, 75%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 75%, 62.5%, 0)'),
      'rgba(159, 88, 231, 0)'
    );
  });

  it('hsla(270, 75%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 75%, 62.5%, 0.2)'),
      'rgba(159, 88, 231, 0.2)'
    );
  });

  it('hsla(270, 75%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(270, 75%, 62.5%, 1)'),
      'rgb(159, 88, 231)'
    );
  });

  it('hsl(270, 75%, 75%)', () => {
    assert.strictEqual(resolve('hsl(270, 75%, 75%)'), 'rgb(191, 143, 239)');
  });

  it('hsla(270, 75%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 75%, 75%, 0)'),
      'rgba(191, 143, 239, 0)'
    );
  });

  it('hsla(270, 75%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 75%, 75%, 0.2)'),
      'rgba(191, 143, 239, 0.2)'
    );
  });

  it('hsla(270, 75%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(270, 75%, 75%, 1)'), 'rgb(191, 143, 239)');
  });

  it('hsl(270, 75%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(270, 75%, 87.5%)'), 'rgb(223, 199, 247)');
  });

  it('hsla(270, 75%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 75%, 87.5%, 0)'),
      'rgba(223, 199, 247, 0)'
    );
  });

  it('hsla(270, 75%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 75%, 87.5%, 0.2)'),
      'rgba(223, 199, 247, 0.2)'
    );
  });

  it('hsla(270, 75%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(270, 75%, 87.5%, 1)'),
      'rgb(223, 199, 247)'
    );
  });

  it('hsl(270, 75%, 100%)', () => {
    assert.strictEqual(resolve('hsl(270, 75%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(270, 75%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 75%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(270, 75%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 75%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(270, 75%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(270, 75%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(270, 87.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(270, 87.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(270, 87.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(270, 87.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(270, 87.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 87.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(270, 87.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(270, 87.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(270, 87.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(270, 87.5%, 12.5%)'), 'rgb(32, 4, 60)');
  });

  it('hsla(270, 87.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 87.5%, 12.5%, 0)'),
      'rgba(32, 4, 60, 0)'
    );
  });

  it('hsla(270, 87.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 87.5%, 12.5%, 0.2)'),
      'rgba(32, 4, 60, 0.2)'
    );
  });

  it('hsla(270, 87.5%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(270, 87.5%, 12.5%, 1)'), 'rgb(32, 4, 60)');
  });

  it('hsl(270, 87.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(270, 87.5%, 25%)'), 'rgb(64, 8, 120)');
  });

  it('hsla(270, 87.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 87.5%, 25%, 0)'),
      'rgba(64, 8, 120, 0)'
    );
  });

  it('hsla(270, 87.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 87.5%, 25%, 0.2)'),
      'rgba(64, 8, 120, 0.2)'
    );
  });

  it('hsla(270, 87.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(270, 87.5%, 25%, 1)'), 'rgb(64, 8, 120)');
  });

  it('hsl(270, 87.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(270, 87.5%, 37.5%)'), 'rgb(96, 12, 179)');
  });

  it('hsla(270, 87.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 87.5%, 37.5%, 0)'),
      'rgba(96, 12, 179, 0)'
    );
  });

  it('hsla(270, 87.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 87.5%, 37.5%, 0.2)'),
      'rgba(96, 12, 179, 0.2)'
    );
  });

  it('hsla(270, 87.5%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(270, 87.5%, 37.5%, 1)'),
      'rgb(96, 12, 179)'
    );
  });

  it('hsl(270, 87.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(270, 87.5%, 50%)'), 'rgb(128, 16, 239)');
  });

  it('hsla(270, 87.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 87.5%, 50%, 0)'),
      'rgba(128, 16, 239, 0)'
    );
  });

  it('hsla(270, 87.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 87.5%, 50%, 0.2)'),
      'rgba(128, 16, 239, 0.2)'
    );
  });

  it('hsla(270, 87.5%, 50%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(270, 87.5%, 50%, 1)'),
      'rgb(128, 16, 239)'
    );
  });

  it('hsl(270, 87.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(270, 87.5%, 62.5%)'), 'rgb(159, 76, 243)');
  });

  it('hsla(270, 87.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 87.5%, 62.5%, 0)'),
      'rgba(159, 76, 243, 0)'
    );
  });

  it('hsla(270, 87.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 87.5%, 62.5%, 0.2)'),
      'rgba(159, 76, 243, 0.2)'
    );
  });

  it('hsla(270, 87.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(270, 87.5%, 62.5%, 1)'),
      'rgb(159, 76, 243)'
    );
  });

  it('hsl(270, 87.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(270, 87.5%, 75%)'), 'rgb(191, 135, 247)');
  });

  it('hsla(270, 87.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 87.5%, 75%, 0)'),
      'rgba(191, 135, 247, 0)'
    );
  });

  it('hsla(270, 87.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 87.5%, 75%, 0.2)'),
      'rgba(191, 135, 247, 0.2)'
    );
  });

  it('hsla(270, 87.5%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(270, 87.5%, 75%, 1)'),
      'rgb(191, 135, 247)'
    );
  });

  it('hsl(270, 87.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(270, 87.5%, 87.5%)'), 'rgb(223, 195, 251)');
  });

  it('hsla(270, 87.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 87.5%, 87.5%, 0)'),
      'rgba(223, 195, 251, 0)'
    );
  });

  it('hsla(270, 87.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 87.5%, 87.5%, 0.2)'),
      'rgba(223, 195, 251, 0.2)'
    );
  });

  it('hsla(270, 87.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(270, 87.5%, 87.5%, 1)'),
      'rgb(223, 195, 251)'
    );
  });

  it('hsl(270, 87.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(270, 87.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(270, 87.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 87.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(270, 87.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 87.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(270, 87.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(270, 87.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(270, 100%, 0%)', () => {
    assert.strictEqual(resolve('hsl(270, 100%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(270, 100%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(270, 100%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(270, 100%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 100%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(270, 100%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(270, 100%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(270, 100%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(270, 100%, 12.5%)'), 'rgb(32, 0, 64)');
  });

  it('hsla(270, 100%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 100%, 12.5%, 0)'),
      'rgba(32, 0, 64, 0)'
    );
  });

  it('hsla(270, 100%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 100%, 12.5%, 0.2)'),
      'rgba(32, 0, 64, 0.2)'
    );
  });

  it('hsla(270, 100%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(270, 100%, 12.5%, 1)'), 'rgb(32, 0, 64)');
  });

  it('hsl(270, 100%, 25%)', () => {
    assert.strictEqual(resolve('hsl(270, 100%, 25%)'), 'rgb(64, 0, 128)');
  });

  it('hsla(270, 100%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 100%, 25%, 0)'),
      'rgba(64, 0, 128, 0)'
    );
  });

  it('hsla(270, 100%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 100%, 25%, 0.2)'),
      'rgba(64, 0, 128, 0.2)'
    );
  });

  it('hsla(270, 100%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(270, 100%, 25%, 1)'), 'rgb(64, 0, 128)');
  });

  it('hsl(270, 100%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(270, 100%, 37.5%)'), 'rgb(96, 0, 191)');
  });

  it('hsla(270, 100%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 100%, 37.5%, 0)'),
      'rgba(96, 0, 191, 0)'
    );
  });

  it('hsla(270, 100%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 100%, 37.5%, 0.2)'),
      'rgba(96, 0, 191, 0.2)'
    );
  });

  it('hsla(270, 100%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(270, 100%, 37.5%, 1)'), 'rgb(96, 0, 191)');
  });

  it('hsl(270, 100%, 50%)', () => {
    assert.strictEqual(resolve('hsl(270, 100%, 50%)'), 'rgb(128, 0, 255)');
  });

  it('hsla(270, 100%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 100%, 50%, 0)'),
      'rgba(128, 0, 255, 0)'
    );
  });

  it('hsla(270, 100%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 100%, 50%, 0.2)'),
      'rgba(128, 0, 255, 0.2)'
    );
  });

  it('hsla(270, 100%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(270, 100%, 50%, 1)'), 'rgb(128, 0, 255)');
  });

  it('hsl(270, 100%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(270, 100%, 62.5%)'), 'rgb(159, 64, 255)');
  });

  it('hsla(270, 100%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 100%, 62.5%, 0)'),
      'rgba(159, 64, 255, 0)'
    );
  });

  it('hsla(270, 100%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 100%, 62.5%, 0.2)'),
      'rgba(159, 64, 255, 0.2)'
    );
  });

  it('hsla(270, 100%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(270, 100%, 62.5%, 1)'),
      'rgb(159, 64, 255)'
    );
  });

  it('hsl(270, 100%, 75%)', () => {
    assert.strictEqual(resolve('hsl(270, 100%, 75%)'), 'rgb(191, 128, 255)');
  });

  it('hsla(270, 100%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 100%, 75%, 0)'),
      'rgba(191, 128, 255, 0)'
    );
  });

  it('hsla(270, 100%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 100%, 75%, 0.2)'),
      'rgba(191, 128, 255, 0.2)'
    );
  });

  it('hsla(270, 100%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(270, 100%, 75%, 1)'),
      'rgb(191, 128, 255)'
    );
  });

  it('hsl(270, 100%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(270, 100%, 87.5%)'), 'rgb(223, 191, 255)');
  });

  it('hsla(270, 100%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 100%, 87.5%, 0)'),
      'rgba(223, 191, 255, 0)'
    );
  });

  it('hsla(270, 100%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 100%, 87.5%, 0.2)'),
      'rgba(223, 191, 255, 0.2)'
    );
  });

  it('hsla(270, 100%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(270, 100%, 87.5%, 1)'),
      'rgb(223, 191, 255)'
    );
  });

  it('hsl(270, 100%, 100%)', () => {
    assert.strictEqual(resolve('hsl(270, 100%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(270, 100%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(270, 100%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(270, 100%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(270, 100%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(270, 100%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(270, 100%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(300, 0%, 0%)', () => {
    assert.strictEqual(resolve('hsl(300, 0%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(300, 0%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(300, 0%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(300, 0%, 0%, 0.2)', () => {
    assert.strictEqual(resolve('hsla(300, 0%, 0%, 0.2)'), 'rgba(0, 0, 0, 0.2)');
  });

  it('hsla(300, 0%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(300, 0%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(300, 0%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(300, 0%, 12.5%)'), 'rgb(32, 32, 32)');
  });

  it('hsla(300, 0%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 0%, 12.5%, 0)'),
      'rgba(32, 32, 32, 0)'
    );
  });

  it('hsla(300, 0%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 0%, 12.5%, 0.2)'),
      'rgba(32, 32, 32, 0.2)'
    );
  });

  it('hsla(300, 0%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(300, 0%, 12.5%, 1)'), 'rgb(32, 32, 32)');
  });

  it('hsl(300, 0%, 25%)', () => {
    assert.strictEqual(resolve('hsl(300, 0%, 25%)'), 'rgb(64, 64, 64)');
  });

  it('hsla(300, 0%, 25%, 0)', () => {
    assert.strictEqual(resolve('hsla(300, 0%, 25%, 0)'), 'rgba(64, 64, 64, 0)');
  });

  it('hsla(300, 0%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 0%, 25%, 0.2)'),
      'rgba(64, 64, 64, 0.2)'
    );
  });

  it('hsla(300, 0%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(300, 0%, 25%, 1)'), 'rgb(64, 64, 64)');
  });

  it('hsl(300, 0%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(300, 0%, 37.5%)'), 'rgb(96, 96, 96)');
  });

  it('hsla(300, 0%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 0%, 37.5%, 0)'),
      'rgba(96, 96, 96, 0)'
    );
  });

  it('hsla(300, 0%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 0%, 37.5%, 0.2)'),
      'rgba(96, 96, 96, 0.2)'
    );
  });

  it('hsla(300, 0%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(300, 0%, 37.5%, 1)'), 'rgb(96, 96, 96)');
  });

  it('hsl(300, 0%, 50%)', () => {
    assert.strictEqual(resolve('hsl(300, 0%, 50%)'), 'rgb(128, 128, 128)');
  });

  it('hsla(300, 0%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 0%, 50%, 0)'),
      'rgba(128, 128, 128, 0)'
    );
  });

  it('hsla(300, 0%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 0%, 50%, 0.2)'),
      'rgba(128, 128, 128, 0.2)'
    );
  });

  it('hsla(300, 0%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(300, 0%, 50%, 1)'), 'rgb(128, 128, 128)');
  });

  it('hsl(300, 0%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(300, 0%, 62.5%)'), 'rgb(159, 159, 159)');
  });

  it('hsla(300, 0%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 0%, 62.5%, 0)'),
      'rgba(159, 159, 159, 0)'
    );
  });

  it('hsla(300, 0%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 0%, 62.5%, 0.2)'),
      'rgba(159, 159, 159, 0.2)'
    );
  });

  it('hsla(300, 0%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 0%, 62.5%, 1)'),
      'rgb(159, 159, 159)'
    );
  });

  it('hsl(300, 0%, 75%)', () => {
    assert.strictEqual(resolve('hsl(300, 0%, 75%)'), 'rgb(191, 191, 191)');
  });

  it('hsla(300, 0%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 0%, 75%, 0)'),
      'rgba(191, 191, 191, 0)'
    );
  });

  it('hsla(300, 0%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 0%, 75%, 0.2)'),
      'rgba(191, 191, 191, 0.2)'
    );
  });

  it('hsla(300, 0%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(300, 0%, 75%, 1)'), 'rgb(191, 191, 191)');
  });

  it('hsl(300, 0%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(300, 0%, 87.5%)'), 'rgb(223, 223, 223)');
  });

  it('hsla(300, 0%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 0%, 87.5%, 0)'),
      'rgba(223, 223, 223, 0)'
    );
  });

  it('hsla(300, 0%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 0%, 87.5%, 0.2)'),
      'rgba(223, 223, 223, 0.2)'
    );
  });

  it('hsla(300, 0%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 0%, 87.5%, 1)'),
      'rgb(223, 223, 223)'
    );
  });

  it('hsl(300, 0%, 100%)', () => {
    assert.strictEqual(resolve('hsl(300, 0%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(300, 0%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 0%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(300, 0%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 0%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(300, 0%, 100%, 1)', () => {
    assert.strictEqual(resolve('hsla(300, 0%, 100%, 1)'), 'rgb(255, 255, 255)');
  });

  it('hsl(300, 12.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(300, 12.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(300, 12.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(300, 12.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(300, 12.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 12.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(300, 12.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(300, 12.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(300, 12.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(300, 12.5%, 12.5%)'), 'rgb(36, 28, 36)');
  });

  it('hsla(300, 12.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 12.5%, 12.5%, 0)'),
      'rgba(36, 28, 36, 0)'
    );
  });

  it('hsla(300, 12.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 12.5%, 12.5%, 0.2)'),
      'rgba(36, 28, 36, 0.2)'
    );
  });

  it('hsla(300, 12.5%, 12.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 12.5%, 12.5%, 1)'),
      'rgb(36, 28, 36)'
    );
  });

  it('hsl(300, 12.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(300, 12.5%, 25%)'), 'rgb(72, 56, 72)');
  });

  it('hsla(300, 12.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 12.5%, 25%, 0)'),
      'rgba(72, 56, 72, 0)'
    );
  });

  it('hsla(300, 12.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 12.5%, 25%, 0.2)'),
      'rgba(72, 56, 72, 0.2)'
    );
  });

  it('hsla(300, 12.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(300, 12.5%, 25%, 1)'), 'rgb(72, 56, 72)');
  });

  it('hsl(300, 12.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(300, 12.5%, 37.5%)'), 'rgb(108, 84, 108)');
  });

  it('hsla(300, 12.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 12.5%, 37.5%, 0)'),
      'rgba(108, 84, 108, 0)'
    );
  });

  it('hsla(300, 12.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 12.5%, 37.5%, 0.2)'),
      'rgba(108, 84, 108, 0.2)'
    );
  });

  it('hsla(300, 12.5%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 12.5%, 37.5%, 1)'),
      'rgb(108, 84, 108)'
    );
  });

  it('hsl(300, 12.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(300, 12.5%, 50%)'), 'rgb(143, 112, 143)');
  });

  it('hsla(300, 12.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 12.5%, 50%, 0)'),
      'rgba(143, 112, 143, 0)'
    );
  });

  it('hsla(300, 12.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 12.5%, 50%, 0.2)'),
      'rgba(143, 112, 143, 0.2)'
    );
  });

  it('hsla(300, 12.5%, 50%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 12.5%, 50%, 1)'),
      'rgb(143, 112, 143)'
    );
  });

  it('hsl(300, 12.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(300, 12.5%, 62.5%)'), 'rgb(171, 147, 171)');
  });

  it('hsla(300, 12.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 12.5%, 62.5%, 0)'),
      'rgba(171, 147, 171, 0)'
    );
  });

  it('hsla(300, 12.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 12.5%, 62.5%, 0.2)'),
      'rgba(171, 147, 171, 0.2)'
    );
  });

  it('hsla(300, 12.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 12.5%, 62.5%, 1)'),
      'rgb(171, 147, 171)'
    );
  });

  it('hsl(300, 12.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(300, 12.5%, 75%)'), 'rgb(199, 183, 199)');
  });

  it('hsla(300, 12.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 12.5%, 75%, 0)'),
      'rgba(199, 183, 199, 0)'
    );
  });

  it('hsla(300, 12.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 12.5%, 75%, 0.2)'),
      'rgba(199, 183, 199, 0.2)'
    );
  });

  it('hsla(300, 12.5%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 12.5%, 75%, 1)'),
      'rgb(199, 183, 199)'
    );
  });

  it('hsl(300, 12.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(300, 12.5%, 87.5%)'), 'rgb(227, 219, 227)');
  });

  it('hsla(300, 12.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 12.5%, 87.5%, 0)'),
      'rgba(227, 219, 227, 0)'
    );
  });

  it('hsla(300, 12.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 12.5%, 87.5%, 0.2)'),
      'rgba(227, 219, 227, 0.2)'
    );
  });

  it('hsla(300, 12.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 12.5%, 87.5%, 1)'),
      'rgb(227, 219, 227)'
    );
  });

  it('hsl(300, 12.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(300, 12.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(300, 12.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 12.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(300, 12.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 12.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(300, 12.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 12.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(300, 25%, 0%)', () => {
    assert.strictEqual(resolve('hsl(300, 25%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(300, 25%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(300, 25%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(300, 25%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 25%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(300, 25%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(300, 25%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(300, 25%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(300, 25%, 12.5%)'), 'rgb(40, 24, 40)');
  });

  it('hsla(300, 25%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 25%, 12.5%, 0)'),
      'rgba(40, 24, 40, 0)'
    );
  });

  it('hsla(300, 25%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 25%, 12.5%, 0.2)'),
      'rgba(40, 24, 40, 0.2)'
    );
  });

  it('hsla(300, 25%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(300, 25%, 12.5%, 1)'), 'rgb(40, 24, 40)');
  });

  it('hsl(300, 25%, 25%)', () => {
    assert.strictEqual(resolve('hsl(300, 25%, 25%)'), 'rgb(80, 48, 80)');
  });

  it('hsla(300, 25%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 25%, 25%, 0)'),
      'rgba(80, 48, 80, 0)'
    );
  });

  it('hsla(300, 25%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 25%, 25%, 0.2)'),
      'rgba(80, 48, 80, 0.2)'
    );
  });

  it('hsla(300, 25%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(300, 25%, 25%, 1)'), 'rgb(80, 48, 80)');
  });

  it('hsl(300, 25%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(300, 25%, 37.5%)'), 'rgb(120, 72, 120)');
  });

  it('hsla(300, 25%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 25%, 37.5%, 0)'),
      'rgba(120, 72, 120, 0)'
    );
  });

  it('hsla(300, 25%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 25%, 37.5%, 0.2)'),
      'rgba(120, 72, 120, 0.2)'
    );
  });

  it('hsla(300, 25%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 25%, 37.5%, 1)'),
      'rgb(120, 72, 120)'
    );
  });

  it('hsl(300, 25%, 50%)', () => {
    assert.strictEqual(resolve('hsl(300, 25%, 50%)'), 'rgb(159, 96, 159)');
  });

  it('hsla(300, 25%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 25%, 50%, 0)'),
      'rgba(159, 96, 159, 0)'
    );
  });

  it('hsla(300, 25%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 25%, 50%, 0.2)'),
      'rgba(159, 96, 159, 0.2)'
    );
  });

  it('hsla(300, 25%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(300, 25%, 50%, 1)'), 'rgb(159, 96, 159)');
  });

  it('hsl(300, 25%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(300, 25%, 62.5%)'), 'rgb(183, 135, 183)');
  });

  it('hsla(300, 25%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 25%, 62.5%, 0)'),
      'rgba(183, 135, 183, 0)'
    );
  });

  it('hsla(300, 25%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 25%, 62.5%, 0.2)'),
      'rgba(183, 135, 183, 0.2)'
    );
  });

  it('hsla(300, 25%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 25%, 62.5%, 1)'),
      'rgb(183, 135, 183)'
    );
  });

  it('hsl(300, 25%, 75%)', () => {
    assert.strictEqual(resolve('hsl(300, 25%, 75%)'), 'rgb(207, 175, 207)');
  });

  it('hsla(300, 25%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 25%, 75%, 0)'),
      'rgba(207, 175, 207, 0)'
    );
  });

  it('hsla(300, 25%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 25%, 75%, 0.2)'),
      'rgba(207, 175, 207, 0.2)'
    );
  });

  it('hsla(300, 25%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(300, 25%, 75%, 1)'), 'rgb(207, 175, 207)');
  });

  it('hsl(300, 25%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(300, 25%, 87.5%)'), 'rgb(231, 215, 231)');
  });

  it('hsla(300, 25%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 25%, 87.5%, 0)'),
      'rgba(231, 215, 231, 0)'
    );
  });

  it('hsla(300, 25%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 25%, 87.5%, 0.2)'),
      'rgba(231, 215, 231, 0.2)'
    );
  });

  it('hsla(300, 25%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 25%, 87.5%, 1)'),
      'rgb(231, 215, 231)'
    );
  });

  it('hsl(300, 25%, 100%)', () => {
    assert.strictEqual(resolve('hsl(300, 25%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(300, 25%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 25%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(300, 25%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 25%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(300, 25%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 25%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(300, 37.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(300, 37.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(300, 37.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(300, 37.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(300, 37.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 37.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(300, 37.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(300, 37.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(300, 37.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(300, 37.5%, 12.5%)'), 'rgb(44, 20, 44)');
  });

  it('hsla(300, 37.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 37.5%, 12.5%, 0)'),
      'rgba(44, 20, 44, 0)'
    );
  });

  it('hsla(300, 37.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 37.5%, 12.5%, 0.2)'),
      'rgba(44, 20, 44, 0.2)'
    );
  });

  it('hsla(300, 37.5%, 12.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 37.5%, 12.5%, 1)'),
      'rgb(44, 20, 44)'
    );
  });

  it('hsl(300, 37.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(300, 37.5%, 25%)'), 'rgb(88, 40, 88)');
  });

  it('hsla(300, 37.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 37.5%, 25%, 0)'),
      'rgba(88, 40, 88, 0)'
    );
  });

  it('hsla(300, 37.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 37.5%, 25%, 0.2)'),
      'rgba(88, 40, 88, 0.2)'
    );
  });

  it('hsla(300, 37.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(300, 37.5%, 25%, 1)'), 'rgb(88, 40, 88)');
  });

  it('hsl(300, 37.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(300, 37.5%, 37.5%)'), 'rgb(131, 60, 131)');
  });

  it('hsla(300, 37.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 37.5%, 37.5%, 0)'),
      'rgba(131, 60, 131, 0)'
    );
  });

  it('hsla(300, 37.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 37.5%, 37.5%, 0.2)'),
      'rgba(131, 60, 131, 0.2)'
    );
  });

  it('hsla(300, 37.5%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 37.5%, 37.5%, 1)'),
      'rgb(131, 60, 131)'
    );
  });

  it('hsl(300, 37.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(300, 37.5%, 50%)'), 'rgb(175, 80, 175)');
  });

  it('hsla(300, 37.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 37.5%, 50%, 0)'),
      'rgba(175, 80, 175, 0)'
    );
  });

  it('hsla(300, 37.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 37.5%, 50%, 0.2)'),
      'rgba(175, 80, 175, 0.2)'
    );
  });

  it('hsla(300, 37.5%, 50%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 37.5%, 50%, 1)'),
      'rgb(175, 80, 175)'
    );
  });

  it('hsl(300, 37.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(300, 37.5%, 62.5%)'), 'rgb(195, 124, 195)');
  });

  it('hsla(300, 37.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 37.5%, 62.5%, 0)'),
      'rgba(195, 124, 195, 0)'
    );
  });

  it('hsla(300, 37.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 37.5%, 62.5%, 0.2)'),
      'rgba(195, 124, 195, 0.2)'
    );
  });

  it('hsla(300, 37.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 37.5%, 62.5%, 1)'),
      'rgb(195, 124, 195)'
    );
  });

  it('hsl(300, 37.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(300, 37.5%, 75%)'), 'rgb(215, 167, 215)');
  });

  it('hsla(300, 37.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 37.5%, 75%, 0)'),
      'rgba(215, 167, 215, 0)'
    );
  });

  it('hsla(300, 37.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 37.5%, 75%, 0.2)'),
      'rgba(215, 167, 215, 0.2)'
    );
  });

  it('hsla(300, 37.5%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 37.5%, 75%, 1)'),
      'rgb(215, 167, 215)'
    );
  });

  it('hsl(300, 37.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(300, 37.5%, 87.5%)'), 'rgb(235, 211, 235)');
  });

  it('hsla(300, 37.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 37.5%, 87.5%, 0)'),
      'rgba(235, 211, 235, 0)'
    );
  });

  it('hsla(300, 37.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 37.5%, 87.5%, 0.2)'),
      'rgba(235, 211, 235, 0.2)'
    );
  });

  it('hsla(300, 37.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 37.5%, 87.5%, 1)'),
      'rgb(235, 211, 235)'
    );
  });

  it('hsl(300, 37.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(300, 37.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(300, 37.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 37.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(300, 37.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 37.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(300, 37.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 37.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(300, 50%, 0%)', () => {
    assert.strictEqual(resolve('hsl(300, 50%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(300, 50%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(300, 50%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(300, 50%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 50%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(300, 50%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(300, 50%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(300, 50%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(300, 50%, 12.5%)'), 'rgb(48, 16, 48)');
  });

  it('hsla(300, 50%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 50%, 12.5%, 0)'),
      'rgba(48, 16, 48, 0)'
    );
  });

  it('hsla(300, 50%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 50%, 12.5%, 0.2)'),
      'rgba(48, 16, 48, 0.2)'
    );
  });

  it('hsla(300, 50%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(300, 50%, 12.5%, 1)'), 'rgb(48, 16, 48)');
  });

  it('hsl(300, 50%, 25%)', () => {
    assert.strictEqual(resolve('hsl(300, 50%, 25%)'), 'rgb(96, 32, 96)');
  });

  it('hsla(300, 50%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 50%, 25%, 0)'),
      'rgba(96, 32, 96, 0)'
    );
  });

  it('hsla(300, 50%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 50%, 25%, 0.2)'),
      'rgba(96, 32, 96, 0.2)'
    );
  });

  it('hsla(300, 50%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(300, 50%, 25%, 1)'), 'rgb(96, 32, 96)');
  });

  it('hsl(300, 50%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(300, 50%, 37.5%)'), 'rgb(143, 48, 143)');
  });

  it('hsla(300, 50%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 50%, 37.5%, 0)'),
      'rgba(143, 48, 143, 0)'
    );
  });

  it('hsla(300, 50%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 50%, 37.5%, 0.2)'),
      'rgba(143, 48, 143, 0.2)'
    );
  });

  it('hsla(300, 50%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 50%, 37.5%, 1)'),
      'rgb(143, 48, 143)'
    );
  });

  it('hsl(300, 50%, 50%)', () => {
    assert.strictEqual(resolve('hsl(300, 50%, 50%)'), 'rgb(191, 64, 191)');
  });

  it('hsla(300, 50%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 50%, 50%, 0)'),
      'rgba(191, 64, 191, 0)'
    );
  });

  it('hsla(300, 50%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 50%, 50%, 0.2)'),
      'rgba(191, 64, 191, 0.2)'
    );
  });

  it('hsla(300, 50%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(300, 50%, 50%, 1)'), 'rgb(191, 64, 191)');
  });

  it('hsl(300, 50%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(300, 50%, 62.5%)'), 'rgb(207, 112, 207)');
  });

  it('hsla(300, 50%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 50%, 62.5%, 0)'),
      'rgba(207, 112, 207, 0)'
    );
  });

  it('hsla(300, 50%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 50%, 62.5%, 0.2)'),
      'rgba(207, 112, 207, 0.2)'
    );
  });

  it('hsla(300, 50%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 50%, 62.5%, 1)'),
      'rgb(207, 112, 207)'
    );
  });

  it('hsl(300, 50%, 75%)', () => {
    assert.strictEqual(resolve('hsl(300, 50%, 75%)'), 'rgb(223, 159, 223)');
  });

  it('hsla(300, 50%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 50%, 75%, 0)'),
      'rgba(223, 159, 223, 0)'
    );
  });

  it('hsla(300, 50%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 50%, 75%, 0.2)'),
      'rgba(223, 159, 223, 0.2)'
    );
  });

  it('hsla(300, 50%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(300, 50%, 75%, 1)'), 'rgb(223, 159, 223)');
  });

  it('hsl(300, 50%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(300, 50%, 87.5%)'), 'rgb(239, 207, 239)');
  });

  it('hsla(300, 50%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 50%, 87.5%, 0)'),
      'rgba(239, 207, 239, 0)'
    );
  });

  it('hsla(300, 50%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 50%, 87.5%, 0.2)'),
      'rgba(239, 207, 239, 0.2)'
    );
  });

  it('hsla(300, 50%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 50%, 87.5%, 1)'),
      'rgb(239, 207, 239)'
    );
  });

  it('hsl(300, 50%, 100%)', () => {
    assert.strictEqual(resolve('hsl(300, 50%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(300, 50%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 50%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(300, 50%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 50%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(300, 50%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 50%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(300, 62.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(300, 62.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(300, 62.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(300, 62.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(300, 62.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 62.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(300, 62.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(300, 62.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(300, 62.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(300, 62.5%, 12.5%)'), 'rgb(52, 12, 52)');
  });

  it('hsla(300, 62.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 62.5%, 12.5%, 0)'),
      'rgba(52, 12, 52, 0)'
    );
  });

  it('hsla(300, 62.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 62.5%, 12.5%, 0.2)'),
      'rgba(52, 12, 52, 0.2)'
    );
  });

  it('hsla(300, 62.5%, 12.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 62.5%, 12.5%, 1)'),
      'rgb(52, 12, 52)'
    );
  });

  it('hsl(300, 62.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(300, 62.5%, 25%)'), 'rgb(104, 24, 104)');
  });

  it('hsla(300, 62.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 62.5%, 25%, 0)'),
      'rgba(104, 24, 104, 0)'
    );
  });

  it('hsla(300, 62.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 62.5%, 25%, 0.2)'),
      'rgba(104, 24, 104, 0.2)'
    );
  });

  it('hsla(300, 62.5%, 25%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 62.5%, 25%, 1)'),
      'rgb(104, 24, 104)'
    );
  });

  it('hsl(300, 62.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(300, 62.5%, 37.5%)'), 'rgb(155, 36, 155)');
  });

  it('hsla(300, 62.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 62.5%, 37.5%, 0)'),
      'rgba(155, 36, 155, 0)'
    );
  });

  it('hsla(300, 62.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 62.5%, 37.5%, 0.2)'),
      'rgba(155, 36, 155, 0.2)'
    );
  });

  it('hsla(300, 62.5%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 62.5%, 37.5%, 1)'),
      'rgb(155, 36, 155)'
    );
  });

  it('hsl(300, 62.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(300, 62.5%, 50%)'), 'rgb(207, 48, 207)');
  });

  it('hsla(300, 62.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 62.5%, 50%, 0)'),
      'rgba(207, 48, 207, 0)'
    );
  });

  it('hsla(300, 62.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 62.5%, 50%, 0.2)'),
      'rgba(207, 48, 207, 0.2)'
    );
  });

  it('hsla(300, 62.5%, 50%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 62.5%, 50%, 1)'),
      'rgb(207, 48, 207)'
    );
  });

  it('hsl(300, 62.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(300, 62.5%, 62.5%)'), 'rgb(219, 100, 219)');
  });

  it('hsla(300, 62.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 62.5%, 62.5%, 0)'),
      'rgba(219, 100, 219, 0)'
    );
  });

  it('hsla(300, 62.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 62.5%, 62.5%, 0.2)'),
      'rgba(219, 100, 219, 0.2)'
    );
  });

  it('hsla(300, 62.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 62.5%, 62.5%, 1)'),
      'rgb(219, 100, 219)'
    );
  });

  it('hsl(300, 62.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(300, 62.5%, 75%)'), 'rgb(231, 151, 231)');
  });

  it('hsla(300, 62.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 62.5%, 75%, 0)'),
      'rgba(231, 151, 231, 0)'
    );
  });

  it('hsla(300, 62.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 62.5%, 75%, 0.2)'),
      'rgba(231, 151, 231, 0.2)'
    );
  });

  it('hsla(300, 62.5%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 62.5%, 75%, 1)'),
      'rgb(231, 151, 231)'
    );
  });

  it('hsl(300, 62.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(300, 62.5%, 87.5%)'), 'rgb(243, 203, 243)');
  });

  it('hsla(300, 62.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 62.5%, 87.5%, 0)'),
      'rgba(243, 203, 243, 0)'
    );
  });

  it('hsla(300, 62.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 62.5%, 87.5%, 0.2)'),
      'rgba(243, 203, 243, 0.2)'
    );
  });

  it('hsla(300, 62.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 62.5%, 87.5%, 1)'),
      'rgb(243, 203, 243)'
    );
  });

  it('hsl(300, 62.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(300, 62.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(300, 62.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 62.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(300, 62.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 62.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(300, 62.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 62.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(300, 75%, 0%)', () => {
    assert.strictEqual(resolve('hsl(300, 75%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(300, 75%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(300, 75%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(300, 75%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 75%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(300, 75%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(300, 75%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(300, 75%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(300, 75%, 12.5%)'), 'rgb(56, 8, 56)');
  });

  it('hsla(300, 75%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 75%, 12.5%, 0)'),
      'rgba(56, 8, 56, 0)'
    );
  });

  it('hsla(300, 75%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 75%, 12.5%, 0.2)'),
      'rgba(56, 8, 56, 0.2)'
    );
  });

  it('hsla(300, 75%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(300, 75%, 12.5%, 1)'), 'rgb(56, 8, 56)');
  });

  it('hsl(300, 75%, 25%)', () => {
    assert.strictEqual(resolve('hsl(300, 75%, 25%)'), 'rgb(112, 16, 112)');
  });

  it('hsla(300, 75%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 75%, 25%, 0)'),
      'rgba(112, 16, 112, 0)'
    );
  });

  it('hsla(300, 75%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 75%, 25%, 0.2)'),
      'rgba(112, 16, 112, 0.2)'
    );
  });

  it('hsla(300, 75%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(300, 75%, 25%, 1)'), 'rgb(112, 16, 112)');
  });

  it('hsl(300, 75%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(300, 75%, 37.5%)'), 'rgb(167, 24, 167)');
  });

  it('hsla(300, 75%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 75%, 37.5%, 0)'),
      'rgba(167, 24, 167, 0)'
    );
  });

  it('hsla(300, 75%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 75%, 37.5%, 0.2)'),
      'rgba(167, 24, 167, 0.2)'
    );
  });

  it('hsla(300, 75%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 75%, 37.5%, 1)'),
      'rgb(167, 24, 167)'
    );
  });

  it('hsl(300, 75%, 50%)', () => {
    assert.strictEqual(resolve('hsl(300, 75%, 50%)'), 'rgb(223, 32, 223)');
  });

  it('hsla(300, 75%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 75%, 50%, 0)'),
      'rgba(223, 32, 223, 0)'
    );
  });

  it('hsla(300, 75%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 75%, 50%, 0.2)'),
      'rgba(223, 32, 223, 0.2)'
    );
  });

  it('hsla(300, 75%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(300, 75%, 50%, 1)'), 'rgb(223, 32, 223)');
  });

  it('hsl(300, 75%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(300, 75%, 62.5%)'), 'rgb(231, 88, 231)');
  });

  it('hsla(300, 75%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 75%, 62.5%, 0)'),
      'rgba(231, 88, 231, 0)'
    );
  });

  it('hsla(300, 75%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 75%, 62.5%, 0.2)'),
      'rgba(231, 88, 231, 0.2)'
    );
  });

  it('hsla(300, 75%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 75%, 62.5%, 1)'),
      'rgb(231, 88, 231)'
    );
  });

  it('hsl(300, 75%, 75%)', () => {
    assert.strictEqual(resolve('hsl(300, 75%, 75%)'), 'rgb(239, 143, 239)');
  });

  it('hsla(300, 75%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 75%, 75%, 0)'),
      'rgba(239, 143, 239, 0)'
    );
  });

  it('hsla(300, 75%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 75%, 75%, 0.2)'),
      'rgba(239, 143, 239, 0.2)'
    );
  });

  it('hsla(300, 75%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(300, 75%, 75%, 1)'), 'rgb(239, 143, 239)');
  });

  it('hsl(300, 75%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(300, 75%, 87.5%)'), 'rgb(247, 199, 247)');
  });

  it('hsla(300, 75%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 75%, 87.5%, 0)'),
      'rgba(247, 199, 247, 0)'
    );
  });

  it('hsla(300, 75%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 75%, 87.5%, 0.2)'),
      'rgba(247, 199, 247, 0.2)'
    );
  });

  it('hsla(300, 75%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 75%, 87.5%, 1)'),
      'rgb(247, 199, 247)'
    );
  });

  it('hsl(300, 75%, 100%)', () => {
    assert.strictEqual(resolve('hsl(300, 75%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(300, 75%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 75%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(300, 75%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 75%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(300, 75%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 75%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(300, 87.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(300, 87.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(300, 87.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(300, 87.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(300, 87.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 87.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(300, 87.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(300, 87.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(300, 87.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(300, 87.5%, 12.5%)'), 'rgb(60, 4, 60)');
  });

  it('hsla(300, 87.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 87.5%, 12.5%, 0)'),
      'rgba(60, 4, 60, 0)'
    );
  });

  it('hsla(300, 87.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 87.5%, 12.5%, 0.2)'),
      'rgba(60, 4, 60, 0.2)'
    );
  });

  it('hsla(300, 87.5%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(300, 87.5%, 12.5%, 1)'), 'rgb(60, 4, 60)');
  });

  it('hsl(300, 87.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(300, 87.5%, 25%)'), 'rgb(120, 8, 120)');
  });

  it('hsla(300, 87.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 87.5%, 25%, 0)'),
      'rgba(120, 8, 120, 0)'
    );
  });

  it('hsla(300, 87.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 87.5%, 25%, 0.2)'),
      'rgba(120, 8, 120, 0.2)'
    );
  });

  it('hsla(300, 87.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(300, 87.5%, 25%, 1)'), 'rgb(120, 8, 120)');
  });

  it('hsl(300, 87.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(300, 87.5%, 37.5%)'), 'rgb(179, 12, 179)');
  });

  it('hsla(300, 87.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 87.5%, 37.5%, 0)'),
      'rgba(179, 12, 179, 0)'
    );
  });

  it('hsla(300, 87.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 87.5%, 37.5%, 0.2)'),
      'rgba(179, 12, 179, 0.2)'
    );
  });

  it('hsla(300, 87.5%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 87.5%, 37.5%, 1)'),
      'rgb(179, 12, 179)'
    );
  });

  it('hsl(300, 87.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(300, 87.5%, 50%)'), 'rgb(239, 16, 239)');
  });

  it('hsla(300, 87.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 87.5%, 50%, 0)'),
      'rgba(239, 16, 239, 0)'
    );
  });

  it('hsla(300, 87.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 87.5%, 50%, 0.2)'),
      'rgba(239, 16, 239, 0.2)'
    );
  });

  it('hsla(300, 87.5%, 50%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 87.5%, 50%, 1)'),
      'rgb(239, 16, 239)'
    );
  });

  it('hsl(300, 87.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(300, 87.5%, 62.5%)'), 'rgb(243, 76, 243)');
  });

  it('hsla(300, 87.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 87.5%, 62.5%, 0)'),
      'rgba(243, 76, 243, 0)'
    );
  });

  it('hsla(300, 87.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 87.5%, 62.5%, 0.2)'),
      'rgba(243, 76, 243, 0.2)'
    );
  });

  it('hsla(300, 87.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 87.5%, 62.5%, 1)'),
      'rgb(243, 76, 243)'
    );
  });

  it('hsl(300, 87.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(300, 87.5%, 75%)'), 'rgb(247, 135, 247)');
  });

  it('hsla(300, 87.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 87.5%, 75%, 0)'),
      'rgba(247, 135, 247, 0)'
    );
  });

  it('hsla(300, 87.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 87.5%, 75%, 0.2)'),
      'rgba(247, 135, 247, 0.2)'
    );
  });

  it('hsla(300, 87.5%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 87.5%, 75%, 1)'),
      'rgb(247, 135, 247)'
    );
  });

  it('hsl(300, 87.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(300, 87.5%, 87.5%)'), 'rgb(251, 195, 251)');
  });

  it('hsla(300, 87.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 87.5%, 87.5%, 0)'),
      'rgba(251, 195, 251, 0)'
    );
  });

  it('hsla(300, 87.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 87.5%, 87.5%, 0.2)'),
      'rgba(251, 195, 251, 0.2)'
    );
  });

  it('hsla(300, 87.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 87.5%, 87.5%, 1)'),
      'rgb(251, 195, 251)'
    );
  });

  it('hsl(300, 87.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(300, 87.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(300, 87.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 87.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(300, 87.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 87.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(300, 87.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 87.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(300, 100%, 0%)', () => {
    assert.strictEqual(resolve('hsl(300, 100%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(300, 100%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(300, 100%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(300, 100%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 100%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(300, 100%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(300, 100%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(300, 100%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(300, 100%, 12.5%)'), 'rgb(64, 0, 64)');
  });

  it('hsla(300, 100%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 100%, 12.5%, 0)'),
      'rgba(64, 0, 64, 0)'
    );
  });

  it('hsla(300, 100%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 100%, 12.5%, 0.2)'),
      'rgba(64, 0, 64, 0.2)'
    );
  });

  it('hsla(300, 100%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(300, 100%, 12.5%, 1)'), 'rgb(64, 0, 64)');
  });

  it('hsl(300, 100%, 25%)', () => {
    assert.strictEqual(resolve('hsl(300, 100%, 25%)'), 'rgb(128, 0, 128)');
  });

  it('hsla(300, 100%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 100%, 25%, 0)'),
      'rgba(128, 0, 128, 0)'
    );
  });

  it('hsla(300, 100%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 100%, 25%, 0.2)'),
      'rgba(128, 0, 128, 0.2)'
    );
  });

  it('hsla(300, 100%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(300, 100%, 25%, 1)'), 'rgb(128, 0, 128)');
  });

  it('hsl(300, 100%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(300, 100%, 37.5%)'), 'rgb(191, 0, 191)');
  });

  it('hsla(300, 100%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 100%, 37.5%, 0)'),
      'rgba(191, 0, 191, 0)'
    );
  });

  it('hsla(300, 100%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 100%, 37.5%, 0.2)'),
      'rgba(191, 0, 191, 0.2)'
    );
  });

  it('hsla(300, 100%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 100%, 37.5%, 1)'),
      'rgb(191, 0, 191)'
    );
  });

  it('hsl(300, 100%, 50%)', () => {
    assert.strictEqual(resolve('hsl(300, 100%, 50%)'), 'rgb(255, 0, 255)');
  });

  it('hsla(300, 100%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 100%, 50%, 0)'),
      'rgba(255, 0, 255, 0)'
    );
  });

  it('hsla(300, 100%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 100%, 50%, 0.2)'),
      'rgba(255, 0, 255, 0.2)'
    );
  });

  it('hsla(300, 100%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(300, 100%, 50%, 1)'), 'rgb(255, 0, 255)');
  });

  it('hsl(300, 100%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(300, 100%, 62.5%)'), 'rgb(255, 64, 255)');
  });

  it('hsla(300, 100%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 100%, 62.5%, 0)'),
      'rgba(255, 64, 255, 0)'
    );
  });

  it('hsla(300, 100%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 100%, 62.5%, 0.2)'),
      'rgba(255, 64, 255, 0.2)'
    );
  });

  it('hsla(300, 100%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 100%, 62.5%, 1)'),
      'rgb(255, 64, 255)'
    );
  });

  it('hsl(300, 100%, 75%)', () => {
    assert.strictEqual(resolve('hsl(300, 100%, 75%)'), 'rgb(255, 128, 255)');
  });

  it('hsla(300, 100%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 100%, 75%, 0)'),
      'rgba(255, 128, 255, 0)'
    );
  });

  it('hsla(300, 100%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 100%, 75%, 0.2)'),
      'rgba(255, 128, 255, 0.2)'
    );
  });

  it('hsla(300, 100%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 100%, 75%, 1)'),
      'rgb(255, 128, 255)'
    );
  });

  it('hsl(300, 100%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(300, 100%, 87.5%)'), 'rgb(255, 191, 255)');
  });

  it('hsla(300, 100%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 100%, 87.5%, 0)'),
      'rgba(255, 191, 255, 0)'
    );
  });

  it('hsla(300, 100%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 100%, 87.5%, 0.2)'),
      'rgba(255, 191, 255, 0.2)'
    );
  });

  it('hsla(300, 100%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 100%, 87.5%, 1)'),
      'rgb(255, 191, 255)'
    );
  });

  it('hsl(300, 100%, 100%)', () => {
    assert.strictEqual(resolve('hsl(300, 100%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(300, 100%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(300, 100%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(300, 100%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(300, 100%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(300, 100%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(300, 100%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(330, 0%, 0%)', () => {
    assert.strictEqual(resolve('hsl(330, 0%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(330, 0%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(330, 0%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(330, 0%, 0%, 0.2)', () => {
    assert.strictEqual(resolve('hsla(330, 0%, 0%, 0.2)'), 'rgba(0, 0, 0, 0.2)');
  });

  it('hsla(330, 0%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(330, 0%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(330, 0%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(330, 0%, 12.5%)'), 'rgb(32, 32, 32)');
  });

  it('hsla(330, 0%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 0%, 12.5%, 0)'),
      'rgba(32, 32, 32, 0)'
    );
  });

  it('hsla(330, 0%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 0%, 12.5%, 0.2)'),
      'rgba(32, 32, 32, 0.2)'
    );
  });

  it('hsla(330, 0%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(330, 0%, 12.5%, 1)'), 'rgb(32, 32, 32)');
  });

  it('hsl(330, 0%, 25%)', () => {
    assert.strictEqual(resolve('hsl(330, 0%, 25%)'), 'rgb(64, 64, 64)');
  });

  it('hsla(330, 0%, 25%, 0)', () => {
    assert.strictEqual(resolve('hsla(330, 0%, 25%, 0)'), 'rgba(64, 64, 64, 0)');
  });

  it('hsla(330, 0%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 0%, 25%, 0.2)'),
      'rgba(64, 64, 64, 0.2)'
    );
  });

  it('hsla(330, 0%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(330, 0%, 25%, 1)'), 'rgb(64, 64, 64)');
  });

  it('hsl(330, 0%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(330, 0%, 37.5%)'), 'rgb(96, 96, 96)');
  });

  it('hsla(330, 0%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 0%, 37.5%, 0)'),
      'rgba(96, 96, 96, 0)'
    );
  });

  it('hsla(330, 0%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 0%, 37.5%, 0.2)'),
      'rgba(96, 96, 96, 0.2)'
    );
  });

  it('hsla(330, 0%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(330, 0%, 37.5%, 1)'), 'rgb(96, 96, 96)');
  });

  it('hsl(330, 0%, 50%)', () => {
    assert.strictEqual(resolve('hsl(330, 0%, 50%)'), 'rgb(128, 128, 128)');
  });

  it('hsla(330, 0%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 0%, 50%, 0)'),
      'rgba(128, 128, 128, 0)'
    );
  });

  it('hsla(330, 0%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 0%, 50%, 0.2)'),
      'rgba(128, 128, 128, 0.2)'
    );
  });

  it('hsla(330, 0%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(330, 0%, 50%, 1)'), 'rgb(128, 128, 128)');
  });

  it('hsl(330, 0%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(330, 0%, 62.5%)'), 'rgb(159, 159, 159)');
  });

  it('hsla(330, 0%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 0%, 62.5%, 0)'),
      'rgba(159, 159, 159, 0)'
    );
  });

  it('hsla(330, 0%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 0%, 62.5%, 0.2)'),
      'rgba(159, 159, 159, 0.2)'
    );
  });

  it('hsla(330, 0%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(330, 0%, 62.5%, 1)'),
      'rgb(159, 159, 159)'
    );
  });

  it('hsl(330, 0%, 75%)', () => {
    assert.strictEqual(resolve('hsl(330, 0%, 75%)'), 'rgb(191, 191, 191)');
  });

  it('hsla(330, 0%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 0%, 75%, 0)'),
      'rgba(191, 191, 191, 0)'
    );
  });

  it('hsla(330, 0%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 0%, 75%, 0.2)'),
      'rgba(191, 191, 191, 0.2)'
    );
  });

  it('hsla(330, 0%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(330, 0%, 75%, 1)'), 'rgb(191, 191, 191)');
  });

  it('hsl(330, 0%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(330, 0%, 87.5%)'), 'rgb(223, 223, 223)');
  });

  it('hsla(330, 0%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 0%, 87.5%, 0)'),
      'rgba(223, 223, 223, 0)'
    );
  });

  it('hsla(330, 0%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 0%, 87.5%, 0.2)'),
      'rgba(223, 223, 223, 0.2)'
    );
  });

  it('hsla(330, 0%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(330, 0%, 87.5%, 1)'),
      'rgb(223, 223, 223)'
    );
  });

  it('hsl(330, 0%, 100%)', () => {
    assert.strictEqual(resolve('hsl(330, 0%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(330, 0%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 0%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(330, 0%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 0%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(330, 0%, 100%, 1)', () => {
    assert.strictEqual(resolve('hsla(330, 0%, 100%, 1)'), 'rgb(255, 255, 255)');
  });

  it('hsl(330, 12.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(330, 12.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(330, 12.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(330, 12.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(330, 12.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 12.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(330, 12.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(330, 12.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(330, 12.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(330, 12.5%, 12.5%)'), 'rgb(36, 28, 32)');
  });

  it('hsla(330, 12.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 12.5%, 12.5%, 0)'),
      'rgba(36, 28, 32, 0)'
    );
  });

  it('hsla(330, 12.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 12.5%, 12.5%, 0.2)'),
      'rgba(36, 28, 32, 0.2)'
    );
  });

  it('hsla(330, 12.5%, 12.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(330, 12.5%, 12.5%, 1)'),
      'rgb(36, 28, 32)'
    );
  });

  it('hsl(330, 12.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(330, 12.5%, 25%)'), 'rgb(72, 56, 64)');
  });

  it('hsla(330, 12.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 12.5%, 25%, 0)'),
      'rgba(72, 56, 64, 0)'
    );
  });

  it('hsla(330, 12.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 12.5%, 25%, 0.2)'),
      'rgba(72, 56, 64, 0.2)'
    );
  });

  it('hsla(330, 12.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(330, 12.5%, 25%, 1)'), 'rgb(72, 56, 64)');
  });

  it('hsl(330, 12.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(330, 12.5%, 37.5%)'), 'rgb(108, 84, 96)');
  });

  it('hsla(330, 12.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 12.5%, 37.5%, 0)'),
      'rgba(108, 84, 96, 0)'
    );
  });

  it('hsla(330, 12.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 12.5%, 37.5%, 0.2)'),
      'rgba(108, 84, 96, 0.2)'
    );
  });

  it('hsla(330, 12.5%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(330, 12.5%, 37.5%, 1)'),
      'rgb(108, 84, 96)'
    );
  });

  it('hsl(330, 12.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(330, 12.5%, 50%)'), 'rgb(143, 112, 128)');
  });

  it('hsla(330, 12.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 12.5%, 50%, 0)'),
      'rgba(143, 112, 128, 0)'
    );
  });

  it('hsla(330, 12.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 12.5%, 50%, 0.2)'),
      'rgba(143, 112, 128, 0.2)'
    );
  });

  it('hsla(330, 12.5%, 50%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(330, 12.5%, 50%, 1)'),
      'rgb(143, 112, 128)'
    );
  });

  it('hsl(330, 12.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(330, 12.5%, 62.5%)'), 'rgb(171, 147, 159)');
  });

  it('hsla(330, 12.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 12.5%, 62.5%, 0)'),
      'rgba(171, 147, 159, 0)'
    );
  });

  it('hsla(330, 12.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 12.5%, 62.5%, 0.2)'),
      'rgba(171, 147, 159, 0.2)'
    );
  });

  it('hsla(330, 12.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(330, 12.5%, 62.5%, 1)'),
      'rgb(171, 147, 159)'
    );
  });

  it('hsl(330, 12.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(330, 12.5%, 75%)'), 'rgb(199, 183, 191)');
  });

  it('hsla(330, 12.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 12.5%, 75%, 0)'),
      'rgba(199, 183, 191, 0)'
    );
  });

  it('hsla(330, 12.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 12.5%, 75%, 0.2)'),
      'rgba(199, 183, 191, 0.2)'
    );
  });

  it('hsla(330, 12.5%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(330, 12.5%, 75%, 1)'),
      'rgb(199, 183, 191)'
    );
  });

  it('hsl(330, 12.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(330, 12.5%, 87.5%)'), 'rgb(227, 219, 223)');
  });

  it('hsla(330, 12.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 12.5%, 87.5%, 0)'),
      'rgba(227, 219, 223, 0)'
    );
  });

  it('hsla(330, 12.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 12.5%, 87.5%, 0.2)'),
      'rgba(227, 219, 223, 0.2)'
    );
  });

  it('hsla(330, 12.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(330, 12.5%, 87.5%, 1)'),
      'rgb(227, 219, 223)'
    );
  });

  it('hsl(330, 12.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(330, 12.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(330, 12.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 12.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(330, 12.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 12.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(330, 12.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(330, 12.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(330, 25%, 0%)', () => {
    assert.strictEqual(resolve('hsl(330, 25%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(330, 25%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(330, 25%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(330, 25%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 25%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(330, 25%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(330, 25%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(330, 25%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(330, 25%, 12.5%)'), 'rgb(40, 24, 32)');
  });

  it('hsla(330, 25%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 25%, 12.5%, 0)'),
      'rgba(40, 24, 32, 0)'
    );
  });

  it('hsla(330, 25%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 25%, 12.5%, 0.2)'),
      'rgba(40, 24, 32, 0.2)'
    );
  });

  it('hsla(330, 25%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(330, 25%, 12.5%, 1)'), 'rgb(40, 24, 32)');
  });

  it('hsl(330, 25%, 25%)', () => {
    assert.strictEqual(resolve('hsl(330, 25%, 25%)'), 'rgb(80, 48, 64)');
  });

  it('hsla(330, 25%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 25%, 25%, 0)'),
      'rgba(80, 48, 64, 0)'
    );
  });

  it('hsla(330, 25%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 25%, 25%, 0.2)'),
      'rgba(80, 48, 64, 0.2)'
    );
  });

  it('hsla(330, 25%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(330, 25%, 25%, 1)'), 'rgb(80, 48, 64)');
  });

  it('hsl(330, 25%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(330, 25%, 37.5%)'), 'rgb(120, 72, 96)');
  });

  it('hsla(330, 25%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 25%, 37.5%, 0)'),
      'rgba(120, 72, 96, 0)'
    );
  });

  it('hsla(330, 25%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 25%, 37.5%, 0.2)'),
      'rgba(120, 72, 96, 0.2)'
    );
  });

  it('hsla(330, 25%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(330, 25%, 37.5%, 1)'), 'rgb(120, 72, 96)');
  });

  it('hsl(330, 25%, 50%)', () => {
    assert.strictEqual(resolve('hsl(330, 25%, 50%)'), 'rgb(159, 96, 128)');
  });

  it('hsla(330, 25%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 25%, 50%, 0)'),
      'rgba(159, 96, 128, 0)'
    );
  });

  it('hsla(330, 25%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 25%, 50%, 0.2)'),
      'rgba(159, 96, 128, 0.2)'
    );
  });

  it('hsla(330, 25%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(330, 25%, 50%, 1)'), 'rgb(159, 96, 128)');
  });

  it('hsl(330, 25%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(330, 25%, 62.5%)'), 'rgb(183, 135, 159)');
  });

  it('hsla(330, 25%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 25%, 62.5%, 0)'),
      'rgba(183, 135, 159, 0)'
    );
  });

  it('hsla(330, 25%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 25%, 62.5%, 0.2)'),
      'rgba(183, 135, 159, 0.2)'
    );
  });

  it('hsla(330, 25%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(330, 25%, 62.5%, 1)'),
      'rgb(183, 135, 159)'
    );
  });

  it('hsl(330, 25%, 75%)', () => {
    assert.strictEqual(resolve('hsl(330, 25%, 75%)'), 'rgb(207, 175, 191)');
  });

  it('hsla(330, 25%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 25%, 75%, 0)'),
      'rgba(207, 175, 191, 0)'
    );
  });

  it('hsla(330, 25%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 25%, 75%, 0.2)'),
      'rgba(207, 175, 191, 0.2)'
    );
  });

  it('hsla(330, 25%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(330, 25%, 75%, 1)'), 'rgb(207, 175, 191)');
  });

  it('hsl(330, 25%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(330, 25%, 87.5%)'), 'rgb(231, 215, 223)');
  });

  it('hsla(330, 25%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 25%, 87.5%, 0)'),
      'rgba(231, 215, 223, 0)'
    );
  });

  it('hsla(330, 25%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 25%, 87.5%, 0.2)'),
      'rgba(231, 215, 223, 0.2)'
    );
  });

  it('hsla(330, 25%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(330, 25%, 87.5%, 1)'),
      'rgb(231, 215, 223)'
    );
  });

  it('hsl(330, 25%, 100%)', () => {
    assert.strictEqual(resolve('hsl(330, 25%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(330, 25%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 25%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(330, 25%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 25%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(330, 25%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(330, 25%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(330, 37.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(330, 37.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(330, 37.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(330, 37.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(330, 37.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 37.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(330, 37.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(330, 37.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(330, 37.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(330, 37.5%, 12.5%)'), 'rgb(44, 20, 32)');
  });

  it('hsla(330, 37.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 37.5%, 12.5%, 0)'),
      'rgba(44, 20, 32, 0)'
    );
  });

  it('hsla(330, 37.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 37.5%, 12.5%, 0.2)'),
      'rgba(44, 20, 32, 0.2)'
    );
  });

  it('hsla(330, 37.5%, 12.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(330, 37.5%, 12.5%, 1)'),
      'rgb(44, 20, 32)'
    );
  });

  it('hsl(330, 37.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(330, 37.5%, 25%)'), 'rgb(88, 40, 64)');
  });

  it('hsla(330, 37.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 37.5%, 25%, 0)'),
      'rgba(88, 40, 64, 0)'
    );
  });

  it('hsla(330, 37.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 37.5%, 25%, 0.2)'),
      'rgba(88, 40, 64, 0.2)'
    );
  });

  it('hsla(330, 37.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(330, 37.5%, 25%, 1)'), 'rgb(88, 40, 64)');
  });

  it('hsl(330, 37.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(330, 37.5%, 37.5%)'), 'rgb(131, 60, 96)');
  });

  it('hsla(330, 37.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 37.5%, 37.5%, 0)'),
      'rgba(131, 60, 96, 0)'
    );
  });

  it('hsla(330, 37.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 37.5%, 37.5%, 0.2)'),
      'rgba(131, 60, 96, 0.2)'
    );
  });

  it('hsla(330, 37.5%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(330, 37.5%, 37.5%, 1)'),
      'rgb(131, 60, 96)'
    );
  });

  it('hsl(330, 37.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(330, 37.5%, 50%)'), 'rgb(175, 80, 128)');
  });

  it('hsla(330, 37.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 37.5%, 50%, 0)'),
      'rgba(175, 80, 128, 0)'
    );
  });

  it('hsla(330, 37.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 37.5%, 50%, 0.2)'),
      'rgba(175, 80, 128, 0.2)'
    );
  });

  it('hsla(330, 37.5%, 50%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(330, 37.5%, 50%, 1)'),
      'rgb(175, 80, 128)'
    );
  });

  it('hsl(330, 37.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(330, 37.5%, 62.5%)'), 'rgb(195, 124, 159)');
  });

  it('hsla(330, 37.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 37.5%, 62.5%, 0)'),
      'rgba(195, 124, 159, 0)'
    );
  });

  it('hsla(330, 37.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 37.5%, 62.5%, 0.2)'),
      'rgba(195, 124, 159, 0.2)'
    );
  });

  it('hsla(330, 37.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(330, 37.5%, 62.5%, 1)'),
      'rgb(195, 124, 159)'
    );
  });

  it('hsl(330, 37.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(330, 37.5%, 75%)'), 'rgb(215, 167, 191)');
  });

  it('hsla(330, 37.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 37.5%, 75%, 0)'),
      'rgba(215, 167, 191, 0)'
    );
  });

  it('hsla(330, 37.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 37.5%, 75%, 0.2)'),
      'rgba(215, 167, 191, 0.2)'
    );
  });

  it('hsla(330, 37.5%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(330, 37.5%, 75%, 1)'),
      'rgb(215, 167, 191)'
    );
  });

  it('hsl(330, 37.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(330, 37.5%, 87.5%)'), 'rgb(235, 211, 223)');
  });

  it('hsla(330, 37.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 37.5%, 87.5%, 0)'),
      'rgba(235, 211, 223, 0)'
    );
  });

  it('hsla(330, 37.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 37.5%, 87.5%, 0.2)'),
      'rgba(235, 211, 223, 0.2)'
    );
  });

  it('hsla(330, 37.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(330, 37.5%, 87.5%, 1)'),
      'rgb(235, 211, 223)'
    );
  });

  it('hsl(330, 37.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(330, 37.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(330, 37.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 37.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(330, 37.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 37.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(330, 37.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(330, 37.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(330, 50%, 0%)', () => {
    assert.strictEqual(resolve('hsl(330, 50%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(330, 50%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(330, 50%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(330, 50%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 50%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(330, 50%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(330, 50%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(330, 50%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(330, 50%, 12.5%)'), 'rgb(48, 16, 32)');
  });

  it('hsla(330, 50%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 50%, 12.5%, 0)'),
      'rgba(48, 16, 32, 0)'
    );
  });

  it('hsla(330, 50%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 50%, 12.5%, 0.2)'),
      'rgba(48, 16, 32, 0.2)'
    );
  });

  it('hsla(330, 50%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(330, 50%, 12.5%, 1)'), 'rgb(48, 16, 32)');
  });

  it('hsl(330, 50%, 25%)', () => {
    assert.strictEqual(resolve('hsl(330, 50%, 25%)'), 'rgb(96, 32, 64)');
  });

  it('hsla(330, 50%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 50%, 25%, 0)'),
      'rgba(96, 32, 64, 0)'
    );
  });

  it('hsla(330, 50%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 50%, 25%, 0.2)'),
      'rgba(96, 32, 64, 0.2)'
    );
  });

  it('hsla(330, 50%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(330, 50%, 25%, 1)'), 'rgb(96, 32, 64)');
  });

  it('hsl(330, 50%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(330, 50%, 37.5%)'), 'rgb(143, 48, 96)');
  });

  it('hsla(330, 50%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 50%, 37.5%, 0)'),
      'rgba(143, 48, 96, 0)'
    );
  });

  it('hsla(330, 50%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 50%, 37.5%, 0.2)'),
      'rgba(143, 48, 96, 0.2)'
    );
  });

  it('hsla(330, 50%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(330, 50%, 37.5%, 1)'), 'rgb(143, 48, 96)');
  });

  it('hsl(330, 50%, 50%)', () => {
    assert.strictEqual(resolve('hsl(330, 50%, 50%)'), 'rgb(191, 64, 128)');
  });

  it('hsla(330, 50%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 50%, 50%, 0)'),
      'rgba(191, 64, 128, 0)'
    );
  });

  it('hsla(330, 50%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 50%, 50%, 0.2)'),
      'rgba(191, 64, 128, 0.2)'
    );
  });

  it('hsla(330, 50%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(330, 50%, 50%, 1)'), 'rgb(191, 64, 128)');
  });

  it('hsl(330, 50%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(330, 50%, 62.5%)'), 'rgb(207, 112, 159)');
  });

  it('hsla(330, 50%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 50%, 62.5%, 0)'),
      'rgba(207, 112, 159, 0)'
    );
  });

  it('hsla(330, 50%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 50%, 62.5%, 0.2)'),
      'rgba(207, 112, 159, 0.2)'
    );
  });

  it('hsla(330, 50%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(330, 50%, 62.5%, 1)'),
      'rgb(207, 112, 159)'
    );
  });

  it('hsl(330, 50%, 75%)', () => {
    assert.strictEqual(resolve('hsl(330, 50%, 75%)'), 'rgb(223, 159, 191)');
  });

  it('hsla(330, 50%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 50%, 75%, 0)'),
      'rgba(223, 159, 191, 0)'
    );
  });

  it('hsla(330, 50%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 50%, 75%, 0.2)'),
      'rgba(223, 159, 191, 0.2)'
    );
  });

  it('hsla(330, 50%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(330, 50%, 75%, 1)'), 'rgb(223, 159, 191)');
  });

  it('hsl(330, 50%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(330, 50%, 87.5%)'), 'rgb(239, 207, 223)');
  });

  it('hsla(330, 50%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 50%, 87.5%, 0)'),
      'rgba(239, 207, 223, 0)'
    );
  });

  it('hsla(330, 50%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 50%, 87.5%, 0.2)'),
      'rgba(239, 207, 223, 0.2)'
    );
  });

  it('hsla(330, 50%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(330, 50%, 87.5%, 1)'),
      'rgb(239, 207, 223)'
    );
  });

  it('hsl(330, 50%, 100%)', () => {
    assert.strictEqual(resolve('hsl(330, 50%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(330, 50%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 50%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(330, 50%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 50%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(330, 50%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(330, 50%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(330, 62.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(330, 62.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(330, 62.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(330, 62.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(330, 62.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 62.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(330, 62.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(330, 62.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(330, 62.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(330, 62.5%, 12.5%)'), 'rgb(52, 12, 32)');
  });

  it('hsla(330, 62.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 62.5%, 12.5%, 0)'),
      'rgba(52, 12, 32, 0)'
    );
  });

  it('hsla(330, 62.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 62.5%, 12.5%, 0.2)'),
      'rgba(52, 12, 32, 0.2)'
    );
  });

  it('hsla(330, 62.5%, 12.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(330, 62.5%, 12.5%, 1)'),
      'rgb(52, 12, 32)'
    );
  });

  it('hsl(330, 62.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(330, 62.5%, 25%)'), 'rgb(104, 24, 64)');
  });

  it('hsla(330, 62.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 62.5%, 25%, 0)'),
      'rgba(104, 24, 64, 0)'
    );
  });

  it('hsla(330, 62.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 62.5%, 25%, 0.2)'),
      'rgba(104, 24, 64, 0.2)'
    );
  });

  it('hsla(330, 62.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(330, 62.5%, 25%, 1)'), 'rgb(104, 24, 64)');
  });

  it('hsl(330, 62.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(330, 62.5%, 37.5%)'), 'rgb(155, 36, 96)');
  });

  it('hsla(330, 62.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 62.5%, 37.5%, 0)'),
      'rgba(155, 36, 96, 0)'
    );
  });

  it('hsla(330, 62.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 62.5%, 37.5%, 0.2)'),
      'rgba(155, 36, 96, 0.2)'
    );
  });

  it('hsla(330, 62.5%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(330, 62.5%, 37.5%, 1)'),
      'rgb(155, 36, 96)'
    );
  });

  it('hsl(330, 62.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(330, 62.5%, 50%)'), 'rgb(207, 48, 128)');
  });

  it('hsla(330, 62.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 62.5%, 50%, 0)'),
      'rgba(207, 48, 128, 0)'
    );
  });

  it('hsla(330, 62.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 62.5%, 50%, 0.2)'),
      'rgba(207, 48, 128, 0.2)'
    );
  });

  it('hsla(330, 62.5%, 50%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(330, 62.5%, 50%, 1)'),
      'rgb(207, 48, 128)'
    );
  });

  it('hsl(330, 62.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(330, 62.5%, 62.5%)'), 'rgb(219, 100, 159)');
  });

  it('hsla(330, 62.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 62.5%, 62.5%, 0)'),
      'rgba(219, 100, 159, 0)'
    );
  });

  it('hsla(330, 62.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 62.5%, 62.5%, 0.2)'),
      'rgba(219, 100, 159, 0.2)'
    );
  });

  it('hsla(330, 62.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(330, 62.5%, 62.5%, 1)'),
      'rgb(219, 100, 159)'
    );
  });

  it('hsl(330, 62.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(330, 62.5%, 75%)'), 'rgb(231, 151, 191)');
  });

  it('hsla(330, 62.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 62.5%, 75%, 0)'),
      'rgba(231, 151, 191, 0)'
    );
  });

  it('hsla(330, 62.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 62.5%, 75%, 0.2)'),
      'rgba(231, 151, 191, 0.2)'
    );
  });

  it('hsla(330, 62.5%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(330, 62.5%, 75%, 1)'),
      'rgb(231, 151, 191)'
    );
  });

  it('hsl(330, 62.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(330, 62.5%, 87.5%)'), 'rgb(243, 203, 223)');
  });

  it('hsla(330, 62.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 62.5%, 87.5%, 0)'),
      'rgba(243, 203, 223, 0)'
    );
  });

  it('hsla(330, 62.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 62.5%, 87.5%, 0.2)'),
      'rgba(243, 203, 223, 0.2)'
    );
  });

  it('hsla(330, 62.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(330, 62.5%, 87.5%, 1)'),
      'rgb(243, 203, 223)'
    );
  });

  it('hsl(330, 62.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(330, 62.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(330, 62.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 62.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(330, 62.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 62.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(330, 62.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(330, 62.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(330, 75%, 0%)', () => {
    assert.strictEqual(resolve('hsl(330, 75%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(330, 75%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(330, 75%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(330, 75%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 75%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(330, 75%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(330, 75%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(330, 75%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(330, 75%, 12.5%)'), 'rgb(56, 8, 32)');
  });

  it('hsla(330, 75%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 75%, 12.5%, 0)'),
      'rgba(56, 8, 32, 0)'
    );
  });

  it('hsla(330, 75%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 75%, 12.5%, 0.2)'),
      'rgba(56, 8, 32, 0.2)'
    );
  });

  it('hsla(330, 75%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(330, 75%, 12.5%, 1)'), 'rgb(56, 8, 32)');
  });

  it('hsl(330, 75%, 25%)', () => {
    assert.strictEqual(resolve('hsl(330, 75%, 25%)'), 'rgb(112, 16, 64)');
  });

  it('hsla(330, 75%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 75%, 25%, 0)'),
      'rgba(112, 16, 64, 0)'
    );
  });

  it('hsla(330, 75%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 75%, 25%, 0.2)'),
      'rgba(112, 16, 64, 0.2)'
    );
  });

  it('hsla(330, 75%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(330, 75%, 25%, 1)'), 'rgb(112, 16, 64)');
  });

  it('hsl(330, 75%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(330, 75%, 37.5%)'), 'rgb(167, 24, 96)');
  });

  it('hsla(330, 75%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 75%, 37.5%, 0)'),
      'rgba(167, 24, 96, 0)'
    );
  });

  it('hsla(330, 75%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 75%, 37.5%, 0.2)'),
      'rgba(167, 24, 96, 0.2)'
    );
  });

  it('hsla(330, 75%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(330, 75%, 37.5%, 1)'), 'rgb(167, 24, 96)');
  });

  it('hsl(330, 75%, 50%)', () => {
    assert.strictEqual(resolve('hsl(330, 75%, 50%)'), 'rgb(223, 32, 128)');
  });

  it('hsla(330, 75%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 75%, 50%, 0)'),
      'rgba(223, 32, 128, 0)'
    );
  });

  it('hsla(330, 75%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 75%, 50%, 0.2)'),
      'rgba(223, 32, 128, 0.2)'
    );
  });

  it('hsla(330, 75%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(330, 75%, 50%, 1)'), 'rgb(223, 32, 128)');
  });

  it('hsl(330, 75%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(330, 75%, 62.5%)'), 'rgb(231, 88, 159)');
  });

  it('hsla(330, 75%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 75%, 62.5%, 0)'),
      'rgba(231, 88, 159, 0)'
    );
  });

  it('hsla(330, 75%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 75%, 62.5%, 0.2)'),
      'rgba(231, 88, 159, 0.2)'
    );
  });

  it('hsla(330, 75%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(330, 75%, 62.5%, 1)'),
      'rgb(231, 88, 159)'
    );
  });

  it('hsl(330, 75%, 75%)', () => {
    assert.strictEqual(resolve('hsl(330, 75%, 75%)'), 'rgb(239, 143, 191)');
  });

  it('hsla(330, 75%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 75%, 75%, 0)'),
      'rgba(239, 143, 191, 0)'
    );
  });

  it('hsla(330, 75%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 75%, 75%, 0.2)'),
      'rgba(239, 143, 191, 0.2)'
    );
  });

  it('hsla(330, 75%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(330, 75%, 75%, 1)'), 'rgb(239, 143, 191)');
  });

  it('hsl(330, 75%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(330, 75%, 87.5%)'), 'rgb(247, 199, 223)');
  });

  it('hsla(330, 75%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 75%, 87.5%, 0)'),
      'rgba(247, 199, 223, 0)'
    );
  });

  it('hsla(330, 75%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 75%, 87.5%, 0.2)'),
      'rgba(247, 199, 223, 0.2)'
    );
  });

  it('hsla(330, 75%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(330, 75%, 87.5%, 1)'),
      'rgb(247, 199, 223)'
    );
  });

  it('hsl(330, 75%, 100%)', () => {
    assert.strictEqual(resolve('hsl(330, 75%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(330, 75%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 75%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(330, 75%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 75%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(330, 75%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(330, 75%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(330, 87.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(330, 87.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(330, 87.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(330, 87.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(330, 87.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 87.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(330, 87.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(330, 87.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(330, 87.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(330, 87.5%, 12.5%)'), 'rgb(60, 4, 32)');
  });

  it('hsla(330, 87.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 87.5%, 12.5%, 0)'),
      'rgba(60, 4, 32, 0)'
    );
  });

  it('hsla(330, 87.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 87.5%, 12.5%, 0.2)'),
      'rgba(60, 4, 32, 0.2)'
    );
  });

  it('hsla(330, 87.5%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(330, 87.5%, 12.5%, 1)'), 'rgb(60, 4, 32)');
  });

  it('hsl(330, 87.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(330, 87.5%, 25%)'), 'rgb(120, 8, 64)');
  });

  it('hsla(330, 87.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 87.5%, 25%, 0)'),
      'rgba(120, 8, 64, 0)'
    );
  });

  it('hsla(330, 87.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 87.5%, 25%, 0.2)'),
      'rgba(120, 8, 64, 0.2)'
    );
  });

  it('hsla(330, 87.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(330, 87.5%, 25%, 1)'), 'rgb(120, 8, 64)');
  });

  it('hsl(330, 87.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(330, 87.5%, 37.5%)'), 'rgb(179, 12, 96)');
  });

  it('hsla(330, 87.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 87.5%, 37.5%, 0)'),
      'rgba(179, 12, 96, 0)'
    );
  });

  it('hsla(330, 87.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 87.5%, 37.5%, 0.2)'),
      'rgba(179, 12, 96, 0.2)'
    );
  });

  it('hsla(330, 87.5%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(330, 87.5%, 37.5%, 1)'),
      'rgb(179, 12, 96)'
    );
  });

  it('hsl(330, 87.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(330, 87.5%, 50%)'), 'rgb(239, 16, 128)');
  });

  it('hsla(330, 87.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 87.5%, 50%, 0)'),
      'rgba(239, 16, 128, 0)'
    );
  });

  it('hsla(330, 87.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 87.5%, 50%, 0.2)'),
      'rgba(239, 16, 128, 0.2)'
    );
  });

  it('hsla(330, 87.5%, 50%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(330, 87.5%, 50%, 1)'),
      'rgb(239, 16, 128)'
    );
  });

  it('hsl(330, 87.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(330, 87.5%, 62.5%)'), 'rgb(243, 76, 159)');
  });

  it('hsla(330, 87.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 87.5%, 62.5%, 0)'),
      'rgba(243, 76, 159, 0)'
    );
  });

  it('hsla(330, 87.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 87.5%, 62.5%, 0.2)'),
      'rgba(243, 76, 159, 0.2)'
    );
  });

  it('hsla(330, 87.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(330, 87.5%, 62.5%, 1)'),
      'rgb(243, 76, 159)'
    );
  });

  it('hsl(330, 87.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(330, 87.5%, 75%)'), 'rgb(247, 135, 191)');
  });

  it('hsla(330, 87.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 87.5%, 75%, 0)'),
      'rgba(247, 135, 191, 0)'
    );
  });

  it('hsla(330, 87.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 87.5%, 75%, 0.2)'),
      'rgba(247, 135, 191, 0.2)'
    );
  });

  it('hsla(330, 87.5%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(330, 87.5%, 75%, 1)'),
      'rgb(247, 135, 191)'
    );
  });

  it('hsl(330, 87.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(330, 87.5%, 87.5%)'), 'rgb(251, 195, 223)');
  });

  it('hsla(330, 87.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 87.5%, 87.5%, 0)'),
      'rgba(251, 195, 223, 0)'
    );
  });

  it('hsla(330, 87.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 87.5%, 87.5%, 0.2)'),
      'rgba(251, 195, 223, 0.2)'
    );
  });

  it('hsla(330, 87.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(330, 87.5%, 87.5%, 1)'),
      'rgb(251, 195, 223)'
    );
  });

  it('hsl(330, 87.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(330, 87.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(330, 87.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 87.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(330, 87.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 87.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(330, 87.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(330, 87.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(330, 100%, 0%)', () => {
    assert.strictEqual(resolve('hsl(330, 100%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(330, 100%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(330, 100%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(330, 100%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 100%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(330, 100%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(330, 100%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(330, 100%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(330, 100%, 12.5%)'), 'rgb(64, 0, 32)');
  });

  it('hsla(330, 100%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 100%, 12.5%, 0)'),
      'rgba(64, 0, 32, 0)'
    );
  });

  it('hsla(330, 100%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 100%, 12.5%, 0.2)'),
      'rgba(64, 0, 32, 0.2)'
    );
  });

  it('hsla(330, 100%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(330, 100%, 12.5%, 1)'), 'rgb(64, 0, 32)');
  });

  it('hsl(330, 100%, 25%)', () => {
    assert.strictEqual(resolve('hsl(330, 100%, 25%)'), 'rgb(128, 0, 64)');
  });

  it('hsla(330, 100%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 100%, 25%, 0)'),
      'rgba(128, 0, 64, 0)'
    );
  });

  it('hsla(330, 100%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 100%, 25%, 0.2)'),
      'rgba(128, 0, 64, 0.2)'
    );
  });

  it('hsla(330, 100%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(330, 100%, 25%, 1)'), 'rgb(128, 0, 64)');
  });

  it('hsl(330, 100%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(330, 100%, 37.5%)'), 'rgb(191, 0, 96)');
  });

  it('hsla(330, 100%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 100%, 37.5%, 0)'),
      'rgba(191, 0, 96, 0)'
    );
  });

  it('hsla(330, 100%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 100%, 37.5%, 0.2)'),
      'rgba(191, 0, 96, 0.2)'
    );
  });

  it('hsla(330, 100%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(330, 100%, 37.5%, 1)'), 'rgb(191, 0, 96)');
  });

  it('hsl(330, 100%, 50%)', () => {
    assert.strictEqual(resolve('hsl(330, 100%, 50%)'), 'rgb(255, 0, 128)');
  });

  it('hsla(330, 100%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 100%, 50%, 0)'),
      'rgba(255, 0, 128, 0)'
    );
  });

  it('hsla(330, 100%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 100%, 50%, 0.2)'),
      'rgba(255, 0, 128, 0.2)'
    );
  });

  it('hsla(330, 100%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(330, 100%, 50%, 1)'), 'rgb(255, 0, 128)');
  });

  it('hsl(330, 100%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(330, 100%, 62.5%)'), 'rgb(255, 64, 159)');
  });

  it('hsla(330, 100%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 100%, 62.5%, 0)'),
      'rgba(255, 64, 159, 0)'
    );
  });

  it('hsla(330, 100%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 100%, 62.5%, 0.2)'),
      'rgba(255, 64, 159, 0.2)'
    );
  });

  it('hsla(330, 100%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(330, 100%, 62.5%, 1)'),
      'rgb(255, 64, 159)'
    );
  });

  it('hsl(330, 100%, 75%)', () => {
    assert.strictEqual(resolve('hsl(330, 100%, 75%)'), 'rgb(255, 128, 191)');
  });

  it('hsla(330, 100%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 100%, 75%, 0)'),
      'rgba(255, 128, 191, 0)'
    );
  });

  it('hsla(330, 100%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 100%, 75%, 0.2)'),
      'rgba(255, 128, 191, 0.2)'
    );
  });

  it('hsla(330, 100%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(330, 100%, 75%, 1)'),
      'rgb(255, 128, 191)'
    );
  });

  it('hsl(330, 100%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(330, 100%, 87.5%)'), 'rgb(255, 191, 223)');
  });

  it('hsla(330, 100%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 100%, 87.5%, 0)'),
      'rgba(255, 191, 223, 0)'
    );
  });

  it('hsla(330, 100%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 100%, 87.5%, 0.2)'),
      'rgba(255, 191, 223, 0.2)'
    );
  });

  it('hsla(330, 100%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(330, 100%, 87.5%, 1)'),
      'rgb(255, 191, 223)'
    );
  });

  it('hsl(330, 100%, 100%)', () => {
    assert.strictEqual(resolve('hsl(330, 100%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(330, 100%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(330, 100%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(330, 100%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(330, 100%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(330, 100%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(330, 100%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(360, 0%, 0%)', () => {
    assert.strictEqual(resolve('hsl(360, 0%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(360, 0%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(360, 0%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(360, 0%, 0%, 0.2)', () => {
    assert.strictEqual(resolve('hsla(360, 0%, 0%, 0.2)'), 'rgba(0, 0, 0, 0.2)');
  });

  it('hsla(360, 0%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(360, 0%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(360, 0%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(360, 0%, 12.5%)'), 'rgb(32, 32, 32)');
  });

  it('hsla(360, 0%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(360, 0%, 12.5%, 0)'),
      'rgba(32, 32, 32, 0)'
    );
  });

  it('hsla(360, 0%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(360, 0%, 12.5%, 0.2)'),
      'rgba(32, 32, 32, 0.2)'
    );
  });

  it('hsla(360, 0%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(360, 0%, 12.5%, 1)'), 'rgb(32, 32, 32)');
  });

  it('hsl(360, 0%, 25%)', () => {
    assert.strictEqual(resolve('hsl(360, 0%, 25%)'), 'rgb(64, 64, 64)');
  });

  it('hsla(360, 0%, 25%, 0)', () => {
    assert.strictEqual(resolve('hsla(360, 0%, 25%, 0)'), 'rgba(64, 64, 64, 0)');
  });

  it('hsla(360, 0%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(360, 0%, 25%, 0.2)'),
      'rgba(64, 64, 64, 0.2)'
    );
  });

  it('hsla(360, 0%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(360, 0%, 25%, 1)'), 'rgb(64, 64, 64)');
  });

  it('hsl(360, 0%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(360, 0%, 37.5%)'), 'rgb(96, 96, 96)');
  });

  it('hsla(360, 0%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(360, 0%, 37.5%, 0)'),
      'rgba(96, 96, 96, 0)'
    );
  });

  it('hsla(360, 0%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(360, 0%, 37.5%, 0.2)'),
      'rgba(96, 96, 96, 0.2)'
    );
  });

  it('hsla(360, 0%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(360, 0%, 37.5%, 1)'), 'rgb(96, 96, 96)');
  });

  it('hsl(360, 0%, 50%)', () => {
    assert.strictEqual(resolve('hsl(360, 0%, 50%)'), 'rgb(128, 128, 128)');
  });

  it('hsla(360, 0%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(360, 0%, 50%, 0)'),
      'rgba(128, 128, 128, 0)'
    );
  });

  it('hsla(360, 0%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(360, 0%, 50%, 0.2)'),
      'rgba(128, 128, 128, 0.2)'
    );
  });

  it('hsla(360, 0%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(360, 0%, 50%, 1)'), 'rgb(128, 128, 128)');
  });

  it('hsl(360, 0%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(360, 0%, 62.5%)'), 'rgb(159, 159, 159)');
  });

  it('hsla(360, 0%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(360, 0%, 62.5%, 0)'),
      'rgba(159, 159, 159, 0)'
    );
  });

  it('hsla(360, 0%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(360, 0%, 62.5%, 0.2)'),
      'rgba(159, 159, 159, 0.2)'
    );
  });

  it('hsla(360, 0%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(360, 0%, 62.5%, 1)'),
      'rgb(159, 159, 159)'
    );
  });

  it('hsl(360, 0%, 75%)', () => {
    assert.strictEqual(resolve('hsl(360, 0%, 75%)'), 'rgb(191, 191, 191)');
  });

  it('hsla(360, 0%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(360, 0%, 75%, 0)'),
      'rgba(191, 191, 191, 0)'
    );
  });

  it('hsla(360, 0%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(360, 0%, 75%, 0.2)'),
      'rgba(191, 191, 191, 0.2)'
    );
  });

  it('hsla(360, 0%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(360, 0%, 75%, 1)'), 'rgb(191, 191, 191)');
  });

  it('hsl(360, 0%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(360, 0%, 87.5%)'), 'rgb(223, 223, 223)');
  });

  it('hsla(360, 0%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(360, 0%, 87.5%, 0)'),
      'rgba(223, 223, 223, 0)'
    );
  });

  it('hsla(360, 0%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(360, 0%, 87.5%, 0.2)'),
      'rgba(223, 223, 223, 0.2)'
    );
  });

  it('hsla(360, 0%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(360, 0%, 87.5%, 1)'),
      'rgb(223, 223, 223)'
    );
  });

  it('hsl(360, 0%, 100%)', () => {
    assert.strictEqual(resolve('hsl(360, 0%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(360, 0%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(360, 0%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(360, 0%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(360, 0%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(360, 0%, 100%, 1)', () => {
    assert.strictEqual(resolve('hsla(360, 0%, 100%, 1)'), 'rgb(255, 255, 255)');
  });

  it('hsl(360, 12.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(360, 12.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(360, 12.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(360, 12.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(360, 12.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(360, 12.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(360, 12.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(360, 12.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(360, 12.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(360, 12.5%, 12.5%)'), 'rgb(36, 28, 28)');
  });

  it('hsla(360, 12.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(360, 12.5%, 12.5%, 0)'),
      'rgba(36, 28, 28, 0)'
    );
  });

  it('hsla(360, 12.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(360, 12.5%, 12.5%, 0.2)'),
      'rgba(36, 28, 28, 0.2)'
    );
  });

  it('hsla(360, 12.5%, 12.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(360, 12.5%, 12.5%, 1)'),
      'rgb(36, 28, 28)'
    );
  });

  it('hsl(360, 12.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(360, 12.5%, 25%)'), 'rgb(72, 56, 56)');
  });

  it('hsla(360, 12.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(360, 12.5%, 25%, 0)'),
      'rgba(72, 56, 56, 0)'
    );
  });

  it('hsla(360, 12.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(360, 12.5%, 25%, 0.2)'),
      'rgba(72, 56, 56, 0.2)'
    );
  });

  it('hsla(360, 12.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(360, 12.5%, 25%, 1)'), 'rgb(72, 56, 56)');
  });

  it('hsl(360, 12.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(360, 12.5%, 37.5%)'), 'rgb(108, 84, 84)');
  });

  it('hsla(360, 12.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(360, 12.5%, 37.5%, 0)'),
      'rgba(108, 84, 84, 0)'
    );
  });

  it('hsla(360, 12.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(360, 12.5%, 37.5%, 0.2)'),
      'rgba(108, 84, 84, 0.2)'
    );
  });

  it('hsla(360, 12.5%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(360, 12.5%, 37.5%, 1)'),
      'rgb(108, 84, 84)'
    );
  });

  it('hsl(360, 12.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(360, 12.5%, 50%)'), 'rgb(143, 112, 112)');
  });

  it('hsla(360, 12.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(360, 12.5%, 50%, 0)'),
      'rgba(143, 112, 112, 0)'
    );
  });

  it('hsla(360, 12.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(360, 12.5%, 50%, 0.2)'),
      'rgba(143, 112, 112, 0.2)'
    );
  });

  it('hsla(360, 12.5%, 50%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(360, 12.5%, 50%, 1)'),
      'rgb(143, 112, 112)'
    );
  });

  it('hsl(360, 12.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(360, 12.5%, 62.5%)'), 'rgb(171, 147, 147)');
  });

  it('hsla(360, 12.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(360, 12.5%, 62.5%, 0)'),
      'rgba(171, 147, 147, 0)'
    );
  });

  it('hsla(360, 12.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(360, 12.5%, 62.5%, 0.2)'),
      'rgba(171, 147, 147, 0.2)'
    );
  });

  it('hsla(360, 12.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(360, 12.5%, 62.5%, 1)'),
      'rgb(171, 147, 147)'
    );
  });

  it('hsl(360, 12.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(360, 12.5%, 75%)'), 'rgb(199, 183, 183)');
  });

  it('hsla(360, 12.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(360, 12.5%, 75%, 0)'),
      'rgba(199, 183, 183, 0)'
    );
  });

  it('hsla(360, 12.5%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(360, 12.5%, 75%, 0.2)'),
      'rgba(199, 183, 183, 0.2)'
    );
  });

  it('hsla(360, 12.5%, 75%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(360, 12.5%, 75%, 1)'),
      'rgb(199, 183, 183)'
    );
  });

  it('hsl(360, 12.5%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(360, 12.5%, 87.5%)'), 'rgb(227, 219, 219)');
  });

  it('hsla(360, 12.5%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(360, 12.5%, 87.5%, 0)'),
      'rgba(227, 219, 219, 0)'
    );
  });

  it('hsla(360, 12.5%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(360, 12.5%, 87.5%, 0.2)'),
      'rgba(227, 219, 219, 0.2)'
    );
  });

  it('hsla(360, 12.5%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(360, 12.5%, 87.5%, 1)'),
      'rgb(227, 219, 219)'
    );
  });

  it('hsl(360, 12.5%, 100%)', () => {
    assert.strictEqual(resolve('hsl(360, 12.5%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(360, 12.5%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(360, 12.5%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(360, 12.5%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(360, 12.5%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(360, 12.5%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(360, 12.5%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(360, 25%, 0%)', () => {
    assert.strictEqual(resolve('hsl(360, 25%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(360, 25%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(360, 25%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(360, 25%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(360, 25%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(360, 25%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(360, 25%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(360, 25%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(360, 25%, 12.5%)'), 'rgb(40, 24, 24)');
  });

  it('hsla(360, 25%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(360, 25%, 12.5%, 0)'),
      'rgba(40, 24, 24, 0)'
    );
  });

  it('hsla(360, 25%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(360, 25%, 12.5%, 0.2)'),
      'rgba(40, 24, 24, 0.2)'
    );
  });

  it('hsla(360, 25%, 12.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(360, 25%, 12.5%, 1)'), 'rgb(40, 24, 24)');
  });

  it('hsl(360, 25%, 25%)', () => {
    assert.strictEqual(resolve('hsl(360, 25%, 25%)'), 'rgb(80, 48, 48)');
  });

  it('hsla(360, 25%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(360, 25%, 25%, 0)'),
      'rgba(80, 48, 48, 0)'
    );
  });

  it('hsla(360, 25%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(360, 25%, 25%, 0.2)'),
      'rgba(80, 48, 48, 0.2)'
    );
  });

  it('hsla(360, 25%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(360, 25%, 25%, 1)'), 'rgb(80, 48, 48)');
  });

  it('hsl(360, 25%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(360, 25%, 37.5%)'), 'rgb(120, 72, 72)');
  });

  it('hsla(360, 25%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(360, 25%, 37.5%, 0)'),
      'rgba(120, 72, 72, 0)'
    );
  });

  it('hsla(360, 25%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(360, 25%, 37.5%, 0.2)'),
      'rgba(120, 72, 72, 0.2)'
    );
  });

  it('hsla(360, 25%, 37.5%, 1)', () => {
    assert.strictEqual(resolve('hsla(360, 25%, 37.5%, 1)'), 'rgb(120, 72, 72)');
  });

  it('hsl(360, 25%, 50%)', () => {
    assert.strictEqual(resolve('hsl(360, 25%, 50%)'), 'rgb(159, 96, 96)');
  });

  it('hsla(360, 25%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(360, 25%, 50%, 0)'),
      'rgba(159, 96, 96, 0)'
    );
  });

  it('hsla(360, 25%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(360, 25%, 50%, 0.2)'),
      'rgba(159, 96, 96, 0.2)'
    );
  });

  it('hsla(360, 25%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(360, 25%, 50%, 1)'), 'rgb(159, 96, 96)');
  });

  it('hsl(360, 25%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(360, 25%, 62.5%)'), 'rgb(183, 135, 135)');
  });

  it('hsla(360, 25%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(360, 25%, 62.5%, 0)'),
      'rgba(183, 135, 135, 0)'
    );
  });

  it('hsla(360, 25%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(360, 25%, 62.5%, 0.2)'),
      'rgba(183, 135, 135, 0.2)'
    );
  });

  it('hsla(360, 25%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(360, 25%, 62.5%, 1)'),
      'rgb(183, 135, 135)'
    );
  });

  it('hsl(360, 25%, 75%)', () => {
    assert.strictEqual(resolve('hsl(360, 25%, 75%)'), 'rgb(207, 175, 175)');
  });

  it('hsla(360, 25%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(360, 25%, 75%, 0)'),
      'rgba(207, 175, 175, 0)'
    );
  });

  it('hsla(360, 25%, 75%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(360, 25%, 75%, 0.2)'),
      'rgba(207, 175, 175, 0.2)'
    );
  });

  it('hsla(360, 25%, 75%, 1)', () => {
    assert.strictEqual(resolve('hsla(360, 25%, 75%, 1)'), 'rgb(207, 175, 175)');
  });

  it('hsl(360, 25%, 87.5%)', () => {
    assert.strictEqual(resolve('hsl(360, 25%, 87.5%)'), 'rgb(231, 215, 215)');
  });

  it('hsla(360, 25%, 87.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(360, 25%, 87.5%, 0)'),
      'rgba(231, 215, 215, 0)'
    );
  });

  it('hsla(360, 25%, 87.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(360, 25%, 87.5%, 0.2)'),
      'rgba(231, 215, 215, 0.2)'
    );
  });

  it('hsla(360, 25%, 87.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(360, 25%, 87.5%, 1)'),
      'rgb(231, 215, 215)'
    );
  });

  it('hsl(360, 25%, 100%)', () => {
    assert.strictEqual(resolve('hsl(360, 25%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('hsla(360, 25%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(360, 25%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('hsla(360, 25%, 100%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(360, 25%, 100%, 0.2)'),
      'rgba(255, 255, 255, 0.2)'
    );
  });

  it('hsla(360, 25%, 100%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(360, 25%, 100%, 1)'),
      'rgb(255, 255, 255)'
    );
  });

  it('hsl(360, 37.5%, 0%)', () => {
    assert.strictEqual(resolve('hsl(360, 37.5%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('hsla(360, 37.5%, 0%, 0)', () => {
    assert.strictEqual(resolve('hsla(360, 37.5%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('hsla(360, 37.5%, 0%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(360, 37.5%, 0%, 0.2)'),
      'rgba(0, 0, 0, 0.2)'
    );
  });

  it('hsla(360, 37.5%, 0%, 1)', () => {
    assert.strictEqual(resolve('hsla(360, 37.5%, 0%, 1)'), 'rgb(0, 0, 0)');
  });

  it('hsl(360, 37.5%, 12.5%)', () => {
    assert.strictEqual(resolve('hsl(360, 37.5%, 12.5%)'), 'rgb(44, 20, 20)');
  });

  it('hsla(360, 37.5%, 12.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(360, 37.5%, 12.5%, 0)'),
      'rgba(44, 20, 20, 0)'
    );
  });

  it('hsla(360, 37.5%, 12.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(360, 37.5%, 12.5%, 0.2)'),
      'rgba(44, 20, 20, 0.2)'
    );
  });

  it('hsla(360, 37.5%, 12.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(360, 37.5%, 12.5%, 1)'),
      'rgb(44, 20, 20)'
    );
  });

  it('hsl(360, 37.5%, 25%)', () => {
    assert.strictEqual(resolve('hsl(360, 37.5%, 25%)'), 'rgb(88, 40, 40)');
  });

  it('hsla(360, 37.5%, 25%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(360, 37.5%, 25%, 0)'),
      'rgba(88, 40, 40, 0)'
    );
  });

  it('hsla(360, 37.5%, 25%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(360, 37.5%, 25%, 0.2)'),
      'rgba(88, 40, 40, 0.2)'
    );
  });

  it('hsla(360, 37.5%, 25%, 1)', () => {
    assert.strictEqual(resolve('hsla(360, 37.5%, 25%, 1)'), 'rgb(88, 40, 40)');
  });

  it('hsl(360, 37.5%, 37.5%)', () => {
    assert.strictEqual(resolve('hsl(360, 37.5%, 37.5%)'), 'rgb(131, 60, 60)');
  });

  it('hsla(360, 37.5%, 37.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(360, 37.5%, 37.5%, 0)'),
      'rgba(131, 60, 60, 0)'
    );
  });

  it('hsla(360, 37.5%, 37.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(360, 37.5%, 37.5%, 0.2)'),
      'rgba(131, 60, 60, 0.2)'
    );
  });

  it('hsla(360, 37.5%, 37.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(360, 37.5%, 37.5%, 1)'),
      'rgb(131, 60, 60)'
    );
  });

  it('hsl(360, 37.5%, 50%)', () => {
    assert.strictEqual(resolve('hsl(360, 37.5%, 50%)'), 'rgb(175, 80, 80)');
  });

  it('hsla(360, 37.5%, 50%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(360, 37.5%, 50%, 0)'),
      'rgba(175, 80, 80, 0)'
    );
  });

  it('hsla(360, 37.5%, 50%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(360, 37.5%, 50%, 0.2)'),
      'rgba(175, 80, 80, 0.2)'
    );
  });

  it('hsla(360, 37.5%, 50%, 1)', () => {
    assert.strictEqual(resolve('hsla(360, 37.5%, 50%, 1)'), 'rgb(175, 80, 80)');
  });

  it('hsl(360, 37.5%, 62.5%)', () => {
    assert.strictEqual(resolve('hsl(360, 37.5%, 62.5%)'), 'rgb(195, 124, 124)');
  });

  it('hsla(360, 37.5%, 62.5%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(360, 37.5%, 62.5%, 0)'),
      'rgba(195, 124, 124, 0)'
    );
  });

  it('hsla(360, 37.5%, 62.5%, 0.2)', () => {
    assert.strictEqual(
      resolve('hsla(360, 37.5%, 62.5%, 0.2)'),
      'rgba(195, 124, 124, 0.2)'
    );
  });

  it('hsla(360, 37.5%, 62.5%, 1)', () => {
    assert.strictEqual(
      resolve('hsla(360, 37.5%, 62.5%, 1)'),
      'rgb(195, 124, 124)'
    );
  });

  it('hsl(360, 37.5%, 75%)', () => {
    assert.strictEqual(resolve('hsl(360, 37.5%, 75%)'), 'rgb(215, 167, 167)');
  });

  it('hsla(360, 37.5%, 75%, 0)', () => {
    assert.strictEqual(
      resolve('hsla(360, 37.5%, 75%, 0)'),
      'rgba(215, 167, 167, 0)'
    );
  });

  it.skip('hsl(calc(50deg + (sign(1em - 10px) * 10deg)), 100%, 37.5%, 50%)', () => {
    assert.strictEqual(
      resolve(
        'hsl(calc(50deg + (sign(1em - 10px) * 10deg)), 100%, 37.5%, 50%)'
      ),
      'rgba(191, 191, 0, 0.5)'
    );
  });

  it.skip('hsla(calc(50deg + (sign(1em - 10px) * 10deg)), 100%, 37.5%, 50%)', () => {
    assert.strictEqual(
      resolve(
        'hsla(calc(50deg + (sign(1em - 10px) * 10deg)), 100%, 37.5%, 50%)'
      ),
      'rgba(191, 191, 0, 0.5)'
    );
  });

  it.skip('hsl(calc(50 + (sign(1em - 10px) * 10)), 100%, 37.5%, 50%)', () => {
    assert.strictEqual(
      resolve('hsl(calc(50 + (sign(1em - 10px) * 10)), 100%, 37.5%, 50%)'),
      'rgba(191, 191, 0, 0.5)'
    );
  });

  it.skip('hsla(calc(50 + (sign(1em - 10px) * 10)), 100%, 37.5%, 50%)', () => {
    assert.strictEqual(
      resolve('hsla(calc(50 + (sign(1em - 10px) * 10)), 100%, 37.5%, 50%)'),
      'rgba(191, 191, 0, 0.5)'
    );
  });

  it.skip('hsl(60deg, 100%, 37.5%, calc(50% + (sign(1em - 10px) * 10%)))', () => {
    assert.strictEqual(
      resolve('hsl(60deg, 100%, 37.5%, calc(50% + (sign(1em - 10px) * 10%)))'),
      'rgba(191, 191, 0, 0.6)'
    );
  });

  it.skip('hsla(60deg, 100%, 37.5%, calc(50% + (sign(1em - 10px) * 10%)))', () => {
    assert.strictEqual(
      resolve('hsla(60deg, 100%, 37.5%, calc(50% + (sign(1em - 10px) * 10%)))'),
      'rgba(191, 191, 0, 0.6)'
    );
  });

  it.skip('hsl(60, 100%, 37.5%, calc(50% + (sign(1em - 10px) * 10%)))', () => {
    assert.strictEqual(
      resolve('hsl(60, 100%, 37.5%, calc(50% + (sign(1em - 10px) * 10%)))'),
      'rgba(191, 191, 0, 0.6)'
    );
  });

  it.skip('hsla(60, 100%, 37.5%, calc(50% + (sign(1em - 10px) * 10%)))', () => {
    assert.strictEqual(
      resolve('hsla(60, 100%, 37.5%, calc(50% + (sign(1em - 10px) * 10%)))'),
      'rgba(191, 191, 0, 0.6)'
    );
  });

  it.skip('hsl(calc(50deg + (sign(1em - 10px) * 10deg)) 100% 37.5% / 50%)', () => {
    assert.strictEqual(
      resolve('hsl(calc(50deg + (sign(1em - 10px) * 10deg)) 100% 37.5% / 50%)'),
      'rgba(191, 191, 0, 0.5)'
    );
  });

  it.skip('hsla(calc(50deg + (sign(1em - 10px) * 10deg)) 100% 37.5% / 50%)', () => {
    assert.strictEqual(
      resolve(
        'hsla(calc(50deg + (sign(1em - 10px) * 10deg)) 100% 37.5% / 50%)'
      ),
      'rgba(191, 191, 0, 0.5)'
    );
  });

  it.skip('hsl(calc(50 + (sign(1em - 10px) * 10)) 100 37.5 / 0.5)', () => {
    assert.strictEqual(
      resolve('hsl(calc(50 + (sign(1em - 10px) * 10)) 100 37.5 / 0.5)'),
      'rgba(191, 191, 0, 0.5)'
    );
  });

  it.skip('hsla(calc(50 + (sign(1em - 10px) * 10)) 100 37.5 / 0.5)', () => {
    assert.strictEqual(
      resolve('hsla(calc(50 + (sign(1em - 10px) * 10)) 100 37.5 / 0.5)'),
      'rgba(191, 191, 0, 0.5)'
    );
  });

  it.skip('hsl(60deg 100% 37.5% / calc(50% + (sign(1em - 10px) * 10%)))', () => {
    assert.strictEqual(
      resolve('hsl(60deg 100% 37.5% / calc(50% + (sign(1em - 10px) * 10%)))'),
      'rgba(191, 191, 0, 0.6)'
    );
  });

  it.skip('hsla(60deg 100% 37.5% / calc(50% + (sign(1em - 10px) * 10%)))', () => {
    assert.strictEqual(
      resolve('hsla(60deg 100% 37.5% / calc(50% + (sign(1em - 10px) * 10%)))'),
      'rgba(191, 191, 0, 0.6)'
    );
  });

  it.skip('hsl(60 100 37.5 / calc(0.75 + (sign(1em - 10px) * 0.1)))', () => {
    assert.strictEqual(
      resolve('hsl(60 100 37.5 / calc(0.75 + (sign(1em - 10px) * 0.1)))'),
      'rgba(191, 191, 0, 0.85)'
    );
  });

  it.skip('hsla(60 100 37.5 / calc(0.75 + (sign(1em - 10px) * 0.1)))', () => {
    assert.strictEqual(
      resolve('hsla(60 100 37.5 / calc(0.75 + (sign(1em - 10px) * 0.1)))'),
      'rgba(191, 191, 0, 0.85)'
    );
  });
});

describe('WPT: color-computed-hwb.html', () => {
  it('hwb(120 30% 50%)', () => {
    assert.strictEqual(resolve('hwb(120 30% 50%)'), 'rgb(77, 128, 77)');
  });

  it('hwb(120 60% 60%)', () => {
    assert.strictEqual(resolve('hwb(120 60% 60%)'), 'rgb(128, 128, 128)');
  });

  it('hwb(0 60% 60%)', () => {
    assert.strictEqual(resolve('hwb(0 60% 60%)'), 'rgb(128, 128, 128)');
  });

  it('hwb(0 100% 0%)', () => {
    assert.strictEqual(resolve('hwb(0 100% 0%)'), 'rgb(255, 255, 255)');
  });

  it('hwb(0 0% 100%)', () => {
    assert.strictEqual(resolve('hwb(0 0% 100%)'), 'rgb(0, 0, 0)');
  });

  it('hwb(120 30% 50% / 0.5)', () => {
    assert.strictEqual(
      resolve('hwb(120 30% 50% / 0.5)'),
      'rgba(77, 128, 77, 0.5)'
    );
  });

  it('hwb(120 30% 50% / 50%)', () => {
    assert.strictEqual(
      resolve('hwb(120 30% 50% / 50%)'),
      'rgba(77, 128, 77, 0.5)'
    );
  });

  it('hwb(none none none)', () => {
    assert.strictEqual(resolve('hwb(none none none)'), 'hwb(none none none)');
  });

  it('hwb(0 0% 0%)', () => {
    assert.strictEqual(resolve('hwb(0 0% 0%)'), 'rgb(255, 0, 0)');
  });

  it('hwb(none none none / none)', () => {
    assert.strictEqual(
      resolve('hwb(none none none / none)'),
      'hwb(none none none / none)'
    );
  });

  it('hwb(0 0% 0% / 0)', () => {
    assert.strictEqual(resolve('hwb(0 0% 0% / 0)'), 'rgba(255, 0, 0, 0)');
  });

  it('hwb(120 none none)', () => {
    assert.strictEqual(resolve('hwb(120 none none)'), 'hwb(120 none none)');
  });

  it('hwb(120 0% 0%)', () => {
    assert.strictEqual(resolve('hwb(120 0% 0%)'), 'rgb(0, 255, 0)');
  });

  it('hwb(120 80% none)', () => {
    assert.strictEqual(resolve('hwb(120 80% none)'), 'hwb(120 80% none)');
  });

  it('hwb(120 80% 0%)', () => {
    assert.strictEqual(resolve('hwb(120 80% 0%)'), 'rgb(204, 255, 204)');
  });

  it('hwb(120 none 50%)', () => {
    assert.strictEqual(resolve('hwb(120 none 50%)'), 'hwb(120 none 50%)');
  });

  it('hwb(120 0% 50%)', () => {
    assert.strictEqual(resolve('hwb(120 0% 50%)'), 'rgb(0, 128, 0)');
  });

  it('hwb(150 20% 10%)', () => {
    assert.strictEqual(resolve('hwb(150 20% 10%)'), 'rgb(51, 230, 140)');
  });

  it('hwb(45 40% 80%)', () => {
    assert.strictEqual(resolve('hwb(45 40% 80%)'), 'rgb(85, 85, 85)');
  });

  it('hwb(120 30% 50% / none)', () => {
    assert.strictEqual(
      resolve('hwb(120 30% 50% / none)'),
      'hwb(120 30% 50% / none)'
    );
  });

  it('hwb(120 30% 50% / 0)', () => {
    assert.strictEqual(resolve('hwb(120 30% 50% / 0)'), 'rgba(77, 128, 77, 0)');
  });

  it('hwb(120 30% 50% / 0%)', () => {
    assert.strictEqual(
      resolve('hwb(120 30% 50% / 0%)'),
      'rgba(77, 128, 77, 0)'
    );
  });

  it('hwb(none 100% 50% / none)', () => {
    assert.strictEqual(
      resolve('hwb(none 100% 50% / none)'),
      'hwb(none 100% 50% / none)'
    );
  });

  it('hwb(0 100% 50% / 0)', () => {
    assert.strictEqual(
      resolve('hwb(0 100% 50% / 0)'),
      'rgba(170, 170, 170, 0)'
    );
  });

  it('hwb(0 100% 100%)', () => {
    assert.strictEqual(resolve('hwb(0 100% 100%)'), 'rgb(128, 128, 128)');
  });

  it('hwb(0 70% 60%)', () => {
    assert.strictEqual(resolve('hwb(0 70% 60%)'), 'rgb(137, 137, 137)');
  });

  it('hwb(0 260% 260%)', () => {
    assert.strictEqual(resolve('hwb(0 260% 260%)'), 'rgb(128, 128, 128)');
  });

  it('hwb(0 200% 100%)', () => {
    assert.strictEqual(resolve('hwb(0 200% 100%)'), 'rgb(170, 170, 170)');
  });

  it('hwb(0 100% 200%)', () => {
    assert.strictEqual(resolve('hwb(0 100% 200%)'), 'rgb(85, 85, 85)');
  });

  it('hwb(0 150% 50%)', () => {
    assert.strictEqual(resolve('hwb(0 150% 50%)'), 'rgb(191, 191, 191)');
  });

  it('hwb(0 50% 150%)', () => {
    assert.strictEqual(resolve('hwb(0 50% 150%)'), 'rgb(64, 64, 64)');
  });

  it('hwb(0 180% 120%)', () => {
    assert.strictEqual(resolve('hwb(0 180% 120%)'), 'rgb(153, 153, 153)');
  });

  it('hwb(0 50% 50%)', () => {
    assert.strictEqual(resolve('hwb(0 50% 50%)'), 'rgb(128, 128, 128)');
  });

  it('hwb(30 50% 50%)', () => {
    assert.strictEqual(resolve('hwb(30 50% 50%)'), 'rgb(128, 128, 128)');
  });

  it('hwb(60 50% 50%)', () => {
    assert.strictEqual(resolve('hwb(60 50% 50%)'), 'rgb(128, 128, 128)');
  });

  it('hwb(90 50% 50%)', () => {
    assert.strictEqual(resolve('hwb(90 50% 50%)'), 'rgb(128, 128, 128)');
  });

  it('hwb(120 50% 50%)', () => {
    assert.strictEqual(resolve('hwb(120 50% 50%)'), 'rgb(128, 128, 128)');
  });

  it('hwb(180 50% 50%)', () => {
    assert.strictEqual(resolve('hwb(180 50% 50%)'), 'rgb(128, 128, 128)');
  });

  it('hwb(210 50% 50%)', () => {
    assert.strictEqual(resolve('hwb(210 50% 50%)'), 'rgb(128, 128, 128)');
  });

  it('hwb(240 50% 50%)', () => {
    assert.strictEqual(resolve('hwb(240 50% 50%)'), 'rgb(128, 128, 128)');
  });

  it('hwb(270 50% 50%)', () => {
    assert.strictEqual(resolve('hwb(270 50% 50%)'), 'rgb(128, 128, 128)');
  });

  it('hwb(300 50% 50%)', () => {
    assert.strictEqual(resolve('hwb(300 50% 50%)'), 'rgb(128, 128, 128)');
  });

  it('hwb(330 50% 50%)', () => {
    assert.strictEqual(resolve('hwb(330 50% 50%)'), 'rgb(128, 128, 128)');
  });

  it('hwb(360 50% 50%)', () => {
    assert.strictEqual(resolve('hwb(360 50% 50%)'), 'rgb(128, 128, 128)');
  });

  it('hwb(90deg 50% 50%)', () => {
    assert.strictEqual(resolve('hwb(90deg 50% 50%)'), 'rgb(128, 128, 128)');
  });

  it('hwb(90 0% 50%)', () => {
    assert.strictEqual(resolve('hwb(90 0% 50%)'), 'rgb(64, 128, 0)');
  });

  it('hwb(90 12.5% 50%)', () => {
    assert.strictEqual(resolve('hwb(90 12.5% 50%)'), 'rgb(80, 128, 32)');
  });

  it('hwb(90 25% 50%)', () => {
    assert.strictEqual(resolve('hwb(90 25% 50%)'), 'rgb(96, 128, 64)');
  });

  it('hwb(90 37.5% 50%)', () => {
    assert.strictEqual(resolve('hwb(90 37.5% 50%)'), 'rgb(112, 128, 96)');
  });

  it('hwb(90 62.5% 50%)', () => {
    assert.strictEqual(resolve('hwb(90 62.5% 50%)'), 'rgb(142, 142, 142)');
  });

  it('hwb(90 75% 50%)', () => {
    assert.strictEqual(resolve('hwb(90 75% 50%)'), 'rgb(153, 153, 153)');
  });

  it('hwb(90 87.5% 50%)', () => {
    assert.strictEqual(resolve('hwb(90 87.5% 50%)'), 'rgb(162, 162, 162)');
  });

  it('hwb(90 100% 50%)', () => {
    assert.strictEqual(resolve('hwb(90 100% 50%)'), 'rgb(170, 170, 170)');
  });

  it('hwb(90 50% 0%)', () => {
    assert.strictEqual(resolve('hwb(90 50% 0%)'), 'rgb(191, 255, 128)');
  });

  it('hwb(90 50% 12.5%)', () => {
    assert.strictEqual(resolve('hwb(90 50% 12.5%)'), 'rgb(175, 223, 128)');
  });

  it('hwb(90 50% 25%)', () => {
    assert.strictEqual(resolve('hwb(90 50% 25%)'), 'rgb(159, 191, 128)');
  });

  it('hwb(90 50% 37.5%)', () => {
    assert.strictEqual(resolve('hwb(90 50% 37.5%)'), 'rgb(143, 159, 128)');
  });

  it('hwb(90 50% 62.5%)', () => {
    assert.strictEqual(resolve('hwb(90 50% 62.5%)'), 'rgb(113, 113, 113)');
  });

  it('hwb(90 50% 75%)', () => {
    assert.strictEqual(resolve('hwb(90 50% 75%)'), 'rgb(102, 102, 102)');
  });

  it('hwb(90 50% 87.5%)', () => {
    assert.strictEqual(resolve('hwb(90 50% 87.5%)'), 'rgb(93, 93, 93)');
  });

  it('hwb(90 50% 100%)', () => {
    assert.strictEqual(resolve('hwb(90 50% 100%)'), 'rgb(85, 85, 85)');
  });

  it('hwb(90 50% 50% / 0)', () => {
    assert.strictEqual(
      resolve('hwb(90 50% 50% / 0)'),
      'rgba(128, 128, 128, 0)'
    );
  });

  it('hwb(90 50% 50% / 0.2)', () => {
    assert.strictEqual(
      resolve('hwb(90 50% 50% / 0.2)'),
      'rgba(128, 128, 128, 0.2)'
    );
  });

  it('hwb(90 50% 50% / 1)', () => {
    assert.strictEqual(resolve('hwb(90 50% 50% / 1)'), 'rgb(128, 128, 128)');
  });

  it.skip('hwb(calc(110deg + (sign(1em - 10px) * 10deg)) 30% 50% / 50%)', () => {
    assert.strictEqual(
      resolve('hwb(calc(110deg + (sign(1em - 10px) * 10deg)) 30% 50% / 50%)'),
      'rgba(77, 128, 77, 0.5)'
    );
  });

  it.skip('hwb(calc(110 + (sign(1em - 10px) * 10)) 30 50 / 0.5)', () => {
    assert.strictEqual(
      resolve('hwb(calc(110 + (sign(1em - 10px) * 10)) 30 50 / 0.5)'),
      'rgba(77, 128, 77, 0.5)'
    );
  });

  it.skip('hwb(120deg 30% 50% / calc(50% + (sign(1em - 10px) * 10%)))', () => {
    assert.strictEqual(
      resolve('hwb(120deg 30% 50% / calc(50% + (sign(1em - 10px) * 10%)))'),
      'rgba(77, 128, 77, 0.6)'
    );
  });

  it.skip('hwb(120 30 50 / calc(0.75 + (sign(1em - 10px) * 0.1)))', () => {
    assert.strictEqual(
      resolve('hwb(120 30 50 / calc(0.75 + (sign(1em - 10px) * 0.1)))'),
      'rgba(77, 128, 77, 0.85)'
    );
  });

  it.skip('hwb(calc(110deg + (sign(2cqw - 10px) * 10deg)) 30 50 / 51%)', () => {
    assert.strictEqual(
      resolve('hwb(calc(110deg + (sign(2cqw - 10px) * 10deg)) 30 50 / 51%)'),
      'rgba(77, 128, 77, 0.51)'
    );
  });

  it.skip('hwb(calc(110deg + (sign(2cqw - 10px) * 10deg)) 30 50 / 52%)', () => {
    assert.strictEqual(
      resolve('hwb(calc(110deg + (sign(2cqw - 10px) * 10deg)) 30 50 / 52%)'),
      'rgba(94, 128, 77, 0.52)'
    );
  });
});

describe('WPT: color-computed-lab.html', () => {
  it('lab(0 0 0)', () => {
    assert.strictEqual(resolve('lab(0 0 0)'), 'lab(0 0 0)');
  });

  it('lab(0 0 0 / 1)', () => {
    assert.strictEqual(resolve('lab(0 0 0 / 1)'), 'lab(0 0 0)');
  });

  it('lab(0 0 0 / 0.5)', () => {
    assert.strictEqual(resolve('lab(0 0 0 / 0.5)'), 'lab(0 0 0 / 0.5)');
  });

  it('lab(20 0 10/0.5)', () => {
    assert.strictEqual(resolve('lab(20 0 10/0.5)'), 'lab(20 0 10 / 0.5)');
  });

  it('lab(20 0 10/50%)', () => {
    assert.strictEqual(resolve('lab(20 0 10/50%)'), 'lab(20 0 10 / 0.5)');
  });

  it('lab(400 0 10/50%)', () => {
    assert.strictEqual(resolve('lab(400 0 10/50%)'), 'lab(100 0 10 / 0.5)');
  });

  it('lab(50 -160 160)', () => {
    assert.strictEqual(resolve('lab(50 -160 160)'), 'lab(50 -160 160)');
  });

  it('lab(50 -200 200)', () => {
    assert.strictEqual(resolve('lab(50 -200 200)'), 'lab(50 -200 200)');
  });

  it('lab(0 0 0 / -10%)', () => {
    assert.strictEqual(resolve('lab(0 0 0 / -10%)'), 'lab(0 0 0 / 0)');
  });

  it('lab(0 0 0 / 110%)', () => {
    assert.strictEqual(resolve('lab(0 0 0 / 110%)'), 'lab(0 0 0)');
  });

  it('lab(0 0 0 / 300%)', () => {
    assert.strictEqual(resolve('lab(0 0 0 / 300%)'), 'lab(0 0 0)');
  });

  it('lab(-40 0 0)', () => {
    assert.strictEqual(resolve('lab(-40 0 0)'), 'lab(0 0 0)');
  });

  it('lab(50 -20 0)', () => {
    assert.strictEqual(resolve('lab(50 -20 0)'), 'lab(50 -20 0)');
  });

  it('lab(50 0 -20)', () => {
    assert.strictEqual(resolve('lab(50 0 -20)'), 'lab(50 0 -20)');
  });

  it.skip('lab(calc(50 * 3) calc(0.5 - 1) calc(1.5) / calc(-0.5 + 1))', () => {
    assert.strictEqual(
      resolve('lab(calc(50 * 3) calc(0.5 - 1) calc(1.5) / calc(-0.5 + 1))'),
      'lab(100 -0.5 1.5 / 0.5)'
    );
  });

  it.skip('lab(calc(-50 * 3) calc(0.5 + 1) calc(-1.5) / calc(-0.5 * 2))', () => {
    assert.strictEqual(
      resolve('lab(calc(-50 * 3) calc(0.5 + 1) calc(-1.5) / calc(-0.5 * 2))'),
      'lab(0 1.5 -1.5 / 0)'
    );
  });

  it('lab(none none none / none)', () => {
    assert.strictEqual(
      resolve('lab(none none none / none)'),
      'lab(none none none / none)'
    );
  });

  it('lab(none none none)', () => {
    assert.strictEqual(resolve('lab(none none none)'), 'lab(none none none)');
  });

  it('lab(20 none none / none)', () => {
    assert.strictEqual(
      resolve('lab(20 none none / none)'),
      'lab(20 none none / none)'
    );
  });

  it('lab(none none none / 0.5)', () => {
    assert.strictEqual(
      resolve('lab(none none none / 0.5)'),
      'lab(none none none / 0.5)'
    );
  });

  it('lab(0 0 0 / none)', () => {
    assert.strictEqual(resolve('lab(0 0 0 / none)'), 'lab(0 0 0 / none)');
  });

  it.skip('lab(calc(NaN) 0 0)', () => {
    assert.strictEqual(resolve('lab(calc(NaN) 0 0)'), 'lab(0 0 0)');
  });

  it.skip('lab(calc(0 / 0) 0 0)', () => {
    assert.strictEqual(resolve('lab(calc(0 / 0) 0 0)'), 'lab(0 0 0)');
  });

  it('oklab(0 0 0)', () => {
    assert.strictEqual(resolve('oklab(0 0 0)'), 'oklab(0 0 0)');
  });

  it('oklab(0 0 0 / 1)', () => {
    assert.strictEqual(resolve('oklab(0 0 0 / 1)'), 'oklab(0 0 0)');
  });

  it('oklab(0 0 0 / 0.5)', () => {
    assert.strictEqual(resolve('oklab(0 0 0 / 0.5)'), 'oklab(0 0 0 / 0.5)');
  });

  it('oklab(0.2 0 0.1/0.5)', () => {
    assert.strictEqual(
      resolve('oklab(0.2 0 0.1/0.5)'),
      'oklab(0.2 0 0.1 / 0.5)'
    );
  });

  it('oklab(0.2 0 0.1/50%)', () => {
    assert.strictEqual(
      resolve('oklab(0.2 0 0.1/50%)'),
      'oklab(0.2 0 0.1 / 0.5)'
    );
  });

  it('oklab(4 0 0.1/50%)', () => {
    assert.strictEqual(resolve('oklab(4 0 0.1/50%)'), 'oklab(1 0 0.1 / 0.5)');
  });

  it('oklab(0.5 -1.6 1.6)', () => {
    assert.strictEqual(resolve('oklab(0.5 -1.6 1.6)'), 'oklab(0.5 -1.6 1.6)');
  });

  it('oklab(0.5 -2 2)', () => {
    assert.strictEqual(resolve('oklab(0.5 -2 2)'), 'oklab(0.5 -2 2)');
  });

  it('oklab(0 0 0 / -10%)', () => {
    assert.strictEqual(resolve('oklab(0 0 0 / -10%)'), 'oklab(0 0 0 / 0)');
  });

  it('oklab(0 0 0 / 110%)', () => {
    assert.strictEqual(resolve('oklab(0 0 0 / 110%)'), 'oklab(0 0 0)');
  });

  it('oklab(0 0 0 / 300%)', () => {
    assert.strictEqual(resolve('oklab(0 0 0 / 300%)'), 'oklab(0 0 0)');
  });

  it('oklab(-0.4 0 0)', () => {
    assert.strictEqual(resolve('oklab(-0.4 0 0)'), 'oklab(0 0 0)');
  });

  it('oklab(0.5 -0.2 0)', () => {
    assert.strictEqual(resolve('oklab(0.5 -0.2 0)'), 'oklab(0.5 -0.2 0)');
  });

  it('oklab(0.5 0 -0.2)', () => {
    assert.strictEqual(resolve('oklab(0.5 0 -0.2)'), 'oklab(0.5 0 -0.2)');
  });

  it.skip('oklab(calc(0.5 * 3) calc(0.5 - 1) calc(1.5) / calc(-0.5 + 1))', () => {
    assert.strictEqual(
      resolve('oklab(calc(0.5 * 3) calc(0.5 - 1) calc(1.5) / calc(-0.5 + 1))'),
      'oklab(1 -0.5 1.5 / 0.5)'
    );
  });

  it.skip('oklab(calc(-0.5 * 3) calc(0.5 + 1) calc(-1.5) / calc(-0.5 * 2))', () => {
    assert.strictEqual(
      resolve(
        'oklab(calc(-0.5 * 3) calc(0.5 + 1) calc(-1.5) / calc(-0.5 * 2))'
      ),
      'oklab(0 1.5 -1.5 / 0)'
    );
  });

  it('oklab(none none none / none)', () => {
    assert.strictEqual(
      resolve('oklab(none none none / none)'),
      'oklab(none none none / none)'
    );
  });

  it('oklab(none none none)', () => {
    assert.strictEqual(
      resolve('oklab(none none none)'),
      'oklab(none none none)'
    );
  });

  it('oklab(0.2 none none / none)', () => {
    assert.strictEqual(
      resolve('oklab(0.2 none none / none)'),
      'oklab(0.2 none none / none)'
    );
  });

  it('oklab(none none none / 0.5)', () => {
    assert.strictEqual(
      resolve('oklab(none none none / 0.5)'),
      'oklab(none none none / 0.5)'
    );
  });

  it('oklab(0 0 0 / none)', () => {
    assert.strictEqual(resolve('oklab(0 0 0 / none)'), 'oklab(0 0 0 / none)');
  });

  it('lab(20% -50% 90%/0.5)', () => {
    assert.strictEqual(
      resolve('lab(20% -50% 90%/0.5)'),
      'lab(20 -62.5 112.5 / 0.5)'
    );
  });

  it('oklab(20% 70% -80%/0.5)', () => {
    assert.strictEqual(
      resolve('oklab(20% 70% -80%/0.5)'),
      'oklab(0.2 0.28 -0.32 / 0.5)'
    );
  });

  it.skip('oklab(calc(NaN) 0 0)', () => {
    assert.strictEqual(resolve('oklab(calc(NaN) 0 0)'), 'oklab(0 0 0)');
  });

  it.skip('oklab(calc(0 / 0) 0 0)', () => {
    assert.strictEqual(resolve('oklab(calc(0 / 0) 0 0)'), 'oklab(0 0 0)');
  });

  it('lch(0 0 0deg)', () => {
    assert.strictEqual(resolve('lch(0 0 0deg)'), 'lch(0 0 0)');
  });

  it('lch(0 0 0deg / 1)', () => {
    assert.strictEqual(resolve('lch(0 0 0deg / 1)'), 'lch(0 0 0)');
  });

  it('lch(0 0 0deg / 0.5)', () => {
    assert.strictEqual(resolve('lch(0 0 0deg / 0.5)'), 'lch(0 0 0 / 0.5)');
  });

  it('lch(100 230 0deg / 0.5)', () => {
    assert.strictEqual(
      resolve('lch(100 230 0deg / 0.5)'),
      'lch(100 230 0 / 0.5)'
    );
  });

  it('lch(20 50 20deg/0.5)', () => {
    assert.strictEqual(resolve('lch(20 50 20deg/0.5)'), 'lch(20 50 20 / 0.5)');
  });

  it('lch(20 50 20deg/50%)', () => {
    assert.strictEqual(resolve('lch(20 50 20deg/50%)'), 'lch(20 50 20 / 0.5)');
  });

  it('lch(10 20 20deg / -10%)', () => {
    assert.strictEqual(resolve('lch(10 20 20deg / -10%)'), 'lch(10 20 20 / 0)');
  });

  it('lch(10 20 20deg / 110%)', () => {
    assert.strictEqual(resolve('lch(10 20 20deg / 110%)'), 'lch(10 20 20)');
  });

  it('lch(10 20 1.28rad)', () => {
    assert.strictEqual(resolve('lch(10 20 1.28rad)'), 'lch(10 20 73.3386)');
  });

  it('lch(10 20 380deg)', () => {
    assert.strictEqual(resolve('lch(10 20 380deg)'), 'lch(10 20 20)');
  });

  it('lch(10 20 -340deg)', () => {
    assert.strictEqual(resolve('lch(10 20 -340deg)'), 'lch(10 20 20)');
  });

  it('lch(10 20 740deg)', () => {
    assert.strictEqual(resolve('lch(10 20 740deg)'), 'lch(10 20 20)');
  });

  it('lch(10 20 -700deg)', () => {
    assert.strictEqual(resolve('lch(10 20 -700deg)'), 'lch(10 20 20)');
  });

  it('lch(-40 0 0)', () => {
    assert.strictEqual(resolve('lch(-40 0 0)'), 'lch(0 0 0)');
  });

  it('lch(20 -20 0)', () => {
    assert.strictEqual(resolve('lch(20 -20 0)'), 'lch(20 0 0)');
  });

  it('lch(0 0 0 / 0.5)', () => {
    assert.strictEqual(resolve('lch(0 0 0 / 0.5)'), 'lch(0 0 0 / 0.5)');
  });

  it('lch(10 20 20 / 110%)', () => {
    assert.strictEqual(resolve('lch(10 20 20 / 110%)'), 'lch(10 20 20)');
  });

  it('lch(10 20 -700)', () => {
    assert.strictEqual(resolve('lch(10 20 -700)'), 'lch(10 20 20)');
  });

  it.skip('lch(calc(50 * 3) calc(0.5 - 1) calc(20deg * 2) / calc(-0.5 + 1))', () => {
    assert.strictEqual(
      resolve(
        'lch(calc(50 * 3) calc(0.5 - 1) calc(20deg * 2) / calc(-0.5 + 1))'
      ),
      'lch(100 0 40 / 0.5)'
    );
  });

  it.skip('lch(calc(-50 * 3) calc(0.5 + 1) calc(-20deg * 2) / calc(-0.5 * 2))', () => {
    assert.strictEqual(
      resolve(
        'lch(calc(-50 * 3) calc(0.5 + 1) calc(-20deg * 2) / calc(-0.5 * 2))'
      ),
      'lch(0 1.5 320 / 0)'
    );
  });

  it('lch(none none none / none)', () => {
    assert.strictEqual(
      resolve('lch(none none none / none)'),
      'lch(none none none / none)'
    );
  });

  it('lch(none none none)', () => {
    assert.strictEqual(resolve('lch(none none none)'), 'lch(none none none)');
  });

  it('lch(20 none none / none)', () => {
    assert.strictEqual(
      resolve('lch(20 none none / none)'),
      'lch(20 none none / none)'
    );
  });

  it('lch(none none none / 0.5)', () => {
    assert.strictEqual(
      resolve('lch(none none none / 0.5)'),
      'lch(none none none / 0.5)'
    );
  });

  it('lch(0 0 0 / none)', () => {
    assert.strictEqual(resolve('lch(0 0 0 / none)'), 'lch(0 0 0 / none)');
  });

  it.skip('lch(calc(infinity) 0 0)', () => {
    assert.strictEqual(resolve('lch(calc(infinity) 0 0)'), 'lch(100 0 0)');
  });

  it.skip('lch(calc(-infinity) 0 0)', () => {
    assert.strictEqual(resolve('lch(calc(-infinity) 0 0)'), 'lch(0 0 0)');
  });

  it.skip('lch(50 calc(infinity) 0)', () => {
    assert.strictEqual(
      resolve('lch(50 calc(infinity) 0)'),
      'lch(50 calc(infinity) 0)'
    );
  });

  it.skip('lch(50 calc(-infinity) 0)', () => {
    assert.strictEqual(resolve('lch(50 calc(-infinity) 0)'), 'lch(50 0 0)');
  });

  it.skip('lch(50 10 calc(infinity))', () => {
    assert.strictEqual(resolve('lch(50 10 calc(infinity))'), 'lch(50 10 0)');
  });

  it.skip('lch(50 10 calc(-infinity))', () => {
    assert.strictEqual(resolve('lch(50 10 calc(-infinity))'), 'lch(50 10 0)');
  });

  it.skip('lch(calc(NaN) 0 0)', () => {
    assert.strictEqual(resolve('lch(calc(NaN) 0 0)'), 'lch(0 0 0)');
  });

  it.skip('lch(calc(0 / 0) 0 0)', () => {
    assert.strictEqual(resolve('lch(calc(0 / 0) 0 0)'), 'lch(0 0 0)');
  });

  it.skip('lch(50 10 calc(0 / 0))', () => {
    assert.strictEqual(resolve('lch(50 10 calc(0 / 0))'), 'lch(50 10 0)');
  });

  it.skip('lch(50 10 calc(NaN))', () => {
    assert.strictEqual(resolve('lch(50 10 calc(NaN))'), 'lch(50 10 0)');
  });

  it('oklch(0 0 0deg)', () => {
    assert.strictEqual(resolve('oklch(0 0 0deg)'), 'oklch(0 0 0)');
  });

  it('oklch(0 0 0deg / 1)', () => {
    assert.strictEqual(resolve('oklch(0 0 0deg / 1)'), 'oklch(0 0 0)');
  });

  it('oklch(0 0 0deg / 0.5)', () => {
    assert.strictEqual(resolve('oklch(0 0 0deg / 0.5)'), 'oklch(0 0 0 / 0.5)');
  });

  it('oklch(1 2.3 0deg / 0.5)', () => {
    assert.strictEqual(
      resolve('oklch(1 2.3 0deg / 0.5)'),
      'oklch(1 2.3 0 / 0.5)'
    );
  });

  it('oklch(0.2 0.5 20deg/0.5)', () => {
    assert.strictEqual(
      resolve('oklch(0.2 0.5 20deg/0.5)'),
      'oklch(0.2 0.5 20 / 0.5)'
    );
  });

  it('oklch(0.2 0.5 20deg/50%)', () => {
    assert.strictEqual(
      resolve('oklch(0.2 0.5 20deg/50%)'),
      'oklch(0.2 0.5 20 / 0.5)'
    );
  });

  it('oklch(0.1 0.2 20deg / -10%)', () => {
    assert.strictEqual(
      resolve('oklch(0.1 0.2 20deg / -10%)'),
      'oklch(0.1 0.2 20 / 0)'
    );
  });

  it('oklch(0.1 0.2 20deg / 110%)', () => {
    assert.strictEqual(
      resolve('oklch(0.1 0.2 20deg / 110%)'),
      'oklch(0.1 0.2 20)'
    );
  });

  it('oklch(0.1 0.2 1.28rad)', () => {
    assert.strictEqual(
      resolve('oklch(0.1 0.2 1.28rad)'),
      'oklch(0.1 0.2 73.3386)'
    );
  });

  it('oklch(0.1 0.2 380deg)', () => {
    assert.strictEqual(resolve('oklch(0.1 0.2 380deg)'), 'oklch(0.1 0.2 20)');
  });

  it('oklch(0.1 0.2 -340deg)', () => {
    assert.strictEqual(resolve('oklch(0.1 0.2 -340deg)'), 'oklch(0.1 0.2 20)');
  });

  it('oklch(0.1 0.2 740deg)', () => {
    assert.strictEqual(resolve('oklch(0.1 0.2 740deg)'), 'oklch(0.1 0.2 20)');
  });

  it('oklch(0.1 0.2 -700deg)', () => {
    assert.strictEqual(resolve('oklch(0.1 0.2 -700deg)'), 'oklch(0.1 0.2 20)');
  });

  it('oklch(-0.4 0 0)', () => {
    assert.strictEqual(resolve('oklch(-0.4 0 0)'), 'oklch(0 0 0)');
  });

  it('oklch(0.2 -0.2 0)', () => {
    assert.strictEqual(resolve('oklch(0.2 -0.2 0)'), 'oklch(0.2 0 0)');
  });

  it('oklch(0 0 0 / 0.5)', () => {
    assert.strictEqual(resolve('oklch(0 0 0 / 0.5)'), 'oklch(0 0 0 / 0.5)');
  });

  it('oklch(0.1 0.2 20 / 110%)', () => {
    assert.strictEqual(
      resolve('oklch(0.1 0.2 20 / 110%)'),
      'oklch(0.1 0.2 20)'
    );
  });

  it('oklch(0.1 0.2 -700)', () => {
    assert.strictEqual(resolve('oklch(0.1 0.2 -700)'), 'oklch(0.1 0.2 20)');
  });

  it.skip('oklch(calc(0.5 * 3) calc(0.5 - 1) calc(20deg * 2) / calc(-0.5 + 1))', () => {
    assert.strictEqual(
      resolve(
        'oklch(calc(0.5 * 3) calc(0.5 - 1) calc(20deg * 2) / calc(-0.5 + 1))'
      ),
      'oklch(1 0 40 / 0.5)'
    );
  });

  it.skip('oklch(calc(-0.5 * 3) calc(0.5 + 1) calc(-20deg * 2) / calc(-0.5 * 2))', () => {
    assert.strictEqual(
      resolve(
        'oklch(calc(-0.5 * 3) calc(0.5 + 1) calc(-20deg * 2) / calc(-0.5 * 2))'
      ),
      'oklch(0 1.5 320 / 0)'
    );
  });

  it('oklch(none none none / none)', () => {
    assert.strictEqual(
      resolve('oklch(none none none / none)'),
      'oklch(none none none / none)'
    );
  });

  it('oklch(none none none)', () => {
    assert.strictEqual(
      resolve('oklch(none none none)'),
      'oklch(none none none)'
    );
  });

  it('oklch(0.2 none none / none)', () => {
    assert.strictEqual(
      resolve('oklch(0.2 none none / none)'),
      'oklch(0.2 none none / none)'
    );
  });

  it('oklch(none none none / 0.5)', () => {
    assert.strictEqual(
      resolve('oklch(none none none / 0.5)'),
      'oklch(none none none / 0.5)'
    );
  });

  it('oklch(0 0 0 / none)', () => {
    assert.strictEqual(resolve('oklch(0 0 0 / none)'), 'oklch(0 0 0 / none)');
  });

  it('lch(20% 80% 10/0.5)', () => {
    assert.strictEqual(resolve('lch(20% 80% 10/0.5)'), 'lch(20 120 10 / 0.5)');
  });

  it('oklch(20% 60% 10/0.5)', () => {
    assert.strictEqual(
      resolve('oklch(20% 60% 10/0.5)'),
      'oklch(0.2 0.24 10 / 0.5)'
    );
  });

  it.skip('oklch(calc(infinity) 0 0)', () => {
    assert.strictEqual(resolve('oklch(calc(infinity) 0 0)'), 'oklch(1 0 0)');
  });

  it.skip('oklch(calc(-infinity) 0 0)', () => {
    assert.strictEqual(resolve('oklch(calc(-infinity) 0 0)'), 'oklch(0 0 0)');
  });

  it.skip('oklch(0.5 calc(infinity) 0)', () => {
    assert.strictEqual(
      resolve('oklch(0.5 calc(infinity) 0)'),
      'oklch(0.5 calc(infinity) 0)'
    );
  });

  it.skip('oklch(0.5 calc(-infinity) 0)', () => {
    assert.strictEqual(
      resolve('oklch(0.5 calc(-infinity) 0)'),
      'oklch(0.5 0 0)'
    );
  });

  it.skip('oklch(0.5 0.1 calc(infinity))', () => {
    assert.strictEqual(
      resolve('oklch(0.5 0.1 calc(infinity))'),
      'oklch(0.5 0.1 0)'
    );
  });

  it.skip('oklch(0.5 0.1 calc(-infinity))', () => {
    assert.strictEqual(
      resolve('oklch(0.5 0.1 calc(-infinity))'),
      'oklch(0.5 0.1 0)'
    );
  });

  it.skip('oklch(calc(NaN) 0 0)', () => {
    assert.strictEqual(resolve('oklch(calc(NaN) 0 0)'), 'oklch(0 0 0)');
  });

  it.skip('oklch(calc(0 / 0) 0 0)', () => {
    assert.strictEqual(resolve('oklch(calc(0 / 0) 0 0)'), 'oklch(0 0 0)');
  });

  it.skip('oklch(0.5 0.1 calc(0 / 0))', () => {
    assert.strictEqual(
      resolve('oklch(0.5 0.1 calc(0 / 0))'),
      'oklch(0.5 0.1 0)'
    );
  });

  it.skip('oklch(0.5 0.1 calc(NaN))', () => {
    assert.strictEqual(resolve('oklch(0.5 0.1 calc(NaN))'), 'oklch(0.5 0.1 0)');
  });

  it.skip('lab(calc(50 + (sign(1em - 10px) * 10)) 30 50 / 50%)', () => {
    assert.strictEqual(
      resolve('lab(calc(50 + (sign(1em - 10px) * 10)) 30 50 / 50%)'),
      'lab(60 30 50 / 0.5)'
    );
  });

  it.skip('oklab(calc(0.5 + (sign(1em - 10px) * 0.1)) 0.3 0.5 / 50%)', () => {
    assert.strictEqual(
      resolve('oklab(calc(0.5 + (sign(1em - 10px) * 0.1)) 0.3 0.5 / 50%)'),
      'oklab(0.6 0.3 0.5 / 0.5)'
    );
  });

  it.skip('lab(60 30 50 / calc(50% + (sign(1em - 10px) * 10%)))', () => {
    assert.strictEqual(
      resolve('lab(60 30 50 / calc(50% + (sign(1em - 10px) * 10%)))'),
      'lab(60 30 50 / 0.6)'
    );
  });

  it.skip('oklab(0.6 0.3 0.5 / calc(50% + (sign(1em - 10px) * 10%)))', () => {
    assert.strictEqual(
      resolve('oklab(0.6 0.3 0.5 / calc(50% + (sign(1em - 10px) * 10%)))'),
      'oklab(0.6 0.3 0.5 / 0.6)'
    );
  });

  it.skip('lch(calc(50 + (sign(1em - 10px) * 10)) 30 50deg / 50%)', () => {
    assert.strictEqual(
      resolve('lch(calc(50 + (sign(1em - 10px) * 10)) 30 50deg / 50%)'),
      'lch(60 30 50 / 0.5)'
    );
  });

  it.skip('oklch(calc(0.5 + (sign(1em - 10px) * 0.1)) 0.3 50deg / 50%)', () => {
    assert.strictEqual(
      resolve('oklch(calc(0.5 + (sign(1em - 10px) * 0.1)) 0.3 50deg / 50%)'),
      'oklch(0.6 0.3 50 / 0.5)'
    );
  });

  it.skip('lch(60 30 50deg / calc(50% + (sign(1em - 10px) * 10%)))', () => {
    assert.strictEqual(
      resolve('lch(60 30 50deg / calc(50% + (sign(1em - 10px) * 10%)))'),
      'lch(60 30 50 / 0.6)'
    );
  });

  it.skip('oklch(0.6 0.3 50deg / calc(50% + (sign(1em - 10px) * 10%)))', () => {
    assert.strictEqual(
      resolve('oklch(0.6 0.3 50deg / calc(50% + (sign(1em - 10px) * 10%)))'),
      'oklch(0.6 0.3 50 / 0.6)'
    );
  });

  it.skip('lab(calc(50 + (sign(2cqw - 10px) * 10)) 30 50 / 0.51)', () => {
    assert.strictEqual(
      resolve('lab(calc(50 + (sign(2cqw - 10px) * 10)) 30 50 / 0.51)'),
      'lab(60 30 50 / 0.51)'
    );
  });

  it.skip('oklab(calc(0.5 + (sign(2cqw - 10px) * 0.1)) 0.3 0.5 / 0.51)', () => {
    assert.strictEqual(
      resolve('oklab(calc(0.5 + (sign(2cqw - 10px) * 0.1)) 0.3 0.5 / 0.51)'),
      'oklab(0.6 0.3 0.5 / 0.51)'
    );
  });

  it.skip('lch(calc(50 + (sign(2cqw - 10px) * 10)) 30 50 / 0.51)', () => {
    assert.strictEqual(
      resolve('lch(calc(50 + (sign(2cqw - 10px) * 10)) 30 50 / 0.51)'),
      'lch(60 30 50 / 0.51)'
    );
  });

  it.skip('oklch(calc(0.5 + (sign(2cqw - 10px) * 0.1)) 0.3 50 / 0.51)', () => {
    assert.strictEqual(
      resolve('oklch(calc(0.5 + (sign(2cqw - 10px) * 0.1)) 0.3 50 / 0.51)'),
      'oklch(0.6 0.3 50 / 0.51)'
    );
  });

  it.skip('lab(calc(50 + (sign(2cqw - 10px) * 10)) 30 50 / 0.52)', () => {
    assert.strictEqual(
      resolve('lab(calc(50 + (sign(2cqw - 10px) * 10)) 30 50 / 0.52)'),
      'lab(40 30 50 / 0.52)'
    );
  });

  it.skip('oklab(calc(0.5 + (sign(2cqw - 10px) * 0.1)) 0.3 0.5 / 0.52)', () => {
    assert.strictEqual(
      resolve('oklab(calc(0.5 + (sign(2cqw - 10px) * 0.1)) 0.3 0.5 / 0.52)'),
      'oklab(0.4 0.3 0.5 / 0.52)'
    );
  });

  it.skip('lch(calc(50 + (sign(2cqw - 10px) * 10)) 30 50 / 0.52)', () => {
    assert.strictEqual(
      resolve('lch(calc(50 + (sign(2cqw - 10px) * 10)) 30 50 / 0.52)'),
      'lch(40 30 50 / 0.52)'
    );
  });

  it.skip('oklch(calc(0.5 + (sign(2cqw - 10px) * 0.1)) 0.3 50 / 0.52)', () => {
    assert.strictEqual(
      resolve('oklch(calc(0.5 + (sign(2cqw - 10px) * 0.1)) 0.3 50 / 0.52)'),
      'oklch(0.4 0.3 50 / 0.52)'
    );
  });
});

describe('WPT: color-computed-named-color.html', () => {
  it('/**/transparent', () => {
    assert.strictEqual(resolve('/**/transparent'), 'rgba(0, 0, 0, 0)');
  });

  it('transparent', () => {
    assert.strictEqual(resolve('transparent'), 'rgba(0, 0, 0, 0)');
  });

  it(' transparent\n', () => {
    assert.strictEqual(resolve(' transparent\n'), 'rgba(0, 0, 0, 0)');
  });

  it('TransParent', () => {
    assert.strictEqual(resolve('TransParent'), 'rgba(0, 0, 0, 0)');
  });

  it('black', () => {
    assert.strictEqual(resolve('black'), 'rgb(0, 0, 0)');
  });

  it('white', () => {
    assert.strictEqual(resolve('white'), 'rgb(255, 255, 255)');
  });

  it('fuchsia', () => {
    assert.strictEqual(resolve('fuchsia'), 'rgb(255, 0, 255)');
  });

  it('cyan', () => {
    assert.strictEqual(resolve('cyan'), 'rgb(0, 255, 255)');
  });

  it('CyAn', () => {
    assert.strictEqual(resolve('CyAn'), 'rgb(0, 255, 255)');
  });

  it('transparent', () => {
    assert.strictEqual(resolve('transparent'), 'rgba(0, 0, 0, 0)');
  });

  it('TRANSPARENT', () => {
    assert.strictEqual(resolve('TRANSPARENT'), 'rgba(0, 0, 0, 0)');
  });

  it('transparent', () => {
    assert.strictEqual(resolve('transparent'), 'rgba(0, 0, 0, 0)');
  });

  it('aliceblue', () => {
    assert.strictEqual(resolve('aliceblue'), 'rgb(240, 248, 255)');
  });

  it('ALICEBLUE', () => {
    assert.strictEqual(resolve('ALICEBLUE'), 'rgb(240, 248, 255)');
  });

  it('aliceblue', () => {
    assert.strictEqual(resolve('aliceblue'), 'rgb(240, 248, 255)');
  });

  it('antiquewhite', () => {
    assert.strictEqual(resolve('antiquewhite'), 'rgb(250, 235, 215)');
  });

  it('ANTIQUEWHITE', () => {
    assert.strictEqual(resolve('ANTIQUEWHITE'), 'rgb(250, 235, 215)');
  });

  it('antiquewhite', () => {
    assert.strictEqual(resolve('antiquewhite'), 'rgb(250, 235, 215)');
  });

  it('aqua', () => {
    assert.strictEqual(resolve('aqua'), 'rgb(0, 255, 255)');
  });

  it('AQUA', () => {
    assert.strictEqual(resolve('AQUA'), 'rgb(0, 255, 255)');
  });

  it('aqua', () => {
    assert.strictEqual(resolve('aqua'), 'rgb(0, 255, 255)');
  });

  it('aquamarine', () => {
    assert.strictEqual(resolve('aquamarine'), 'rgb(127, 255, 212)');
  });

  it('AQUAMARINE', () => {
    assert.strictEqual(resolve('AQUAMARINE'), 'rgb(127, 255, 212)');
  });

  it('aquamarine', () => {
    assert.strictEqual(resolve('aquamarine'), 'rgb(127, 255, 212)');
  });

  it('azure', () => {
    assert.strictEqual(resolve('azure'), 'rgb(240, 255, 255)');
  });

  it('AZURE', () => {
    assert.strictEqual(resolve('AZURE'), 'rgb(240, 255, 255)');
  });

  it('azure', () => {
    assert.strictEqual(resolve('azure'), 'rgb(240, 255, 255)');
  });

  it('beige', () => {
    assert.strictEqual(resolve('beige'), 'rgb(245, 245, 220)');
  });

  it('BEIGE', () => {
    assert.strictEqual(resolve('BEIGE'), 'rgb(245, 245, 220)');
  });

  it('beige', () => {
    assert.strictEqual(resolve('beige'), 'rgb(245, 245, 220)');
  });

  it('bisque', () => {
    assert.strictEqual(resolve('bisque'), 'rgb(255, 228, 196)');
  });

  it('BISQUE', () => {
    assert.strictEqual(resolve('BISQUE'), 'rgb(255, 228, 196)');
  });

  it('bisque', () => {
    assert.strictEqual(resolve('bisque'), 'rgb(255, 228, 196)');
  });

  it('black', () => {
    assert.strictEqual(resolve('black'), 'rgb(0, 0, 0)');
  });

  it('BLACK', () => {
    assert.strictEqual(resolve('BLACK'), 'rgb(0, 0, 0)');
  });

  it('black', () => {
    assert.strictEqual(resolve('black'), 'rgb(0, 0, 0)');
  });

  it('blanchedalmond', () => {
    assert.strictEqual(resolve('blanchedalmond'), 'rgb(255, 235, 205)');
  });

  it('BLANCHEDALMOND', () => {
    assert.strictEqual(resolve('BLANCHEDALMOND'), 'rgb(255, 235, 205)');
  });

  it('blanchedalmond', () => {
    assert.strictEqual(resolve('blanchedalmond'), 'rgb(255, 235, 205)');
  });

  it('blue', () => {
    assert.strictEqual(resolve('blue'), 'rgb(0, 0, 255)');
  });

  it('BLUE', () => {
    assert.strictEqual(resolve('BLUE'), 'rgb(0, 0, 255)');
  });

  it('blue', () => {
    assert.strictEqual(resolve('blue'), 'rgb(0, 0, 255)');
  });

  it('blueviolet', () => {
    assert.strictEqual(resolve('blueviolet'), 'rgb(138, 43, 226)');
  });

  it('BLUEVIOLET', () => {
    assert.strictEqual(resolve('BLUEVIOLET'), 'rgb(138, 43, 226)');
  });

  it('blueviolet', () => {
    assert.strictEqual(resolve('blueviolet'), 'rgb(138, 43, 226)');
  });

  it('brown', () => {
    assert.strictEqual(resolve('brown'), 'rgb(165, 42, 42)');
  });

  it('BROWN', () => {
    assert.strictEqual(resolve('BROWN'), 'rgb(165, 42, 42)');
  });

  it('brown', () => {
    assert.strictEqual(resolve('brown'), 'rgb(165, 42, 42)');
  });

  it('burlywood', () => {
    assert.strictEqual(resolve('burlywood'), 'rgb(222, 184, 135)');
  });

  it('BURLYWOOD', () => {
    assert.strictEqual(resolve('BURLYWOOD'), 'rgb(222, 184, 135)');
  });

  it('burlywood', () => {
    assert.strictEqual(resolve('burlywood'), 'rgb(222, 184, 135)');
  });

  it('cadetblue', () => {
    assert.strictEqual(resolve('cadetblue'), 'rgb(95, 158, 160)');
  });

  it('CADETBLUE', () => {
    assert.strictEqual(resolve('CADETBLUE'), 'rgb(95, 158, 160)');
  });

  it('cadetblue', () => {
    assert.strictEqual(resolve('cadetblue'), 'rgb(95, 158, 160)');
  });

  it('chartreuse', () => {
    assert.strictEqual(resolve('chartreuse'), 'rgb(127, 255, 0)');
  });

  it('CHARTREUSE', () => {
    assert.strictEqual(resolve('CHARTREUSE'), 'rgb(127, 255, 0)');
  });

  it('chartreuse', () => {
    assert.strictEqual(resolve('chartreuse'), 'rgb(127, 255, 0)');
  });

  it('chocolate', () => {
    assert.strictEqual(resolve('chocolate'), 'rgb(210, 105, 30)');
  });

  it('CHOCOLATE', () => {
    assert.strictEqual(resolve('CHOCOLATE'), 'rgb(210, 105, 30)');
  });

  it('chocolate', () => {
    assert.strictEqual(resolve('chocolate'), 'rgb(210, 105, 30)');
  });

  it('coral', () => {
    assert.strictEqual(resolve('coral'), 'rgb(255, 127, 80)');
  });

  it('CORAL', () => {
    assert.strictEqual(resolve('CORAL'), 'rgb(255, 127, 80)');
  });

  it('coral', () => {
    assert.strictEqual(resolve('coral'), 'rgb(255, 127, 80)');
  });

  it('cornflowerblue', () => {
    assert.strictEqual(resolve('cornflowerblue'), 'rgb(100, 149, 237)');
  });

  it('CORNFLOWERBLUE', () => {
    assert.strictEqual(resolve('CORNFLOWERBLUE'), 'rgb(100, 149, 237)');
  });

  it('cornflowerblue', () => {
    assert.strictEqual(resolve('cornflowerblue'), 'rgb(100, 149, 237)');
  });

  it('cornsilk', () => {
    assert.strictEqual(resolve('cornsilk'), 'rgb(255, 248, 220)');
  });

  it('CORNSILK', () => {
    assert.strictEqual(resolve('CORNSILK'), 'rgb(255, 248, 220)');
  });

  it('cornsilk', () => {
    assert.strictEqual(resolve('cornsilk'), 'rgb(255, 248, 220)');
  });

  it('crimson', () => {
    assert.strictEqual(resolve('crimson'), 'rgb(220, 20, 60)');
  });

  it('CRIMSON', () => {
    assert.strictEqual(resolve('CRIMSON'), 'rgb(220, 20, 60)');
  });

  it('crimson', () => {
    assert.strictEqual(resolve('crimson'), 'rgb(220, 20, 60)');
  });

  it('cyan', () => {
    assert.strictEqual(resolve('cyan'), 'rgb(0, 255, 255)');
  });

  it('CYAN', () => {
    assert.strictEqual(resolve('CYAN'), 'rgb(0, 255, 255)');
  });

  it('cyan', () => {
    assert.strictEqual(resolve('cyan'), 'rgb(0, 255, 255)');
  });

  it('darkblue', () => {
    assert.strictEqual(resolve('darkblue'), 'rgb(0, 0, 139)');
  });

  it('DARKBLUE', () => {
    assert.strictEqual(resolve('DARKBLUE'), 'rgb(0, 0, 139)');
  });

  it('darkblue', () => {
    assert.strictEqual(resolve('darkblue'), 'rgb(0, 0, 139)');
  });

  it('darkcyan', () => {
    assert.strictEqual(resolve('darkcyan'), 'rgb(0, 139, 139)');
  });

  it('DARKCYAN', () => {
    assert.strictEqual(resolve('DARKCYAN'), 'rgb(0, 139, 139)');
  });

  it('darkcyan', () => {
    assert.strictEqual(resolve('darkcyan'), 'rgb(0, 139, 139)');
  });

  it('darkgoldenrod', () => {
    assert.strictEqual(resolve('darkgoldenrod'), 'rgb(184, 134, 11)');
  });

  it('DARKGOLDENROD', () => {
    assert.strictEqual(resolve('DARKGOLDENROD'), 'rgb(184, 134, 11)');
  });

  it('darkgoldenrod', () => {
    assert.strictEqual(resolve('darkgoldenrod'), 'rgb(184, 134, 11)');
  });

  it('darkgray', () => {
    assert.strictEqual(resolve('darkgray'), 'rgb(169, 169, 169)');
  });

  it('DARKGRAY', () => {
    assert.strictEqual(resolve('DARKGRAY'), 'rgb(169, 169, 169)');
  });

  it('darkgray', () => {
    assert.strictEqual(resolve('darkgray'), 'rgb(169, 169, 169)');
  });

  it('darkgreen', () => {
    assert.strictEqual(resolve('darkgreen'), 'rgb(0, 100, 0)');
  });

  it('DARKGREEN', () => {
    assert.strictEqual(resolve('DARKGREEN'), 'rgb(0, 100, 0)');
  });

  it('darkgreen', () => {
    assert.strictEqual(resolve('darkgreen'), 'rgb(0, 100, 0)');
  });

  it('darkgrey', () => {
    assert.strictEqual(resolve('darkgrey'), 'rgb(169, 169, 169)');
  });

  it('DARKGREY', () => {
    assert.strictEqual(resolve('DARKGREY'), 'rgb(169, 169, 169)');
  });

  it('darkgrey', () => {
    assert.strictEqual(resolve('darkgrey'), 'rgb(169, 169, 169)');
  });

  it('darkkhaki', () => {
    assert.strictEqual(resolve('darkkhaki'), 'rgb(189, 183, 107)');
  });

  it('DARKKHAKI', () => {
    assert.strictEqual(resolve('DARKKHAKI'), 'rgb(189, 183, 107)');
  });

  it('darkkhaki', () => {
    assert.strictEqual(resolve('darkkhaki'), 'rgb(189, 183, 107)');
  });

  it('darkmagenta', () => {
    assert.strictEqual(resolve('darkmagenta'), 'rgb(139, 0, 139)');
  });

  it('DARKMAGENTA', () => {
    assert.strictEqual(resolve('DARKMAGENTA'), 'rgb(139, 0, 139)');
  });

  it('darkmagenta', () => {
    assert.strictEqual(resolve('darkmagenta'), 'rgb(139, 0, 139)');
  });

  it('darkolivegreen', () => {
    assert.strictEqual(resolve('darkolivegreen'), 'rgb(85, 107, 47)');
  });

  it('DARKOLIVEGREEN', () => {
    assert.strictEqual(resolve('DARKOLIVEGREEN'), 'rgb(85, 107, 47)');
  });

  it('darkolivegreen', () => {
    assert.strictEqual(resolve('darkolivegreen'), 'rgb(85, 107, 47)');
  });

  it('darkorange', () => {
    assert.strictEqual(resolve('darkorange'), 'rgb(255, 140, 0)');
  });

  it('DARKORANGE', () => {
    assert.strictEqual(resolve('DARKORANGE'), 'rgb(255, 140, 0)');
  });

  it('darkorange', () => {
    assert.strictEqual(resolve('darkorange'), 'rgb(255, 140, 0)');
  });

  it('darkorchid', () => {
    assert.strictEqual(resolve('darkorchid'), 'rgb(153, 50, 204)');
  });

  it('DARKORCHID', () => {
    assert.strictEqual(resolve('DARKORCHID'), 'rgb(153, 50, 204)');
  });

  it('darkorchid', () => {
    assert.strictEqual(resolve('darkorchid'), 'rgb(153, 50, 204)');
  });

  it('darkred', () => {
    assert.strictEqual(resolve('darkred'), 'rgb(139, 0, 0)');
  });

  it('DARKRED', () => {
    assert.strictEqual(resolve('DARKRED'), 'rgb(139, 0, 0)');
  });

  it('darkred', () => {
    assert.strictEqual(resolve('darkred'), 'rgb(139, 0, 0)');
  });

  it('darksalmon', () => {
    assert.strictEqual(resolve('darksalmon'), 'rgb(233, 150, 122)');
  });

  it('DARKSALMON', () => {
    assert.strictEqual(resolve('DARKSALMON'), 'rgb(233, 150, 122)');
  });

  it('darksalmon', () => {
    assert.strictEqual(resolve('darksalmon'), 'rgb(233, 150, 122)');
  });

  it('darkseagreen', () => {
    assert.strictEqual(resolve('darkseagreen'), 'rgb(143, 188, 143)');
  });

  it('DARKSEAGREEN', () => {
    assert.strictEqual(resolve('DARKSEAGREEN'), 'rgb(143, 188, 143)');
  });

  it('darkseagreen', () => {
    assert.strictEqual(resolve('darkseagreen'), 'rgb(143, 188, 143)');
  });

  it('darkslateblue', () => {
    assert.strictEqual(resolve('darkslateblue'), 'rgb(72, 61, 139)');
  });

  it('DARKSLATEBLUE', () => {
    assert.strictEqual(resolve('DARKSLATEBLUE'), 'rgb(72, 61, 139)');
  });

  it('darkslateblue', () => {
    assert.strictEqual(resolve('darkslateblue'), 'rgb(72, 61, 139)');
  });

  it('darkslategray', () => {
    assert.strictEqual(resolve('darkslategray'), 'rgb(47, 79, 79)');
  });

  it('DARKSLATEGRAY', () => {
    assert.strictEqual(resolve('DARKSLATEGRAY'), 'rgb(47, 79, 79)');
  });

  it('darkslategray', () => {
    assert.strictEqual(resolve('darkslategray'), 'rgb(47, 79, 79)');
  });

  it('darkslategrey', () => {
    assert.strictEqual(resolve('darkslategrey'), 'rgb(47, 79, 79)');
  });

  it('DARKSLATEGREY', () => {
    assert.strictEqual(resolve('DARKSLATEGREY'), 'rgb(47, 79, 79)');
  });

  it('darkslategrey', () => {
    assert.strictEqual(resolve('darkslategrey'), 'rgb(47, 79, 79)');
  });

  it('darkturquoise', () => {
    assert.strictEqual(resolve('darkturquoise'), 'rgb(0, 206, 209)');
  });

  it('DARKTURQUOISE', () => {
    assert.strictEqual(resolve('DARKTURQUOISE'), 'rgb(0, 206, 209)');
  });

  it('darkturquoise', () => {
    assert.strictEqual(resolve('darkturquoise'), 'rgb(0, 206, 209)');
  });

  it('darkviolet', () => {
    assert.strictEqual(resolve('darkviolet'), 'rgb(148, 0, 211)');
  });

  it('DARKVIOLET', () => {
    assert.strictEqual(resolve('DARKVIOLET'), 'rgb(148, 0, 211)');
  });

  it('darkviolet', () => {
    assert.strictEqual(resolve('darkviolet'), 'rgb(148, 0, 211)');
  });

  it('deeppink', () => {
    assert.strictEqual(resolve('deeppink'), 'rgb(255, 20, 147)');
  });

  it('DEEPPINK', () => {
    assert.strictEqual(resolve('DEEPPINK'), 'rgb(255, 20, 147)');
  });

  it('deeppink', () => {
    assert.strictEqual(resolve('deeppink'), 'rgb(255, 20, 147)');
  });

  it('deepskyblue', () => {
    assert.strictEqual(resolve('deepskyblue'), 'rgb(0, 191, 255)');
  });

  it('DEEPSKYBLUE', () => {
    assert.strictEqual(resolve('DEEPSKYBLUE'), 'rgb(0, 191, 255)');
  });

  it('deepskyblue', () => {
    assert.strictEqual(resolve('deepskyblue'), 'rgb(0, 191, 255)');
  });

  it('dimgray', () => {
    assert.strictEqual(resolve('dimgray'), 'rgb(105, 105, 105)');
  });

  it('DIMGRAY', () => {
    assert.strictEqual(resolve('DIMGRAY'), 'rgb(105, 105, 105)');
  });

  it('dimgray', () => {
    assert.strictEqual(resolve('dimgray'), 'rgb(105, 105, 105)');
  });

  it('dimgrey', () => {
    assert.strictEqual(resolve('dimgrey'), 'rgb(105, 105, 105)');
  });

  it('DIMGREY', () => {
    assert.strictEqual(resolve('DIMGREY'), 'rgb(105, 105, 105)');
  });

  it('dimgrey', () => {
    assert.strictEqual(resolve('dimgrey'), 'rgb(105, 105, 105)');
  });

  it('dodgerblue', () => {
    assert.strictEqual(resolve('dodgerblue'), 'rgb(30, 144, 255)');
  });

  it('DODGERBLUE', () => {
    assert.strictEqual(resolve('DODGERBLUE'), 'rgb(30, 144, 255)');
  });

  it('dodgerblue', () => {
    assert.strictEqual(resolve('dodgerblue'), 'rgb(30, 144, 255)');
  });

  it('firebrick', () => {
    assert.strictEqual(resolve('firebrick'), 'rgb(178, 34, 34)');
  });

  it('FIREBRICK', () => {
    assert.strictEqual(resolve('FIREBRICK'), 'rgb(178, 34, 34)');
  });

  it('firebrick', () => {
    assert.strictEqual(resolve('firebrick'), 'rgb(178, 34, 34)');
  });

  it('floralwhite', () => {
    assert.strictEqual(resolve('floralwhite'), 'rgb(255, 250, 240)');
  });

  it('FLORALWHITE', () => {
    assert.strictEqual(resolve('FLORALWHITE'), 'rgb(255, 250, 240)');
  });

  it('floralwhite', () => {
    assert.strictEqual(resolve('floralwhite'), 'rgb(255, 250, 240)');
  });

  it('forestgreen', () => {
    assert.strictEqual(resolve('forestgreen'), 'rgb(34, 139, 34)');
  });

  it('FORESTGREEN', () => {
    assert.strictEqual(resolve('FORESTGREEN'), 'rgb(34, 139, 34)');
  });

  it('forestgreen', () => {
    assert.strictEqual(resolve('forestgreen'), 'rgb(34, 139, 34)');
  });

  it('fuchsia', () => {
    assert.strictEqual(resolve('fuchsia'), 'rgb(255, 0, 255)');
  });

  it('FUCHSIA', () => {
    assert.strictEqual(resolve('FUCHSIA'), 'rgb(255, 0, 255)');
  });

  it('fuchsia', () => {
    assert.strictEqual(resolve('fuchsia'), 'rgb(255, 0, 255)');
  });

  it('gainsboro', () => {
    assert.strictEqual(resolve('gainsboro'), 'rgb(220, 220, 220)');
  });

  it('GAINSBORO', () => {
    assert.strictEqual(resolve('GAINSBORO'), 'rgb(220, 220, 220)');
  });

  it('gainsboro', () => {
    assert.strictEqual(resolve('gainsboro'), 'rgb(220, 220, 220)');
  });

  it('ghostwhite', () => {
    assert.strictEqual(resolve('ghostwhite'), 'rgb(248, 248, 255)');
  });

  it('GHOSTWHITE', () => {
    assert.strictEqual(resolve('GHOSTWHITE'), 'rgb(248, 248, 255)');
  });

  it('ghostwhite', () => {
    assert.strictEqual(resolve('ghostwhite'), 'rgb(248, 248, 255)');
  });

  it('gold', () => {
    assert.strictEqual(resolve('gold'), 'rgb(255, 215, 0)');
  });

  it('GOLD', () => {
    assert.strictEqual(resolve('GOLD'), 'rgb(255, 215, 0)');
  });

  it('gold', () => {
    assert.strictEqual(resolve('gold'), 'rgb(255, 215, 0)');
  });

  it('goldenrod', () => {
    assert.strictEqual(resolve('goldenrod'), 'rgb(218, 165, 32)');
  });

  it('GOLDENROD', () => {
    assert.strictEqual(resolve('GOLDENROD'), 'rgb(218, 165, 32)');
  });

  it('goldenrod', () => {
    assert.strictEqual(resolve('goldenrod'), 'rgb(218, 165, 32)');
  });

  it('gray', () => {
    assert.strictEqual(resolve('gray'), 'rgb(128, 128, 128)');
  });

  it('GRAY', () => {
    assert.strictEqual(resolve('GRAY'), 'rgb(128, 128, 128)');
  });

  it('gray', () => {
    assert.strictEqual(resolve('gray'), 'rgb(128, 128, 128)');
  });

  it('green', () => {
    assert.strictEqual(resolve('green'), 'rgb(0, 128, 0)');
  });

  it('GREEN', () => {
    assert.strictEqual(resolve('GREEN'), 'rgb(0, 128, 0)');
  });

  it('green', () => {
    assert.strictEqual(resolve('green'), 'rgb(0, 128, 0)');
  });

  it('greenyellow', () => {
    assert.strictEqual(resolve('greenyellow'), 'rgb(173, 255, 47)');
  });

  it('GREENYELLOW', () => {
    assert.strictEqual(resolve('GREENYELLOW'), 'rgb(173, 255, 47)');
  });

  it('greenyellow', () => {
    assert.strictEqual(resolve('greenyellow'), 'rgb(173, 255, 47)');
  });

  it('grey', () => {
    assert.strictEqual(resolve('grey'), 'rgb(128, 128, 128)');
  });

  it('GREY', () => {
    assert.strictEqual(resolve('GREY'), 'rgb(128, 128, 128)');
  });

  it('grey', () => {
    assert.strictEqual(resolve('grey'), 'rgb(128, 128, 128)');
  });

  it('honeydew', () => {
    assert.strictEqual(resolve('honeydew'), 'rgb(240, 255, 240)');
  });

  it('HONEYDEW', () => {
    assert.strictEqual(resolve('HONEYDEW'), 'rgb(240, 255, 240)');
  });

  it('honeydew', () => {
    assert.strictEqual(resolve('honeydew'), 'rgb(240, 255, 240)');
  });

  it('hotpink', () => {
    assert.strictEqual(resolve('hotpink'), 'rgb(255, 105, 180)');
  });

  it('HOTPINK', () => {
    assert.strictEqual(resolve('HOTPINK'), 'rgb(255, 105, 180)');
  });

  it('hotpink', () => {
    assert.strictEqual(resolve('hotpink'), 'rgb(255, 105, 180)');
  });

  it('indianred', () => {
    assert.strictEqual(resolve('indianred'), 'rgb(205, 92, 92)');
  });

  it('INDIANRED', () => {
    assert.strictEqual(resolve('INDIANRED'), 'rgb(205, 92, 92)');
  });

  it('indianred', () => {
    assert.strictEqual(resolve('indianred'), 'rgb(205, 92, 92)');
  });

  it('indigo', () => {
    assert.strictEqual(resolve('indigo'), 'rgb(75, 0, 130)');
  });

  it('INDIGO', () => {
    assert.strictEqual(resolve('INDIGO'), 'rgb(75, 0, 130)');
  });

  it('indigo', () => {
    assert.strictEqual(resolve('indigo'), 'rgb(75, 0, 130)');
  });

  it('ivory', () => {
    assert.strictEqual(resolve('ivory'), 'rgb(255, 255, 240)');
  });

  it('IVORY', () => {
    assert.strictEqual(resolve('IVORY'), 'rgb(255, 255, 240)');
  });

  it('ivory', () => {
    assert.strictEqual(resolve('ivory'), 'rgb(255, 255, 240)');
  });

  it('khaki', () => {
    assert.strictEqual(resolve('khaki'), 'rgb(240, 230, 140)');
  });

  it('KHAKI', () => {
    assert.strictEqual(resolve('KHAKI'), 'rgb(240, 230, 140)');
  });

  it('khaki', () => {
    assert.strictEqual(resolve('khaki'), 'rgb(240, 230, 140)');
  });

  it('lavender', () => {
    assert.strictEqual(resolve('lavender'), 'rgb(230, 230, 250)');
  });

  it('LAVENDER', () => {
    assert.strictEqual(resolve('LAVENDER'), 'rgb(230, 230, 250)');
  });

  it('lavender', () => {
    assert.strictEqual(resolve('lavender'), 'rgb(230, 230, 250)');
  });

  it('lavenderblush', () => {
    assert.strictEqual(resolve('lavenderblush'), 'rgb(255, 240, 245)');
  });

  it('LAVENDERBLUSH', () => {
    assert.strictEqual(resolve('LAVENDERBLUSH'), 'rgb(255, 240, 245)');
  });

  it('lavenderblush', () => {
    assert.strictEqual(resolve('lavenderblush'), 'rgb(255, 240, 245)');
  });

  it('lawngreen', () => {
    assert.strictEqual(resolve('lawngreen'), 'rgb(124, 252, 0)');
  });

  it('LAWNGREEN', () => {
    assert.strictEqual(resolve('LAWNGREEN'), 'rgb(124, 252, 0)');
  });

  it('lawngreen', () => {
    assert.strictEqual(resolve('lawngreen'), 'rgb(124, 252, 0)');
  });

  it('lemonchiffon', () => {
    assert.strictEqual(resolve('lemonchiffon'), 'rgb(255, 250, 205)');
  });

  it('LEMONCHIFFON', () => {
    assert.strictEqual(resolve('LEMONCHIFFON'), 'rgb(255, 250, 205)');
  });

  it('lemonchiffon', () => {
    assert.strictEqual(resolve('lemonchiffon'), 'rgb(255, 250, 205)');
  });

  it('lightblue', () => {
    assert.strictEqual(resolve('lightblue'), 'rgb(173, 216, 230)');
  });

  it('LIGHTBLUE', () => {
    assert.strictEqual(resolve('LIGHTBLUE'), 'rgb(173, 216, 230)');
  });

  it('lightblue', () => {
    assert.strictEqual(resolve('lightblue'), 'rgb(173, 216, 230)');
  });

  it('lightcoral', () => {
    assert.strictEqual(resolve('lightcoral'), 'rgb(240, 128, 128)');
  });

  it('LIGHTCORAL', () => {
    assert.strictEqual(resolve('LIGHTCORAL'), 'rgb(240, 128, 128)');
  });

  it('lightcoral', () => {
    assert.strictEqual(resolve('lightcoral'), 'rgb(240, 128, 128)');
  });

  it('lightcyan', () => {
    assert.strictEqual(resolve('lightcyan'), 'rgb(224, 255, 255)');
  });

  it('LIGHTCYAN', () => {
    assert.strictEqual(resolve('LIGHTCYAN'), 'rgb(224, 255, 255)');
  });

  it('lightcyan', () => {
    assert.strictEqual(resolve('lightcyan'), 'rgb(224, 255, 255)');
  });

  it('lightgoldenrodyellow', () => {
    assert.strictEqual(resolve('lightgoldenrodyellow'), 'rgb(250, 250, 210)');
  });

  it('LIGHTGOLDENRODYELLOW', () => {
    assert.strictEqual(resolve('LIGHTGOLDENRODYELLOW'), 'rgb(250, 250, 210)');
  });

  it('lightgoldenrodyellow', () => {
    assert.strictEqual(resolve('lightgoldenrodyellow'), 'rgb(250, 250, 210)');
  });

  it('lightgray', () => {
    assert.strictEqual(resolve('lightgray'), 'rgb(211, 211, 211)');
  });

  it('LIGHTGRAY', () => {
    assert.strictEqual(resolve('LIGHTGRAY'), 'rgb(211, 211, 211)');
  });

  it('lightgray', () => {
    assert.strictEqual(resolve('lightgray'), 'rgb(211, 211, 211)');
  });

  it('lightgreen', () => {
    assert.strictEqual(resolve('lightgreen'), 'rgb(144, 238, 144)');
  });

  it('LIGHTGREEN', () => {
    assert.strictEqual(resolve('LIGHTGREEN'), 'rgb(144, 238, 144)');
  });

  it('lightgreen', () => {
    assert.strictEqual(resolve('lightgreen'), 'rgb(144, 238, 144)');
  });

  it('lightgrey', () => {
    assert.strictEqual(resolve('lightgrey'), 'rgb(211, 211, 211)');
  });

  it('LIGHTGREY', () => {
    assert.strictEqual(resolve('LIGHTGREY'), 'rgb(211, 211, 211)');
  });

  it('lightgrey', () => {
    assert.strictEqual(resolve('lightgrey'), 'rgb(211, 211, 211)');
  });

  it('lightpink', () => {
    assert.strictEqual(resolve('lightpink'), 'rgb(255, 182, 193)');
  });

  it('LIGHTPINK', () => {
    assert.strictEqual(resolve('LIGHTPINK'), 'rgb(255, 182, 193)');
  });

  it('lightpink', () => {
    assert.strictEqual(resolve('lightpink'), 'rgb(255, 182, 193)');
  });

  it('lightsalmon', () => {
    assert.strictEqual(resolve('lightsalmon'), 'rgb(255, 160, 122)');
  });

  it('LIGHTSALMON', () => {
    assert.strictEqual(resolve('LIGHTSALMON'), 'rgb(255, 160, 122)');
  });

  it('lightsalmon', () => {
    assert.strictEqual(resolve('lightsalmon'), 'rgb(255, 160, 122)');
  });

  it('lightseagreen', () => {
    assert.strictEqual(resolve('lightseagreen'), 'rgb(32, 178, 170)');
  });

  it('LIGHTSEAGREEN', () => {
    assert.strictEqual(resolve('LIGHTSEAGREEN'), 'rgb(32, 178, 170)');
  });

  it('lightseagreen', () => {
    assert.strictEqual(resolve('lightseagreen'), 'rgb(32, 178, 170)');
  });

  it('lightskyblue', () => {
    assert.strictEqual(resolve('lightskyblue'), 'rgb(135, 206, 250)');
  });

  it('LIGHTSKYBLUE', () => {
    assert.strictEqual(resolve('LIGHTSKYBLUE'), 'rgb(135, 206, 250)');
  });

  it('lightskyblue', () => {
    assert.strictEqual(resolve('lightskyblue'), 'rgb(135, 206, 250)');
  });

  it('lightslategray', () => {
    assert.strictEqual(resolve('lightslategray'), 'rgb(119, 136, 153)');
  });

  it('LIGHTSLATEGRAY', () => {
    assert.strictEqual(resolve('LIGHTSLATEGRAY'), 'rgb(119, 136, 153)');
  });

  it('lightslategray', () => {
    assert.strictEqual(resolve('lightslategray'), 'rgb(119, 136, 153)');
  });

  it('lightslategrey', () => {
    assert.strictEqual(resolve('lightslategrey'), 'rgb(119, 136, 153)');
  });

  it('LIGHTSLATEGREY', () => {
    assert.strictEqual(resolve('LIGHTSLATEGREY'), 'rgb(119, 136, 153)');
  });

  it('lightslategrey', () => {
    assert.strictEqual(resolve('lightslategrey'), 'rgb(119, 136, 153)');
  });

  it('lightsteelblue', () => {
    assert.strictEqual(resolve('lightsteelblue'), 'rgb(176, 196, 222)');
  });

  it('LIGHTSTEELBLUE', () => {
    assert.strictEqual(resolve('LIGHTSTEELBLUE'), 'rgb(176, 196, 222)');
  });

  it('lightsteelblue', () => {
    assert.strictEqual(resolve('lightsteelblue'), 'rgb(176, 196, 222)');
  });

  it('lightyellow', () => {
    assert.strictEqual(resolve('lightyellow'), 'rgb(255, 255, 224)');
  });

  it('LIGHTYELLOW', () => {
    assert.strictEqual(resolve('LIGHTYELLOW'), 'rgb(255, 255, 224)');
  });

  it('lightyellow', () => {
    assert.strictEqual(resolve('lightyellow'), 'rgb(255, 255, 224)');
  });

  it('lime', () => {
    assert.strictEqual(resolve('lime'), 'rgb(0, 255, 0)');
  });

  it('LIME', () => {
    assert.strictEqual(resolve('LIME'), 'rgb(0, 255, 0)');
  });

  it('lime', () => {
    assert.strictEqual(resolve('lime'), 'rgb(0, 255, 0)');
  });

  it('limegreen', () => {
    assert.strictEqual(resolve('limegreen'), 'rgb(50, 205, 50)');
  });

  it('LIMEGREEN', () => {
    assert.strictEqual(resolve('LIMEGREEN'), 'rgb(50, 205, 50)');
  });

  it('limegreen', () => {
    assert.strictEqual(resolve('limegreen'), 'rgb(50, 205, 50)');
  });

  it('linen', () => {
    assert.strictEqual(resolve('linen'), 'rgb(250, 240, 230)');
  });

  it('LINEN', () => {
    assert.strictEqual(resolve('LINEN'), 'rgb(250, 240, 230)');
  });

  it('linen', () => {
    assert.strictEqual(resolve('linen'), 'rgb(250, 240, 230)');
  });

  it('magenta', () => {
    assert.strictEqual(resolve('magenta'), 'rgb(255, 0, 255)');
  });

  it('MAGENTA', () => {
    assert.strictEqual(resolve('MAGENTA'), 'rgb(255, 0, 255)');
  });

  it('magenta', () => {
    assert.strictEqual(resolve('magenta'), 'rgb(255, 0, 255)');
  });

  it('maroon', () => {
    assert.strictEqual(resolve('maroon'), 'rgb(128, 0, 0)');
  });

  it('MAROON', () => {
    assert.strictEqual(resolve('MAROON'), 'rgb(128, 0, 0)');
  });

  it('maroon', () => {
    assert.strictEqual(resolve('maroon'), 'rgb(128, 0, 0)');
  });

  it('mediumaquamarine', () => {
    assert.strictEqual(resolve('mediumaquamarine'), 'rgb(102, 205, 170)');
  });

  it('MEDIUMAQUAMARINE', () => {
    assert.strictEqual(resolve('MEDIUMAQUAMARINE'), 'rgb(102, 205, 170)');
  });

  it('mediumaquamarine', () => {
    assert.strictEqual(resolve('mediumaquamarine'), 'rgb(102, 205, 170)');
  });

  it('mediumblue', () => {
    assert.strictEqual(resolve('mediumblue'), 'rgb(0, 0, 205)');
  });

  it('MEDIUMBLUE', () => {
    assert.strictEqual(resolve('MEDIUMBLUE'), 'rgb(0, 0, 205)');
  });

  it('mediumblue', () => {
    assert.strictEqual(resolve('mediumblue'), 'rgb(0, 0, 205)');
  });

  it('mediumorchid', () => {
    assert.strictEqual(resolve('mediumorchid'), 'rgb(186, 85, 211)');
  });

  it('MEDIUMORCHID', () => {
    assert.strictEqual(resolve('MEDIUMORCHID'), 'rgb(186, 85, 211)');
  });

  it('mediumorchid', () => {
    assert.strictEqual(resolve('mediumorchid'), 'rgb(186, 85, 211)');
  });

  it('mediumpurple', () => {
    assert.strictEqual(resolve('mediumpurple'), 'rgb(147, 112, 219)');
  });

  it('MEDIUMPURPLE', () => {
    assert.strictEqual(resolve('MEDIUMPURPLE'), 'rgb(147, 112, 219)');
  });

  it('mediumpurple', () => {
    assert.strictEqual(resolve('mediumpurple'), 'rgb(147, 112, 219)');
  });

  it('mediumseagreen', () => {
    assert.strictEqual(resolve('mediumseagreen'), 'rgb(60, 179, 113)');
  });

  it('MEDIUMSEAGREEN', () => {
    assert.strictEqual(resolve('MEDIUMSEAGREEN'), 'rgb(60, 179, 113)');
  });

  it('mediumseagreen', () => {
    assert.strictEqual(resolve('mediumseagreen'), 'rgb(60, 179, 113)');
  });

  it('mediumslateblue', () => {
    assert.strictEqual(resolve('mediumslateblue'), 'rgb(123, 104, 238)');
  });

  it('MEDIUMSLATEBLUE', () => {
    assert.strictEqual(resolve('MEDIUMSLATEBLUE'), 'rgb(123, 104, 238)');
  });

  it('mediumslateblue', () => {
    assert.strictEqual(resolve('mediumslateblue'), 'rgb(123, 104, 238)');
  });

  it('mediumspringgreen', () => {
    assert.strictEqual(resolve('mediumspringgreen'), 'rgb(0, 250, 154)');
  });

  it('MEDIUMSPRINGGREEN', () => {
    assert.strictEqual(resolve('MEDIUMSPRINGGREEN'), 'rgb(0, 250, 154)');
  });

  it('mediumspringgreen', () => {
    assert.strictEqual(resolve('mediumspringgreen'), 'rgb(0, 250, 154)');
  });

  it('mediumturquoise', () => {
    assert.strictEqual(resolve('mediumturquoise'), 'rgb(72, 209, 204)');
  });

  it('MEDIUMTURQUOISE', () => {
    assert.strictEqual(resolve('MEDIUMTURQUOISE'), 'rgb(72, 209, 204)');
  });

  it('mediumturquoise', () => {
    assert.strictEqual(resolve('mediumturquoise'), 'rgb(72, 209, 204)');
  });

  it('mediumvioletred', () => {
    assert.strictEqual(resolve('mediumvioletred'), 'rgb(199, 21, 133)');
  });

  it('MEDIUMVIOLETRED', () => {
    assert.strictEqual(resolve('MEDIUMVIOLETRED'), 'rgb(199, 21, 133)');
  });

  it('mediumvioletred', () => {
    assert.strictEqual(resolve('mediumvioletred'), 'rgb(199, 21, 133)');
  });

  it('midnightblue', () => {
    assert.strictEqual(resolve('midnightblue'), 'rgb(25, 25, 112)');
  });

  it('MIDNIGHTBLUE', () => {
    assert.strictEqual(resolve('MIDNIGHTBLUE'), 'rgb(25, 25, 112)');
  });

  it('midnightblue', () => {
    assert.strictEqual(resolve('midnightblue'), 'rgb(25, 25, 112)');
  });

  it('mintcream', () => {
    assert.strictEqual(resolve('mintcream'), 'rgb(245, 255, 250)');
  });

  it('MINTCREAM', () => {
    assert.strictEqual(resolve('MINTCREAM'), 'rgb(245, 255, 250)');
  });

  it('mintcream', () => {
    assert.strictEqual(resolve('mintcream'), 'rgb(245, 255, 250)');
  });

  it('mistyrose', () => {
    assert.strictEqual(resolve('mistyrose'), 'rgb(255, 228, 225)');
  });

  it('MISTYROSE', () => {
    assert.strictEqual(resolve('MISTYROSE'), 'rgb(255, 228, 225)');
  });

  it('mistyrose', () => {
    assert.strictEqual(resolve('mistyrose'), 'rgb(255, 228, 225)');
  });

  it('moccasin', () => {
    assert.strictEqual(resolve('moccasin'), 'rgb(255, 228, 181)');
  });

  it('MOCCASIN', () => {
    assert.strictEqual(resolve('MOCCASIN'), 'rgb(255, 228, 181)');
  });

  it('moccasin', () => {
    assert.strictEqual(resolve('moccasin'), 'rgb(255, 228, 181)');
  });

  it('navajowhite', () => {
    assert.strictEqual(resolve('navajowhite'), 'rgb(255, 222, 173)');
  });

  it('NAVAJOWHITE', () => {
    assert.strictEqual(resolve('NAVAJOWHITE'), 'rgb(255, 222, 173)');
  });

  it('navajowhite', () => {
    assert.strictEqual(resolve('navajowhite'), 'rgb(255, 222, 173)');
  });

  it('navy', () => {
    assert.strictEqual(resolve('navy'), 'rgb(0, 0, 128)');
  });

  it('NAVY', () => {
    assert.strictEqual(resolve('NAVY'), 'rgb(0, 0, 128)');
  });

  it('navy', () => {
    assert.strictEqual(resolve('navy'), 'rgb(0, 0, 128)');
  });

  it('oldlace', () => {
    assert.strictEqual(resolve('oldlace'), 'rgb(253, 245, 230)');
  });

  it('OLDLACE', () => {
    assert.strictEqual(resolve('OLDLACE'), 'rgb(253, 245, 230)');
  });

  it('oldlace', () => {
    assert.strictEqual(resolve('oldlace'), 'rgb(253, 245, 230)');
  });

  it('olive', () => {
    assert.strictEqual(resolve('olive'), 'rgb(128, 128, 0)');
  });

  it('OLIVE', () => {
    assert.strictEqual(resolve('OLIVE'), 'rgb(128, 128, 0)');
  });

  it('olive', () => {
    assert.strictEqual(resolve('olive'), 'rgb(128, 128, 0)');
  });

  it('olivedrab', () => {
    assert.strictEqual(resolve('olivedrab'), 'rgb(107, 142, 35)');
  });

  it('OLIVEDRAB', () => {
    assert.strictEqual(resolve('OLIVEDRAB'), 'rgb(107, 142, 35)');
  });

  it('olivedrab', () => {
    assert.strictEqual(resolve('olivedrab'), 'rgb(107, 142, 35)');
  });

  it('orange', () => {
    assert.strictEqual(resolve('orange'), 'rgb(255, 165, 0)');
  });

  it('ORANGE', () => {
    assert.strictEqual(resolve('ORANGE'), 'rgb(255, 165, 0)');
  });

  it('orange', () => {
    assert.strictEqual(resolve('orange'), 'rgb(255, 165, 0)');
  });

  it('orangered', () => {
    assert.strictEqual(resolve('orangered'), 'rgb(255, 69, 0)');
  });

  it('ORANGERED', () => {
    assert.strictEqual(resolve('ORANGERED'), 'rgb(255, 69, 0)');
  });

  it('orangered', () => {
    assert.strictEqual(resolve('orangered'), 'rgb(255, 69, 0)');
  });

  it('orchid', () => {
    assert.strictEqual(resolve('orchid'), 'rgb(218, 112, 214)');
  });

  it('ORCHID', () => {
    assert.strictEqual(resolve('ORCHID'), 'rgb(218, 112, 214)');
  });

  it('orchid', () => {
    assert.strictEqual(resolve('orchid'), 'rgb(218, 112, 214)');
  });

  it('palegoldenrod', () => {
    assert.strictEqual(resolve('palegoldenrod'), 'rgb(238, 232, 170)');
  });

  it('PALEGOLDENROD', () => {
    assert.strictEqual(resolve('PALEGOLDENROD'), 'rgb(238, 232, 170)');
  });

  it('palegoldenrod', () => {
    assert.strictEqual(resolve('palegoldenrod'), 'rgb(238, 232, 170)');
  });

  it('palegreen', () => {
    assert.strictEqual(resolve('palegreen'), 'rgb(152, 251, 152)');
  });

  it('PALEGREEN', () => {
    assert.strictEqual(resolve('PALEGREEN'), 'rgb(152, 251, 152)');
  });

  it('palegreen', () => {
    assert.strictEqual(resolve('palegreen'), 'rgb(152, 251, 152)');
  });

  it('paleturquoise', () => {
    assert.strictEqual(resolve('paleturquoise'), 'rgb(175, 238, 238)');
  });

  it('PALETURQUOISE', () => {
    assert.strictEqual(resolve('PALETURQUOISE'), 'rgb(175, 238, 238)');
  });

  it('paleturquoise', () => {
    assert.strictEqual(resolve('paleturquoise'), 'rgb(175, 238, 238)');
  });

  it('palevioletred', () => {
    assert.strictEqual(resolve('palevioletred'), 'rgb(219, 112, 147)');
  });

  it('PALEVIOLETRED', () => {
    assert.strictEqual(resolve('PALEVIOLETRED'), 'rgb(219, 112, 147)');
  });

  it('palevioletred', () => {
    assert.strictEqual(resolve('palevioletred'), 'rgb(219, 112, 147)');
  });

  it('papayawhip', () => {
    assert.strictEqual(resolve('papayawhip'), 'rgb(255, 239, 213)');
  });

  it('PAPAYAWHIP', () => {
    assert.strictEqual(resolve('PAPAYAWHIP'), 'rgb(255, 239, 213)');
  });

  it('papayawhip', () => {
    assert.strictEqual(resolve('papayawhip'), 'rgb(255, 239, 213)');
  });

  it('peachpuff', () => {
    assert.strictEqual(resolve('peachpuff'), 'rgb(255, 218, 185)');
  });

  it('PEACHPUFF', () => {
    assert.strictEqual(resolve('PEACHPUFF'), 'rgb(255, 218, 185)');
  });

  it('peachpuff', () => {
    assert.strictEqual(resolve('peachpuff'), 'rgb(255, 218, 185)');
  });

  it('peru', () => {
    assert.strictEqual(resolve('peru'), 'rgb(205, 133, 63)');
  });

  it('PERU', () => {
    assert.strictEqual(resolve('PERU'), 'rgb(205, 133, 63)');
  });

  it('peru', () => {
    assert.strictEqual(resolve('peru'), 'rgb(205, 133, 63)');
  });

  it('pink', () => {
    assert.strictEqual(resolve('pink'), 'rgb(255, 192, 203)');
  });

  it('PINK', () => {
    assert.strictEqual(resolve('PINK'), 'rgb(255, 192, 203)');
  });

  it('pink', () => {
    assert.strictEqual(resolve('pink'), 'rgb(255, 192, 203)');
  });

  it('plum', () => {
    assert.strictEqual(resolve('plum'), 'rgb(221, 160, 221)');
  });

  it('PLUM', () => {
    assert.strictEqual(resolve('PLUM'), 'rgb(221, 160, 221)');
  });

  it('plum', () => {
    assert.strictEqual(resolve('plum'), 'rgb(221, 160, 221)');
  });

  it('powderblue', () => {
    assert.strictEqual(resolve('powderblue'), 'rgb(176, 224, 230)');
  });

  it('POWDERBLUE', () => {
    assert.strictEqual(resolve('POWDERBLUE'), 'rgb(176, 224, 230)');
  });

  it('powderblue', () => {
    assert.strictEqual(resolve('powderblue'), 'rgb(176, 224, 230)');
  });

  it('purple', () => {
    assert.strictEqual(resolve('purple'), 'rgb(128, 0, 128)');
  });

  it('PURPLE', () => {
    assert.strictEqual(resolve('PURPLE'), 'rgb(128, 0, 128)');
  });

  it('purple', () => {
    assert.strictEqual(resolve('purple'), 'rgb(128, 0, 128)');
  });

  it('red', () => {
    assert.strictEqual(resolve('red'), 'rgb(255, 0, 0)');
  });

  it('RED', () => {
    assert.strictEqual(resolve('RED'), 'rgb(255, 0, 0)');
  });

  it('red', () => {
    assert.strictEqual(resolve('red'), 'rgb(255, 0, 0)');
  });

  it('rosybrown', () => {
    assert.strictEqual(resolve('rosybrown'), 'rgb(188, 143, 143)');
  });

  it('ROSYBROWN', () => {
    assert.strictEqual(resolve('ROSYBROWN'), 'rgb(188, 143, 143)');
  });

  it('rosybrown', () => {
    assert.strictEqual(resolve('rosybrown'), 'rgb(188, 143, 143)');
  });

  it('royalblue', () => {
    assert.strictEqual(resolve('royalblue'), 'rgb(65, 105, 225)');
  });

  it('ROYALBLUE', () => {
    assert.strictEqual(resolve('ROYALBLUE'), 'rgb(65, 105, 225)');
  });

  it('royalblue', () => {
    assert.strictEqual(resolve('royalblue'), 'rgb(65, 105, 225)');
  });

  it('saddlebrown', () => {
    assert.strictEqual(resolve('saddlebrown'), 'rgb(139, 69, 19)');
  });

  it('SADDLEBROWN', () => {
    assert.strictEqual(resolve('SADDLEBROWN'), 'rgb(139, 69, 19)');
  });

  it('saddlebrown', () => {
    assert.strictEqual(resolve('saddlebrown'), 'rgb(139, 69, 19)');
  });

  it('salmon', () => {
    assert.strictEqual(resolve('salmon'), 'rgb(250, 128, 114)');
  });

  it('SALMON', () => {
    assert.strictEqual(resolve('SALMON'), 'rgb(250, 128, 114)');
  });

  it('salmon', () => {
    assert.strictEqual(resolve('salmon'), 'rgb(250, 128, 114)');
  });

  it('sandybrown', () => {
    assert.strictEqual(resolve('sandybrown'), 'rgb(244, 164, 96)');
  });

  it('SANDYBROWN', () => {
    assert.strictEqual(resolve('SANDYBROWN'), 'rgb(244, 164, 96)');
  });

  it('sandybrown', () => {
    assert.strictEqual(resolve('sandybrown'), 'rgb(244, 164, 96)');
  });

  it('seagreen', () => {
    assert.strictEqual(resolve('seagreen'), 'rgb(46, 139, 87)');
  });

  it('SEAGREEN', () => {
    assert.strictEqual(resolve('SEAGREEN'), 'rgb(46, 139, 87)');
  });

  it('seagreen', () => {
    assert.strictEqual(resolve('seagreen'), 'rgb(46, 139, 87)');
  });

  it('seashell', () => {
    assert.strictEqual(resolve('seashell'), 'rgb(255, 245, 238)');
  });

  it('SEASHELL', () => {
    assert.strictEqual(resolve('SEASHELL'), 'rgb(255, 245, 238)');
  });

  it('seashell', () => {
    assert.strictEqual(resolve('seashell'), 'rgb(255, 245, 238)');
  });

  it('sienna', () => {
    assert.strictEqual(resolve('sienna'), 'rgb(160, 82, 45)');
  });

  it('SIENNA', () => {
    assert.strictEqual(resolve('SIENNA'), 'rgb(160, 82, 45)');
  });

  it('sienna', () => {
    assert.strictEqual(resolve('sienna'), 'rgb(160, 82, 45)');
  });

  it('silver', () => {
    assert.strictEqual(resolve('silver'), 'rgb(192, 192, 192)');
  });

  it('SILVER', () => {
    assert.strictEqual(resolve('SILVER'), 'rgb(192, 192, 192)');
  });

  it('silver', () => {
    assert.strictEqual(resolve('silver'), 'rgb(192, 192, 192)');
  });

  it('skyblue', () => {
    assert.strictEqual(resolve('skyblue'), 'rgb(135, 206, 235)');
  });

  it('SKYBLUE', () => {
    assert.strictEqual(resolve('SKYBLUE'), 'rgb(135, 206, 235)');
  });

  it('skyblue', () => {
    assert.strictEqual(resolve('skyblue'), 'rgb(135, 206, 235)');
  });

  it('slateblue', () => {
    assert.strictEqual(resolve('slateblue'), 'rgb(106, 90, 205)');
  });

  it('SLATEBLUE', () => {
    assert.strictEqual(resolve('SLATEBLUE'), 'rgb(106, 90, 205)');
  });

  it('slateblue', () => {
    assert.strictEqual(resolve('slateblue'), 'rgb(106, 90, 205)');
  });

  it('slategray', () => {
    assert.strictEqual(resolve('slategray'), 'rgb(112, 128, 144)');
  });

  it('SLATEGRAY', () => {
    assert.strictEqual(resolve('SLATEGRAY'), 'rgb(112, 128, 144)');
  });

  it('slategray', () => {
    assert.strictEqual(resolve('slategray'), 'rgb(112, 128, 144)');
  });

  it('slategrey', () => {
    assert.strictEqual(resolve('slategrey'), 'rgb(112, 128, 144)');
  });

  it('SLATEGREY', () => {
    assert.strictEqual(resolve('SLATEGREY'), 'rgb(112, 128, 144)');
  });

  it('slategrey', () => {
    assert.strictEqual(resolve('slategrey'), 'rgb(112, 128, 144)');
  });

  it('snow', () => {
    assert.strictEqual(resolve('snow'), 'rgb(255, 250, 250)');
  });

  it('SNOW', () => {
    assert.strictEqual(resolve('SNOW'), 'rgb(255, 250, 250)');
  });

  it('snow', () => {
    assert.strictEqual(resolve('snow'), 'rgb(255, 250, 250)');
  });

  it('springgreen', () => {
    assert.strictEqual(resolve('springgreen'), 'rgb(0, 255, 127)');
  });

  it('SPRINGGREEN', () => {
    assert.strictEqual(resolve('SPRINGGREEN'), 'rgb(0, 255, 127)');
  });

  it('springgreen', () => {
    assert.strictEqual(resolve('springgreen'), 'rgb(0, 255, 127)');
  });

  it('steelblue', () => {
    assert.strictEqual(resolve('steelblue'), 'rgb(70, 130, 180)');
  });

  it('STEELBLUE', () => {
    assert.strictEqual(resolve('STEELBLUE'), 'rgb(70, 130, 180)');
  });

  it('steelblue', () => {
    assert.strictEqual(resolve('steelblue'), 'rgb(70, 130, 180)');
  });

  it('tan', () => {
    assert.strictEqual(resolve('tan'), 'rgb(210, 180, 140)');
  });

  it('TAN', () => {
    assert.strictEqual(resolve('TAN'), 'rgb(210, 180, 140)');
  });

  it('tan', () => {
    assert.strictEqual(resolve('tan'), 'rgb(210, 180, 140)');
  });

  it('teal', () => {
    assert.strictEqual(resolve('teal'), 'rgb(0, 128, 128)');
  });

  it('TEAL', () => {
    assert.strictEqual(resolve('TEAL'), 'rgb(0, 128, 128)');
  });

  it('teal', () => {
    assert.strictEqual(resolve('teal'), 'rgb(0, 128, 128)');
  });

  it('thistle', () => {
    assert.strictEqual(resolve('thistle'), 'rgb(216, 191, 216)');
  });

  it('THISTLE', () => {
    assert.strictEqual(resolve('THISTLE'), 'rgb(216, 191, 216)');
  });

  it('thistle', () => {
    assert.strictEqual(resolve('thistle'), 'rgb(216, 191, 216)');
  });

  it('tomato', () => {
    assert.strictEqual(resolve('tomato'), 'rgb(255, 99, 71)');
  });

  it('TOMATO', () => {
    assert.strictEqual(resolve('TOMATO'), 'rgb(255, 99, 71)');
  });

  it('tomato', () => {
    assert.strictEqual(resolve('tomato'), 'rgb(255, 99, 71)');
  });

  it('turquoise', () => {
    assert.strictEqual(resolve('turquoise'), 'rgb(64, 224, 208)');
  });

  it('TURQUOISE', () => {
    assert.strictEqual(resolve('TURQUOISE'), 'rgb(64, 224, 208)');
  });

  it('turquoise', () => {
    assert.strictEqual(resolve('turquoise'), 'rgb(64, 224, 208)');
  });

  it('violet', () => {
    assert.strictEqual(resolve('violet'), 'rgb(238, 130, 238)');
  });

  it('VIOLET', () => {
    assert.strictEqual(resolve('VIOLET'), 'rgb(238, 130, 238)');
  });

  it('violet', () => {
    assert.strictEqual(resolve('violet'), 'rgb(238, 130, 238)');
  });

  it('wheat', () => {
    assert.strictEqual(resolve('wheat'), 'rgb(245, 222, 179)');
  });

  it('WHEAT', () => {
    assert.strictEqual(resolve('WHEAT'), 'rgb(245, 222, 179)');
  });

  it('wheat', () => {
    assert.strictEqual(resolve('wheat'), 'rgb(245, 222, 179)');
  });

  it('white', () => {
    assert.strictEqual(resolve('white'), 'rgb(255, 255, 255)');
  });

  it('WHITE', () => {
    assert.strictEqual(resolve('WHITE'), 'rgb(255, 255, 255)');
  });

  it('white', () => {
    assert.strictEqual(resolve('white'), 'rgb(255, 255, 255)');
  });

  it('whitesmoke', () => {
    assert.strictEqual(resolve('whitesmoke'), 'rgb(245, 245, 245)');
  });

  it('WHITESMOKE', () => {
    assert.strictEqual(resolve('WHITESMOKE'), 'rgb(245, 245, 245)');
  });

  it('whitesmoke', () => {
    assert.strictEqual(resolve('whitesmoke'), 'rgb(245, 245, 245)');
  });

  it('yellow', () => {
    assert.strictEqual(resolve('yellow'), 'rgb(255, 255, 0)');
  });

  it('YELLOW', () => {
    assert.strictEqual(resolve('YELLOW'), 'rgb(255, 255, 0)');
  });

  it('yellow', () => {
    assert.strictEqual(resolve('yellow'), 'rgb(255, 255, 0)');
  });

  it('yellowgreen', () => {
    assert.strictEqual(resolve('yellowgreen'), 'rgb(154, 205, 50)');
  });

  it('YELLOWGREEN', () => {
    assert.strictEqual(resolve('YELLOWGREEN'), 'rgb(154, 205, 50)');
  });

  it('yellowgreen', () => {
    assert.strictEqual(resolve('yellowgreen'), 'rgb(154, 205, 50)');
  });
});

describe('WPT: color-computed-rgb.html', () => {
  it('rgb(none none none)', () => {
    assert.strictEqual(
      resolve('rgb(none none none)'),
      'color(srgb none none none)'
    );
  });

  it('rgb(none none none / none)', () => {
    assert.strictEqual(
      resolve('rgb(none none none / none)'),
      'color(srgb none none none / none)'
    );
  });

  it('rgb(128 none none)', () => {
    assert.strictEqual(
      resolve('rgb(128 none none)'),
      'color(srgb 0.501961 none none)'
    );
  });

  it('rgb(128 none none / none)', () => {
    assert.strictEqual(
      resolve('rgb(128 none none / none)'),
      'color(srgb 0.501961 none none / none)'
    );
  });

  it('rgb(none none none / .5)', () => {
    assert.strictEqual(
      resolve('rgb(none none none / .5)'),
      'color(srgb none none none / 0.5)'
    );
  });

  it('rgb(20% none none)', () => {
    assert.strictEqual(
      resolve('rgb(20% none none)'),
      'color(srgb 0.2 none none)'
    );
  });

  it('rgb(20% none none / none)', () => {
    assert.strictEqual(
      resolve('rgb(20% none none / none)'),
      'color(srgb 0.2 none none / none)'
    );
  });

  it('rgb(none none none / 50%)', () => {
    assert.strictEqual(
      resolve('rgb(none none none / 50%)'),
      'color(srgb none none none / 0.5)'
    );
  });

  it('rgba(none none none)', () => {
    assert.strictEqual(
      resolve('rgba(none none none)'),
      'color(srgb none none none)'
    );
  });

  it('rgba(none none none / none)', () => {
    assert.strictEqual(
      resolve('rgba(none none none / none)'),
      'color(srgb none none none / none)'
    );
  });

  it('rgba(128 none none)', () => {
    assert.strictEqual(
      resolve('rgba(128 none none)'),
      'color(srgb 0.501961 none none)'
    );
  });

  it('rgba(128 none none / none)', () => {
    assert.strictEqual(
      resolve('rgba(128 none none / none)'),
      'color(srgb 0.501961 none none / none)'
    );
  });

  it('rgba(none none none / .5)', () => {
    assert.strictEqual(
      resolve('rgba(none none none / .5)'),
      'color(srgb none none none / 0.5)'
    );
  });

  it('rgba(20% none none)', () => {
    assert.strictEqual(
      resolve('rgba(20% none none)'),
      'color(srgb 0.2 none none)'
    );
  });

  it('rgba(20% none none / none)', () => {
    assert.strictEqual(
      resolve('rgba(20% none none / none)'),
      'color(srgb 0.2 none none / none)'
    );
  });

  it('rgba(none none none / 50%)', () => {
    assert.strictEqual(
      resolve('rgba(none none none / 50%)'),
      'color(srgb none none none / 0.5)'
    );
  });

  it('rgb(00, 51, 102)', () => {
    assert.strictEqual(resolve('rgb(00, 51, 102)'), 'rgb(0, 51, 102)');
  });

  it('r\\gb(00, 51, 102)', () => {
    assert.strictEqual(resolve('r\\gb(00, 51, 102)'), 'rgb(0, 51, 102)');
  });

  it('r\\67 b(00, 51, 102)', () => {
    assert.strictEqual(resolve('r\\67 b(00, 51, 102)'), 'rgb(0, 51, 102)');
  });

  it('RGB(153, 204, 255)', () => {
    assert.strictEqual(resolve('RGB(153, 204, 255)'), 'rgb(153, 204, 255)');
  });

  it('rgB(0, 0, 0)', () => {
    assert.strictEqual(resolve('rgB(0, 0, 0)'), 'rgb(0, 0, 0)');
  });

  it('rgB(0, 51, 255)', () => {
    assert.strictEqual(resolve('rgB(0, 51, 255)'), 'rgb(0, 51, 255)');
  });

  it('rgb(0,51,255)', () => {
    assert.strictEqual(resolve('rgb(0,51,255)'), 'rgb(0, 51, 255)');
  });

  it('rgb(0\t,  51 ,255)', () => {
    assert.strictEqual(resolve('rgb(0\t,  51 ,255)'), 'rgb(0, 51, 255)');
  });

  it('rgb(/* R */0, /* G */51, /* B */255)', () => {
    assert.strictEqual(
      resolve('rgb(/* R */0, /* G */51, /* B */255)'),
      'rgb(0, 51, 255)'
    );
  });

  it('rgb(-51, 306, 0)', () => {
    assert.strictEqual(resolve('rgb(-51, 306, 0)'), 'rgb(0, 255, 0)');
  });

  it('rgb(42%, 3%, 50%)', () => {
    assert.strictEqual(resolve('rgb(42%, 3%, 50%)'), 'rgb(107, 8, 128)');
  });

  it('RGB(100%, 100%, 100%)', () => {
    assert.strictEqual(resolve('RGB(100%, 100%, 100%)'), 'rgb(255, 255, 255)');
  });

  it('rgB(0%, 0%, 0%)', () => {
    assert.strictEqual(resolve('rgB(0%, 0%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('rgB(10%, 20%, 30%)', () => {
    assert.strictEqual(resolve('rgB(10%, 20%, 30%)'), 'rgb(26, 51, 77)');
  });

  it('rgb(10%,20%,30%)', () => {
    assert.strictEqual(resolve('rgb(10%,20%,30%)'), 'rgb(26, 51, 77)');
  });

  it('rgb(10%\t,  20% ,30%)', () => {
    assert.strictEqual(resolve('rgb(10%\t,  20% ,30%)'), 'rgb(26, 51, 77)');
  });

  it('rgb(/* R */ 10%, /* G */ 20%, /* B */ 30%)', () => {
    assert.strictEqual(
      resolve('rgb(/* R */ 10%, /* G */ 20%, /* B */ 30%)'),
      'rgb(26, 51, 77)'
    );
  });

  it('rgb(-12%, 110%, 1400%)', () => {
    assert.strictEqual(resolve('rgb(-12%, 110%, 1400%)'), 'rgb(0, 255, 255)');
  });

  it('rgb(0, 0, 0, 0)', () => {
    assert.strictEqual(resolve('rgb(0, 0, 0, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('rgb(0%, 0%, 0%, 0%)', () => {
    assert.strictEqual(resolve('rgb(0%, 0%, 0%, 0%)'), 'rgba(0, 0, 0, 0)');
  });

  it('rgb(0%, 0%, 0%, 0)', () => {
    assert.strictEqual(resolve('rgb(0%, 0%, 0%, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('rgba(0, 0, 0, 0)', () => {
    assert.strictEqual(resolve('rgba(0, 0, 0, 0)'), 'rgba(0, 0, 0, 0)');
  });

  it('rgba(204, 0, 102, 0.3)', () => {
    assert.strictEqual(
      resolve('rgba(204, 0, 102, 0.3)'),
      'rgba(204, 0, 102, 0.3)'
    );
  });

  it('RGBA(255, 255, 255, 0)', () => {
    assert.strictEqual(
      resolve('RGBA(255, 255, 255, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('rgBA(0, 51, 255, 1)', () => {
    assert.strictEqual(resolve('rgBA(0, 51, 255, 1)'), 'rgb(0, 51, 255)');
  });

  it('rgba(0, 51, 255, 1.1)', () => {
    assert.strictEqual(resolve('rgba(0, 51, 255, 1.1)'), 'rgb(0, 51, 255)');
  });

  it('rgba(0, 51, 255, 37)', () => {
    assert.strictEqual(resolve('rgba(0, 51, 255, 37)'), 'rgb(0, 51, 255)');
  });

  it('rgba(0, 51, 255, 0.42)', () => {
    assert.strictEqual(
      resolve('rgba(0, 51, 255, 0.42)'),
      'rgba(0, 51, 255, 0.42)'
    );
  });

  it('rgba(0, 51, 255, 0)', () => {
    assert.strictEqual(resolve('rgba(0, 51, 255, 0)'), 'rgba(0, 51, 255, 0)');
  });

  it('rgba(0, 51, 255, -0.1)', () => {
    assert.strictEqual(
      resolve('rgba(0, 51, 255, -0.1)'),
      'rgba(0, 51, 255, 0)'
    );
  });

  it('rgba(0, 51, 255, -139)', () => {
    assert.strictEqual(
      resolve('rgba(0, 51, 255, -139)'),
      'rgba(0, 51, 255, 0)'
    );
  });

  it('RGBA(100%, 100%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('RGBA(100%, 100%, 100%, 0)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('rgba(42%, 3%, 50%, 0.3)', () => {
    assert.strictEqual(
      resolve('rgba(42%, 3%, 50%, 0.3)'),
      'rgba(107, 8, 128, 0.3)'
    );
  });

  it('rgBA(0%, 20%, 100%, 1)', () => {
    assert.strictEqual(resolve('rgBA(0%, 20%, 100%, 1)'), 'rgb(0, 51, 255)');
  });

  it('rgba(0%, 20%, 100%, 1.1)', () => {
    assert.strictEqual(resolve('rgba(0%, 20%, 100%, 1.1)'), 'rgb(0, 51, 255)');
  });

  it('rgba(0%, 20%, 100%, 37)', () => {
    assert.strictEqual(resolve('rgba(0%, 20%, 100%, 37)'), 'rgb(0, 51, 255)');
  });

  it('rgba(0%, 20%, 100%, 0.42)', () => {
    assert.strictEqual(
      resolve('rgba(0%, 20%, 100%, 0.42)'),
      'rgba(0, 51, 255, 0.42)'
    );
  });

  it('rgba(0%, 20%, 100%, 0)', () => {
    assert.strictEqual(
      resolve('rgba(0%, 20%, 100%, 0)'),
      'rgba(0, 51, 255, 0)'
    );
  });

  it('rgba(0%, 20%, 100%, -0.1)', () => {
    assert.strictEqual(
      resolve('rgba(0%, 20%, 100%, -0.1)'),
      'rgba(0, 51, 255, 0)'
    );
  });

  it('rgba(0%, 20%, 100%, -139)', () => {
    assert.strictEqual(
      resolve('rgba(0%, 20%, 100%, -139)'),
      'rgba(0, 51, 255, 0)'
    );
  });

  it('rgba(255, 255, 255, 0%)', () => {
    assert.strictEqual(
      resolve('rgba(255, 255, 255, 0%)'),
      'rgba(255, 255, 255, 0)'
    );
  });

  it('rgba(0%, 0%, 0%, 0%)', () => {
    assert.strictEqual(resolve('rgba(0%, 0%, 0%, 0%)'), 'rgba(0, 0, 0, 0)');
  });

  it('rgba(0%, 0%, 0%)', () => {
    assert.strictEqual(resolve('rgba(0%, 0%, 0%)'), 'rgb(0, 0, 0)');
  });

  it('rgba(0, 0, 0)', () => {
    assert.strictEqual(resolve('rgba(0, 0, 0)'), 'rgb(0, 0, 0)');
  });

  it.skip('rgb(calc(infinity), 0, 0)', () => {
    assert.strictEqual(resolve('rgb(calc(infinity), 0, 0)'), 'rgb(255, 0, 0)');
  });

  it.skip('rgb(0, calc(infinity), 0)', () => {
    assert.strictEqual(resolve('rgb(0, calc(infinity), 0)'), 'rgb(0, 255, 0)');
  });

  it.skip('rgb(0, 0, calc(infinity))', () => {
    assert.strictEqual(resolve('rgb(0, 0, calc(infinity))'), 'rgb(0, 0, 255)');
  });

  it.skip('rgba(0, 0, 0, calc(infinity))', () => {
    assert.strictEqual(
      resolve('rgba(0, 0, 0, calc(infinity))'),
      'rgb(0, 0, 0)'
    );
  });

  it.skip('rgb(calc(-infinity), 0, 0)', () => {
    assert.strictEqual(resolve('rgb(calc(-infinity), 0, 0)'), 'rgb(0, 0, 0)');
  });

  it.skip('rgb(0, calc(-infinity), 0)', () => {
    assert.strictEqual(resolve('rgb(0, calc(-infinity), 0)'), 'rgb(0, 0, 0)');
  });

  it.skip('rgb(0, 0, calc(-infinity))', () => {
    assert.strictEqual(resolve('rgb(0, 0, calc(-infinity))'), 'rgb(0, 0, 0)');
  });

  it.skip('rgba(0, 0, 0, calc(-infinity))', () => {
    assert.strictEqual(
      resolve('rgba(0, 0, 0, calc(-infinity))'),
      'rgba(0, 0, 0, 0)'
    );
  });

  it.skip('rgb(calc(NaN), 0, 0)', () => {
    assert.strictEqual(resolve('rgb(calc(NaN), 0, 0)'), 'rgb(0, 0, 0)');
  });

  it.skip('rgb(0, calc(NaN), 0)', () => {
    assert.strictEqual(resolve('rgb(0, calc(NaN), 0)'), 'rgb(0, 0, 0)');
  });

  it.skip('rgb(0, 0, calc(NaN))', () => {
    assert.strictEqual(resolve('rgb(0, 0, calc(NaN))'), 'rgb(0, 0, 0)');
  });

  it.skip('rgba(0, 0, 0, calc(NaN))', () => {
    assert.strictEqual(resolve('rgba(0, 0, 0, calc(NaN))'), 'rgba(0, 0, 0, 0)');
  });

  it.skip('rgb(calc(0 / 0), 0, 0)', () => {
    assert.strictEqual(resolve('rgb(calc(0 / 0), 0, 0)'), 'rgb(0, 0, 0)');
  });

  it.skip('rgb(0, calc(0 / 0), 0)', () => {
    assert.strictEqual(resolve('rgb(0, calc(0 / 0), 0)'), 'rgb(0, 0, 0)');
  });

  it.skip('rgb(0, 0, calc(0 / 0))', () => {
    assert.strictEqual(resolve('rgb(0, 0, calc(0 / 0))'), 'rgb(0, 0, 0)');
  });

  it.skip('rgba(0, 0, 0, calc(0 / 0))', () => {
    assert.strictEqual(
      resolve('rgba(0, 0, 0, calc(0 / 0))'),
      'rgba(0, 0, 0, 0)'
    );
  });

  it.skip('rgb(var(--high), 0, 0)', () => {
    assert.strictEqual(resolve('rgb(var(--high), 0, 0)'), 'rgb(255, 0, 0)');
  });

  it.skip('rgb(var(--negative), 64, 128)', () => {
    assert.strictEqual(
      resolve('rgb(var(--negative), 64, 128)'),
      'rgb(0, 64, 128)'
    );
  });

  it.skip('rgb(calc(50% + (sign(1em - 10px) * 10%)), 0%, 0%, 50%)', () => {
    assert.strictEqual(
      resolve('rgb(calc(50% + (sign(1em - 10px) * 10%)), 0%, 0%, 50%)'),
      'rgba(153, 0, 0, 0.5)'
    );
  });

  it.skip('rgba(calc(50% + (sign(1em - 10px) * 10%)), 0%, 0%, 50%)', () => {
    assert.strictEqual(
      resolve('rgba(calc(50% + (sign(1em - 10px) * 10%)), 0%, 0%, 50%)'),
      'rgba(153, 0, 0, 0.5)'
    );
  });

  it.skip('rgb(calc(50 + (sign(1em - 10px) * 10)), 0, 0, 0.5)', () => {
    assert.strictEqual(
      resolve('rgb(calc(50 + (sign(1em - 10px) * 10)), 0, 0, 0.5)'),
      'rgba(60, 0, 0, 0.5)'
    );
  });

  it.skip('rgba(calc(50 + (sign(1em - 10px) * 10)), 0, 0, 0.5)', () => {
    assert.strictEqual(
      resolve('rgba(calc(50 + (sign(1em - 10px) * 10)), 0, 0, 0.5)'),
      'rgba(60, 0, 0, 0.5)'
    );
  });

  it.skip('rgb(0%, 0%, 0%, calc(50% + (sign(1em - 10px) * 10%)))', () => {
    assert.strictEqual(
      resolve('rgb(0%, 0%, 0%, calc(50% + (sign(1em - 10px) * 10%)))'),
      'rgba(0, 0, 0, 0.6)'
    );
  });

  it.skip('rgba(0%, 0%, 0%, calc(50% + (sign(1em - 10px) * 10%)))', () => {
    assert.strictEqual(
      resolve('rgba(0%, 0%, 0%, calc(50% + (sign(1em - 10px) * 10%)))'),
      'rgba(0, 0, 0, 0.6)'
    );
  });

  it.skip('rgb(0, 0, 0, calc(0.75 + (sign(1em - 10px) * 0.1)))', () => {
    assert.strictEqual(
      resolve('rgb(0, 0, 0, calc(0.75 + (sign(1em - 10px) * 0.1)))'),
      'rgba(0, 0, 0, 0.85)'
    );
  });

  it.skip('rgba(0, 0, 0, calc(0.75 + (sign(1em - 10px) * 0.1)))', () => {
    assert.strictEqual(
      resolve('rgba(0, 0, 0, calc(0.75 + (sign(1em - 10px) * 0.1)))'),
      'rgba(0, 0, 0, 0.85)'
    );
  });

  it.skip('rgb(calc(50% + (sign(1em - 10px) * 10%)) 0% 0% / 50%)', () => {
    assert.strictEqual(
      resolve('rgb(calc(50% + (sign(1em - 10px) * 10%)) 0% 0% / 50%)'),
      'rgba(153, 0, 0, 0.5)'
    );
  });

  it.skip('rgba(calc(50% + (sign(1em - 10px) * 10%)) 0% 0% / 50%)', () => {
    assert.strictEqual(
      resolve('rgba(calc(50% + (sign(1em - 10px) * 10%)) 0% 0% / 50%)'),
      'rgba(153, 0, 0, 0.5)'
    );
  });

  it.skip('rgb(calc(50 + (sign(1em - 10px) * 10)) 0 0 / 0.5)', () => {
    assert.strictEqual(
      resolve('rgb(calc(50 + (sign(1em - 10px) * 10)) 0 0 / 0.5)'),
      'rgba(60, 0, 0, 0.5)'
    );
  });

  it.skip('rgba(calc(50 + (sign(1em - 10px) * 10)) 0 0 / 0.5)', () => {
    assert.strictEqual(
      resolve('rgba(calc(50 + (sign(1em - 10px) * 10)) 0 0 / 0.5)'),
      'rgba(60, 0, 0, 0.5)'
    );
  });

  it.skip('rgb(0% 0% 0% / calc(50% + (sign(1em - 10px) * 10%)))', () => {
    assert.strictEqual(
      resolve('rgb(0% 0% 0% / calc(50% + (sign(1em - 10px) * 10%)))'),
      'rgba(0, 0, 0, 0.6)'
    );
  });

  it.skip('rgba(0% 0% 0% / calc(50% + (sign(1em - 10px) * 10%)))', () => {
    assert.strictEqual(
      resolve('rgba(0% 0% 0% / calc(50% + (sign(1em - 10px) * 10%)))'),
      'rgba(0, 0, 0, 0.6)'
    );
  });

  it.skip('rgb(0 0 0 / calc(0.75 + (sign(1em - 10px) * 0.1)))', () => {
    assert.strictEqual(
      resolve('rgb(0 0 0 / calc(0.75 + (sign(1em - 10px) * 0.1)))'),
      'rgba(0, 0, 0, 0.85)'
    );
  });

  it.skip('rgba(0 0 0 / calc(0.75 + (sign(1em - 10px) * 0.1)))', () => {
    assert.strictEqual(
      resolve('rgba(0 0 0 / calc(0.75 + (sign(1em - 10px) * 0.1)))'),
      'rgba(0, 0, 0, 0.85)'
    );
  });

  it.skip('rgba(calc(50% + (sign(1em - 10px) * 10%)) 0 0% / 0.5)', () => {
    assert.strictEqual(
      resolve('rgba(calc(50% + (sign(1em - 10px) * 10%)) 0 0% / 0.5)'),
      'rgba(153, 0, 0, 0.5)'
    );
  });

  it.skip('rgba(0% 0 0% / calc(0.75 + (sign(1em - 10px) * 0.1)))', () => {
    assert.strictEqual(
      resolve('rgba(0% 0 0% / calc(0.75 + (sign(1em - 10px) * 0.1)))'),
      'rgba(0, 0, 0, 0.85)'
    );
  });

  it('rgb(2.5, 3.4, 4.6)', () => {
    assert.ok(
      ['rgb(3, 3, 5)', 'rgb(2.5, 3.4, 4.6)'].includes(
        resolve('rgb(2.5, 3.4, 4.6)')
      )
    );
  });
});

describe('WPT: color-computed.html', () => {
  it('transparent', () => {
    assert.strictEqual(resolve('transparent'), 'rgba(0, 0, 0, 0)');
  });

  it('red', () => {
    assert.strictEqual(resolve('red'), 'rgb(255, 0, 0)');
  });

  it('magenta', () => {
    assert.strictEqual(resolve('magenta'), 'rgb(255, 0, 255)');
  });

  it('#234', () => {
    assert.strictEqual(resolve('#234'), 'rgb(34, 51, 68)');
  });

  it('#FEDCBA', () => {
    assert.strictEqual(resolve('#FEDCBA'), 'rgb(254, 220, 186)');
  });

  it('rgb(100%, 0%, 0%)', () => {
    assert.strictEqual(resolve('rgb(100%, 0%, 0%)'), 'rgb(255, 0, 0)');
  });

  it('rgba(2, 3, 4, 50%)', () => {
    assert.strictEqual(resolve('rgba(2, 3, 4, 50%)'), 'rgba(2, 3, 4, 0.5)');
  });

  it('hsl(120, 100%, 50%)', () => {
    assert.strictEqual(resolve('hsl(120, 100%, 50%)'), 'rgb(0, 255, 0)');
  });

  it('hsla(120, 100%, 50%, 0.25)', () => {
    assert.strictEqual(
      resolve('hsla(120, 100%, 50%, 0.25)'),
      'rgba(0, 255, 0, 0.25)'
    );
  });

  it('rgb(-2, 3, 4)', () => {
    assert.strictEqual(resolve('rgb(-2, 3, 4)'), 'rgb(0, 3, 4)');
  });

  it('rgb(100, 200, 300)', () => {
    assert.strictEqual(resolve('rgb(100, 200, 300)'), 'rgb(100, 200, 255)');
  });

  it('rgb(20, 10, 0, -10)', () => {
    assert.strictEqual(resolve('rgb(20, 10, 0, -10)'), 'rgba(20, 10, 0, 0)');
  });

  it('rgb(100%, 200%, 300%)', () => {
    assert.strictEqual(resolve('rgb(100%, 200%, 300%)'), 'rgb(255, 255, 255)');
  });
});
