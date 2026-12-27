/**
 * specified-alpha-func.test
 */

/* api */
import { tokenize } from '@csstools/css-tokenizer';
import { afterEach, assert, beforeEach, describe, it } from 'vitest';

/* test */
import { lruCache } from '../src/utils/cache';
import { resolveSpecifiedValue } from '../src/resolvers/specified-value';
import * as specAlphaFunc from '../src/resolvers/specified-alpha-func';

beforeEach(() => {
  lruCache.clear();
});

afterEach(() => {
  lruCache.clear();
});

describe('check alpha tokens', () => {
  const func = specAlphaFunc.checkAlphaTokens;

  it('should return true for valid keywords "none" and "alpha"', () => {
    assert.strictEqual(func(tokenize({ css: 'none' })), true);
    assert.strictEqual(func(tokenize({ css: 'alpha' })), true);
    assert.strictEqual(func(tokenize({ css: 'none alpha' })), true);
  });

  it('should return true when there are no ident tokens', () => {
    assert.strictEqual(func(tokenize({ css: '0.5' })), true);
    assert.strictEqual(func(tokenize({ css: '50%' })), true);
    assert.strictEqual(func(tokenize({ css: 'calc(0.2 + 0.3)' })), true);
    assert.strictEqual(func(tokenize({ css: '' })), true);
  });

  it('should return false when an invalid ident token is present', () => {
    assert.strictEqual(func(tokenize({ css: 'foo' })), false);
    assert.strictEqual(func(tokenize({ css: 'calc(invalid + 1)' })), false);
    assert.strictEqual(func(tokenize({ css: 'NONE' })), false);
    assert.strictEqual(func(tokenize({ css: 'ALPHA' })), false);
  });
});

describe('parse alpha func', () => {
  const func = specAlphaFunc.parseAlphaFunc;

  it('should parse valid alpha() with named color and numeric alpha', () => {
    assert.deepEqual(func('alpha(from rebeccapurple / 0.5)'), [
      'rebeccapurple',
      '0.5'
    ]);
  });

  it('should be case-insensitive for alpha() and from keyword', () => {
    assert.deepEqual(func('ALPHA(FROM rebeccapurple / 50%)'), [
      'rebeccapurple',
      '50%'
    ]);
  });

  it('should parse nested color functions and calc() alpha', () => {
    assert.deepEqual(func('alpha(from rgb(10 20 30) / calc(0.2 + 0.3))'), [
      'rgb(10 20 30)',
      'calc(0.2 + 0.3)'
    ]);
  });

  it('should return null when "/" delimiter is missing or duplicated', () => {
    assert.strictEqual(func('alpha(from rebeccapurple 0.5)'), null);
    assert.strictEqual(func('alpha(from rebeccapurple / 0.5 / 0.2)'), null);
  });

  it('should return null when color or alpha part is empty', () => {
    assert.strictEqual(func('alpha( / 0.5)'), null);
    assert.strictEqual(func('alpha(from rebeccapurple / )'), null);
    assert.strictEqual(func('alpha(from rebeccapurple)'), null);
  });

  it('should return null when color part does not have 2 parts', () => {
    assert.strictEqual(func('alpha(rebeccapurple / 0.5)'), null);
    assert.strictEqual(func('alpha(from red green / 0.5)'), null);
  });

  it('should return null when "from" keyword is missing or invalid', () => {
    assert.strictEqual(func('alpha(to rebeccapurple / 0.5)'), null);
  });

  it('should return null when alpha part has multiple space-separated parts', () => {
    assert.strictEqual(func('alpha(from rebeccapurple / 0.5 0.2)'), null);
    assert.strictEqual(func('alpha(from rebeccapurple / none 0.5)'), null);
    assert.strictEqual(
      func('alpha(from rebeccapurple / calc(0.2 + 0.3) extra)'),
      null
    );
  });

  it('should return null when alpha tokens are invalid', () => {
    assert.strictEqual(func('alpha(from rebeccapurple / foo)'), null);
    assert.strictEqual(
      func('alpha(from rebeccapurple / calc(invalid + 1))'),
      null
    );
    assert.strictEqual(func('alpha(from rebeccapurple / NONE)'), null);
    assert.strictEqual(func('alpha(from rebeccapurple / ALPHA)'), null);
  });
});

