/**
 * Auto-generated WPT css-color tests
 */

import { assert, describe, it } from 'vitest';
import { resolve } from '../../../src/index.js';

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
