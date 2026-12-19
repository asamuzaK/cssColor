/**
 * Auto-generated WPT css-color tests
 */

import { assert, describe, it } from 'vitest';
import { resolve } from '../../../src/index.js';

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