describe('resolve alpha value', () => {
  const func = specAlphaFunc.resolveAlphaValue;

  it('should return lowercase keyword for none and alpha', () => {
    assert.strictEqual(func('none'), 'none');
    assert.strictEqual(func('NONE'), 'none');
    assert.strictEqual(func('alpha'), 'alpha');
    assert.strictEqual(func('ALPHA'), 'alpha');
  });

  it('should normalize finite numeric alpha values', () => {
    assert.strictEqual(func('0.5'), '0.5');
    assert.strictEqual(func('00.50'), '0.5');
    assert.strictEqual(func('1'), '1');
    assert.strictEqual(func('0'), '0');
  });

  it('should normalize finite percentage alpha values', () => {
    assert.strictEqual(func('50%'), '50%');
    assert.strictEqual(func('050%'), '50%');
    assert.strictEqual(func('125%'), '125%');
  });

  it('should resolve calc() expressions via resolveCalcFromTokens', () => {
    assert.strictEqual(func('calc(0.2 + 0.3)'), 'calc(0.5)');
    assert.strictEqual(func('calc(50% / 2)'), 'calc(25%)');
  });
});

describe('resolve alpha func', () => {
  const func = (value: string, opt?: any) =>
    specAlphaFunc.resolveAlphaFunc(value, resolveSpecifiedValue, opt);

  it('should throw when value is not a string', () => {
    assert.throws(() => func(null as any), TypeError);
    assert.throws(() => func(undefined as any), TypeError);
  });

  it('should return empty string for empty or whitespace-only input', () => {
    assert.strictEqual(func(''), '');
    assert.strictEqual(func('   '), '');
  });

  it('should resolve alpha() with named color and numeric alpha', () => {
    assert.strictEqual(
      func('alpha(from rebeccapurple / 0.5)'),
      'alpha(from rebeccapurple / 0.5)'
    );
  });

  it('should trim surrounding whitespace', () => {
    assert.strictEqual(
      func('  alpha(from rebeccapurple / 0.5)  '),
      'alpha(from rebeccapurple / 0.5)'
    );
  });

  it('should be case-insensitive for alpha() and from keyword', () => {
    assert.strictEqual(
      func('ALPHA(FROM rebeccapurple / 0.5)'),
      'alpha(from rebeccapurple / 0.5)'
    );
  });

  it('should resolve alpha() with percentage alpha', () => {
    assert.strictEqual(
      func('alpha(from rebeccapurple / 50%)'),
      'alpha(from rebeccapurple / 50%)'
    );
  });

  it('should resolve alpha() with none alpha', () => {
    assert.strictEqual(
      func('alpha(from rebeccapurple / none)'),
      'alpha(from rebeccapurple / none)'
    );
  });

  it('should resolve alpha() with calc() alpha expression', () => {
    assert.strictEqual(
      func('alpha(from rebeccapurple / calc(0.2 + 0.3))'),
      'alpha(from rebeccapurple / calc(0.5))'
    );
  });

  it('should resolve alpha() with #rrggbb origin color', () => {
    assert.strictEqual(
      func('alpha(from #ff00aa / 0.5)'),
      'alpha(from rgb(255, 0, 170) / 0.5)'
    );
  });

  it('should resolve alpha() with hsl() origin color', () => {
    assert.strictEqual(
      func('alpha(from hsl(120deg 50% 25%) / 0.75)'),
      'alpha(from rgb(32, 96, 32) / 0.75)'
    );
  });

  it('should pass options with format VAL_SPEC to resolver', () => {
    assert.strictEqual(
      func('alpha(from light-dark(green, red) / 0.5)', {
        colorScheme: 'dark'
      }),
      'alpha(from light-dark(green, red) / 0.5)'
    );
  });

  it('should return empty string when "/" delimiter is missing or duplicated', () => {
    assert.strictEqual(func('alpha(from rebeccapurple 0.5)'), '');
    assert.strictEqual(func('alpha(from rebeccapurple / 0.5 / 0.2)'), '');
  });

  it('should return empty string when color or alpha part is empty', () => {
    assert.strictEqual(func('alpha( / 0.5)'), '');
    assert.strictEqual(func('alpha(from rebeccapurple / )'), '');
    assert.strictEqual(func('alpha(from rebeccapurple)'), '');
  });

  it('should return empty string when color part does not have 2 parts', () => {
    assert.strictEqual(func('alpha(rebeccapurple / 0.5)'), '');
    assert.strictEqual(func('alpha(from red green / 0.5)'), '');
  });

  it('should return empty string when "from" keyword is missing or invalid', () => {
    assert.strictEqual(func('alpha(to rebeccapurple / 0.5)'), '');
  });

  it('should return empty string when resolver returns empty string', () => {
    assert.strictEqual(func('alpha(from unknowncolor / 0.5)'), '');
  });

  it('should resolve alpha() with alpha keyword', () => {
    assert.strictEqual(
      func('alpha(from rebeccapurple / alpha)'),
      'alpha(from rebeccapurple / alpha)'
    );
  });

  it('should use lruCache on repeated calls', () => {
    const css = 'alpha(from rebeccapurple / 0.5)';
    const first = func(css);
    assert.strictEqual(first, 'alpha(from rebeccapurple / 0.5)');

    const second = func(css);
    assert.strictEqual(second, 'alpha(from rebeccapurple / 0.5)');
  });
});
