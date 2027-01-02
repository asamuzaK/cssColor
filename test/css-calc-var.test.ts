/**
 * css-calc.test
 */

/* api */
import { afterEach, assert, beforeEach, describe, it } from 'vitest';
import { tokenize } from '@csstools/css-tokenizer';

/* test */
import { lruCache } from '../src/utils/cache';
import * as css from '../src/utils/css-calc-var';

beforeEach(() => {
  lruCache.clear();
});

afterEach(() => {
  lruCache.clear();
});

describe('parse term', () => {
  const func = css.parseTerm;

  it('should parse number type directly', () => {
    assert.deepEqual(func(10), { num: 10, unit: '' });
    assert.deepEqual(func(-42), { num: -42, unit: '' });
  });

  it('should return null for non-string/non-number inputs', () => {
    assert.strictEqual(func(null as any), null);
    assert.strictEqual(func(undefined as any), null);
    assert.strictEqual(func({} as any), null);
  });

  it('should parse number terms', () => {
    assert.deepEqual(func('10'), { num: 10, unit: '' });
    assert.deepEqual(func('-5.5'), { num: -5.5, unit: '' });
  });

  it('should parse dimension terms', () => {
    assert.deepEqual(func('10px'), { num: 10, unit: 'px' });
    assert.deepEqual(func('2em'), { num: 2, unit: 'em' });
  });

  it('should parse percentage terms', () => {
    assert.deepEqual(func('50%'), { num: 50, unit: '%' });
  });

  it('should return null for invalid or multi-token terms', () => {
    assert.strictEqual(func('min(1px)'), null);
    assert.strictEqual(func('10px + 20px'), null);
    assert.strictEqual(func(''), null);
  });

  it('should return null for non-numeric/non-dimension single tokens', () => {
    assert.strictEqual(func('foo'), null, 'ident token');
    assert.strictEqual(func('+'), null, 'delim token');
  });
});

describe('Calculator', () => {
  const { Calculator } = css;

  it('should create instance', () => {
    const cal = new Calculator();
    assert.strictEqual(cal instanceof Calculator, true, 'instance');
    assert.strictEqual(cal.hasNum, false, 'hasNum');
    assert.deepEqual(cal.numSum, [], 'numSum');
    assert.deepEqual(cal.numMul, [], 'numMul');
    assert.strictEqual(cal.hasPct, false, 'hasPct');
    assert.deepEqual(cal.pctSum, [], 'pctSum');
    assert.deepEqual(cal.pctMul, [], 'pctMul');
    assert.strictEqual(cal.hasDim, false, 'hasDim');
    assert.deepEqual(cal.dimSum, [], 'dimSum');
    assert.deepEqual(cal.dimSub, [], 'dimSub');
    assert.deepEqual(cal.dimMul, [], 'dimMul');
    assert.deepEqual(cal.dimDiv, [], 'dimDiv');
    assert.strictEqual(cal.hasEtc, false, 'hasEtc');
    assert.deepEqual(cal.etcSum, [], 'etcSum');
    assert.deepEqual(cal.etcSub, [], 'etcSub');
    assert.deepEqual(cal.etcMul, [], 'etcMul');
    assert.deepEqual(cal.etcDiv, [], 'etcDiv');
    assert.strictEqual(typeof cal.clear, 'function', 'clear');
    assert.strictEqual(typeof cal.sort, 'function', 'sort');
    assert.strictEqual(typeof cal.multiply, 'function', 'multiply');
    assert.strictEqual(typeof cal.sum, 'function', 'sum');
  });

  it('should get/set values', () => {
    const cal = new Calculator();
    cal.hasNum = true;
    assert.strictEqual(cal.hasNum, true, 'hasNum');
    cal.numSum.push(10, -10);
    assert.deepEqual(cal.numSum, [10, -10], 'numSum');
    cal.numMul.push(10, -10, 1 / 10);
    assert.deepEqual(cal.numMul, [10, -10, 0.1], 'numMul');
    cal.hasPct = true;
    assert.strictEqual(cal.hasPct, true, 'hasPct');
    cal.pctSum.push(10, -10);
    assert.deepEqual(cal.pctSum, [10, -10], 'pctSum');
    cal.pctMul.push(10, -10, 1 / 10);
    assert.deepEqual(cal.pctMul, [10, -10, 0.1], 'pctMul');
    cal.hasDim = true;
    assert.strictEqual(cal.hasDim, true, 'hasDim');
    cal.dimSum.push('10px', '-10px');
    assert.deepEqual(cal.dimSum, ['10px', '-10px'], 'dimSum');
    cal.dimSub.push('10px', '-1em');
    assert.deepEqual(cal.dimSub, ['10px', '-1em'], 'dimSub');
    cal.dimMul.push('10px', '-10px');
    assert.deepEqual(cal.dimMul, ['10px', '-10px'], 'dimMul');
    cal.dimDiv.push('10px', '-1em');
    assert.deepEqual(cal.dimDiv, ['10px', '-1em'], 'dimDiv');
    cal.hasEtc = true;
    assert.strictEqual(cal.hasEtc, true, 'hasEtc');
    cal.etcSum.push('r', 'g', 'b', 'alpha');
    assert.deepEqual(cal.etcSum, ['r', 'g', 'b', 'alpha'], 'etcSum');
    cal.etcSub.push('r', 'g', 'b', 'alpha');
    assert.deepEqual(cal.etcSub, ['r', 'g', 'b', 'alpha'], 'etcSub');
    cal.etcMul.push('r', 'g', 'b', 'alpha');
    assert.deepEqual(cal.etcMul, ['r', 'g', 'b', 'alpha'], 'etcMul');
    cal.etcDiv.push('r', 'g', 'b', 'alpha');
    assert.deepEqual(cal.etcDiv, ['r', 'g', 'b', 'alpha'], 'etcDiv');
  });

  it('should clear values', () => {
    const cal = new Calculator();
    cal.hasNum = true;
    cal.numSum.push(10, -10);
    cal.numMul.push(10, -10, 1 / 10);
    cal.hasPct = true;
    cal.pctSum.push(10, -10);
    cal.pctMul.push(10, -10, 1 / 10);
    cal.hasDim = true;
    cal.dimSum.push('10px', '-10px');
    cal.dimSub.push('10px', '-10px');
    cal.dimMul.push('10px', '-10px');
    cal.dimDiv.push('10px', '-10px');
    cal.hasEtc = true;
    cal.etcSum.push('r', 'g', 'b', 'alpha');
    cal.etcSub.push('r', 'g', 'b', 'alpha');
    cal.etcMul.push('r', 'g', 'b', 'alpha');
    cal.etcDiv.push('r', 'g', 'b', 'alpha');
    cal.clear();
    assert.strictEqual(cal.hasNum, false, 'hasNum');
    assert.deepEqual(cal.numSum, [], 'numSum');
    assert.deepEqual(cal.numMul, [], 'numMul');
    assert.strictEqual(cal.hasPct, false, 'hasPct');
    assert.deepEqual(cal.pctSum, [], 'pctSum');
    assert.deepEqual(cal.pctMul, [], 'pctMul');
    assert.strictEqual(cal.hasDim, false, 'hasDim');
    assert.deepEqual(cal.dimSum, [], 'dimSum');
    assert.deepEqual(cal.dimSub, [], 'dimSub');
    assert.deepEqual(cal.dimMul, [], 'dimMul');
    assert.deepEqual(cal.dimDiv, [], 'dimDiv');
    assert.strictEqual(cal.hasEtc, false, 'hasEtc');
    assert.deepEqual(cal.etcSum, [], 'etcSum');
    assert.deepEqual(cal.etcSub, [], 'etcSub');
    assert.deepEqual(cal.etcMul, [], 'etcMul');
    assert.deepEqual(cal.etcDiv, [], 'etcDiv');
  });

  it('should sort values', () => {
    const cal = new Calculator();
    const res = cal.sort();
    assert.deepEqual(res, [], 'result');
  });

  it('should sort values', () => {
    const cal = new Calculator();
    const res = cal.sort([1, -1, 3, 5, 2, 2, 4]);
    assert.deepEqual(res, [-1, 1, 2, 2, 3, 4, 5], 'result');
  });

  it('should sort values', () => {
    const cal = new Calculator();
    const res = cal.sort(['-1px', '3px', '5em', '2em', '2em', '4px', '1vw']);
    assert.deepEqual(
      res,
      ['2em', '2em', '5em', '-1px', '3px', '4px', '1vw'],
      'result'
    );
  });

  it('should get empty string', () => {
    const cal = new Calculator();
    const res = cal.multiply();
    assert.strictEqual(res, '', 'result');
  });

  it('should multiply values', () => {
    const cal = new Calculator();
    cal.hasNum = true;
    cal.numMul.push(10, -10, 1 / 10);
    cal.hasPct = true;
    cal.pctMul.push(10, -10, 1 / 10);
    cal.hasDim = true;
    cal.dimMul.push('10px', '-10px');
    cal.dimDiv.push('10px', '-10px');
    cal.hasEtc = true;
    cal.etcMul.push('r', 'g', 'b', 'alpha');
    cal.etcDiv.push('r', 'g', 'b', 'alpha');
    const res = cal.multiply();
    assert.strictEqual(
      res,
      '100% * (-10px * 10px / (-10px * 10px)) * alpha * b * g * r / (alpha * b * g * r)',
      'result'
    );
  });

  it('should multiply values', () => {
    const cal = new Calculator();
    cal.hasNum = true;
    cal.numMul.push(10, 2, 1 / 3);
    const res = cal.multiply();
    assert.strictEqual(res, '6.66667', 'result');
  });

  it('should multiply values', () => {
    const cal = new Calculator();
    cal.hasNum = true;
    cal.numMul.push(10, 0, 1 / 10);
    const res = cal.multiply();
    assert.strictEqual(res, '0', 'result');
  });

  it('should multiply values', () => {
    const cal = new Calculator();
    cal.hasNum = true;
    cal.numMul.push(10, Infinity, 1 / 10);
    const res = cal.multiply();
    assert.strictEqual(res, 'Infinity', 'result');
  });

  it('should multiply values', () => {
    const cal = new Calculator();
    cal.hasNum = true;
    cal.numMul.push(10, NaN, 1 / 10);
    const res = cal.multiply();
    assert.strictEqual(res, 'NaN', 'result');
  });

  it('should multiply values', () => {
    const cal = new Calculator();
    cal.hasPct = true;
    cal.pctMul.push(10, -10, 1 / 10);
    cal.hasDim = true;
    cal.dimMul.push('10px', '-10px');
    cal.hasEtc = true;
    cal.etcMul.push('r', 'g', 'b', 'alpha');
    const res = cal.multiply();
    assert.strictEqual(
      res,
      '-10% * (-10px * 10px) * alpha * b * g * r',
      'result'
    );
  });

  it('should multiply values', () => {
    const cal = new Calculator();
    cal.hasPct = true;
    cal.pctMul.push(10, -10, 1 / 10);
    cal.hasDim = true;
    cal.dimMul.push('10px');
    cal.hasEtc = true;
    cal.etcMul.push('r');
    const res = cal.multiply();
    assert.strictEqual(res, '-10% * 10px * r', 'result');
  });

  it('should multiply values', () => {
    const cal = new Calculator();
    cal.hasPct = true;
    cal.pctMul.push(10, -10, 1 / 10);
    cal.hasDim = true;
    cal.dimDiv.push('10px', '-10px');
    cal.hasEtc = true;
    cal.etcDiv.push('r', 'g', 'b', 'alpha');
    const res = cal.multiply();
    assert.strictEqual(
      res,
      '-10% / (-10px * 10px) / (alpha * b * g * r)',
      'result'
    );
  });

  it('should multiply values', () => {
    const cal = new Calculator();
    cal.hasPct = true;
    cal.pctMul.push(10, -10, 1 / 10);
    cal.hasDim = true;
    cal.dimDiv.push('10px');
    cal.hasEtc = true;
    cal.etcDiv.push('r');
    const res = cal.multiply();
    assert.strictEqual(res, '-10% / 10px / r', 'result');
  });

  it('should multiply values', () => {
    const cal = new Calculator();
    cal.hasPct = true;
    cal.pctMul.push(10, 0, 1 / 10);
    const res = cal.multiply();
    assert.strictEqual(res, '0%', 'result');
  });

  it('should multiply values', () => {
    const cal = new Calculator();
    cal.hasPct = true;
    cal.pctMul.push(10, Infinity, 1 / 10);
    const res = cal.multiply();
    assert.strictEqual(res, 'Infinity', 'result');
  });

  it('should multiply values', () => {
    const cal = new Calculator();
    cal.hasPct = true;
    cal.pctMul.push(10, NaN, 1 / 10);
    const res = cal.multiply();
    assert.strictEqual(res, 'NaN', 'result');
  });

  it('should multiply values', () => {
    const cal = new Calculator();
    cal.hasNum = true;
    cal.numMul.push(10, -10, 1 / 10);
    cal.hasDim = true;
    cal.dimMul.push('10px', '-10px');
    cal.dimDiv.push('10px', '-10px');
    cal.hasEtc = true;
    cal.etcMul.push('r', 'g', 'b', 'alpha');
    cal.etcDiv.push('r', 'g', 'b', 'alpha');
    const res = cal.multiply();
    assert.strictEqual(
      res,
      '(-10 * -10px * 10px / (-10px * 10px)) * alpha * b * g * r / (alpha * b * g * r)',
      'result'
    );
  });

  it('should multiply values', () => {
    const cal = new Calculator();
    cal.hasPct = true;
    cal.pctMul.push(10, -10, 1 / 10);
    cal.hasDim = true;
    cal.dimMul.push('10px', '-10px');
    cal.dimDiv.push('10px');
    cal.hasEtc = true;
    cal.etcMul.push('r', 'g', 'b', 'alpha');
    cal.etcDiv.push('r', 'g', 'b', 'alpha');
    const res = cal.multiply();
    assert.strictEqual(
      res,
      '-10% * (-10px * 10px / 10px) * alpha * b * g * r / (alpha * b * g * r)',
      'result'
    );
  });

  it('should multiply values', () => {
    const cal = new Calculator();
    cal.hasNum = true;
    cal.numMul.push(10, -10, 1 / 10);
    cal.hasDim = true;
    cal.dimMul.push('10px', '-10px');
    cal.dimDiv.push('10px');
    cal.hasEtc = true;
    cal.etcMul.push('r', 'g', 'b', 'alpha');
    cal.etcDiv.push('r', 'g', 'b', 'alpha');
    const res = cal.multiply();
    assert.strictEqual(
      res,
      '(-10 * -10px * 10px / 10px) * alpha * b * g * r / (alpha * b * g * r)',
      'result'
    );
  });

  it('should multiply values', () => {
    const cal = new Calculator();
    cal.hasNum = true;
    cal.numMul.push(10, -10, 1 / 10);
    cal.hasDim = true;
    cal.dimMul.push('10px', '-10px');
    cal.hasEtc = true;
    cal.etcMul.push('r', 'g', 'b', 'alpha');
    const res = cal.multiply();
    assert.strictEqual(
      res,
      '(-10 * -10px * 10px) * alpha * b * g * r',
      'result'
    );
  });

  it('should multiply values', () => {
    const cal = new Calculator();
    cal.hasNum = true;
    cal.numMul.push(10, -10, 1 / 10);
    cal.hasDim = true;
    cal.dimMul.push('10px');
    cal.hasEtc = true;
    cal.etcMul.push('r');
    const res = cal.multiply();
    assert.strictEqual(res, '-100px * r', 'result');
  });

  it('should multiply values', () => {
    const cal = new Calculator();
    cal.hasNum = true;
    cal.numMul.push(10, -10, 1 / 10);
    cal.hasDim = true;
    cal.dimDiv.push('10px', '-10px');
    cal.hasEtc = true;
    cal.etcDiv.push('r', 'g', 'b', 'alpha');
    const res = cal.multiply();
    assert.strictEqual(
      res,
      '(-10 / (-10px * 10px)) / (alpha * b * g * r)',
      'result'
    );
  });

  it('should multiply values', () => {
    const cal = new Calculator();
    cal.hasDim = true;
    cal.dimMul.push('10px');
    const res = cal.multiply();
    assert.strictEqual(res, '10px', 'result');
  });

  it('should multiply values', () => {
    const cal = new Calculator();
    cal.hasPct = true;
    cal.pctMul.push(10, 0, 1 / 10);
    cal.hasDim = true;
    cal.dimMul.push('10px');
    const res = cal.multiply();
    assert.strictEqual(res, '0% * 10px', 'result');
  });

  it('should multiply values', () => {
    const cal = new Calculator();
    cal.hasNum = true;
    cal.numMul.push(10, NaN, 1 / 10);
    cal.hasDim = true;
    cal.dimMul.push('10px');
    const res = cal.multiply();
    assert.strictEqual(res, 'NaN * 10px', 'result');
  });

  it('should multiply values', () => {
    const cal = new Calculator();
    cal.hasNum = true;
    cal.numMul.push(10, Infinity, 1 / 10);
    cal.hasDim = true;
    cal.dimMul.push('10px');
    const res = cal.multiply();
    assert.strictEqual(res, 'Infinity * 10px', 'result');
  });

  it('should multiply values', () => {
    const cal = new Calculator();
    cal.hasNum = true;
    cal.numMul.push(10, -Infinity, 1 / 10);
    cal.hasDim = true;
    cal.dimMul.push('10px');
    const res = cal.multiply();
    assert.strictEqual(res, '-Infinity * 10px', 'result');
  });

  it('should multiply values', () => {
    const cal = new Calculator();
    cal.hasNum = true;
    cal.numMul.push(10, -10, 1 / 10);
    cal.hasDim = true;
    cal.dimDiv.push('10px');
    cal.hasEtc = true;
    cal.etcDiv.push('r');
    const res = cal.multiply();
    assert.strictEqual(res, '(-10 / 10px) / r', 'result');
  });

  it('should multiply values', () => {
    const cal = new Calculator();
    cal.hasDim = true;
    cal.dimMul.push('10px');
    cal.hasEtc = true;
    cal.etcDiv.push('r');
    const res = cal.multiply();
    assert.strictEqual(res, '10px / r', 'result');
  });

  it('should multiply values', () => {
    const cal = new Calculator();
    cal.hasDim = true;
    cal.dimDiv.push('10px');
    cal.hasEtc = true;
    cal.etcDiv.push('r');
    const res = cal.multiply();
    assert.strictEqual(res, '1 / 10px / r', 'result');
  });

  it('should multiply values', () => {
    const cal = new Calculator();
    cal.hasNum = true;
    cal.numMul.push(10, -10, 1 / 10);
    cal.hasEtc = true;
    cal.etcMul.push('r', 'g', 'b', 'alpha');
    cal.etcDiv.push('r', 'g', 'b', 'alpha');
    const res = cal.multiply();
    assert.strictEqual(
      res,
      '-10 * alpha * b * g * r / (alpha * b * g * r)',
      'result'
    );
  });

  it('should multiply values', () => {
    const cal = new Calculator();
    cal.hasNum = true;
    cal.numMul.push(10, -10, 1 / 10);
    cal.hasEtc = true;
    cal.etcMul.push('r', 'g', 'b', 'alpha');
    cal.etcDiv.push('r');
    const res = cal.multiply();
    assert.strictEqual(res, '-10 * alpha * b * g * r / r', 'result');
  });

  it('should multiply values', () => {
    const cal = new Calculator();
    cal.hasEtc = true;
    cal.etcMul.push('r', 'g', 'b', 'alpha');
    cal.etcDiv.push('r');
    const res = cal.multiply();
    assert.strictEqual(res, 'alpha * b * g * r / r', 'result');
  });

  it('should multiply values', () => {
    const cal = new Calculator();
    cal.hasEtc = true;
    cal.etcDiv.push('r', 'g');
    const res = cal.multiply();
    assert.strictEqual(res, '1 / (g * r)', 'result');
  });

  it('should multiply values', () => {
    const cal = new Calculator();
    cal.hasEtc = true;
    cal.etcDiv.push('r');
    const res = cal.multiply();
    assert.strictEqual(res, '1 / r', 'result');
  });

  it('should get empty string', () => {
    const cal = new Calculator();
    const res = cal.sum();
    assert.strictEqual(res, '', 'result');
  });

  it('should sum values', () => {
    const cal = new Calculator();
    cal.hasNum = true;
    cal.numSum.push(20, -10);
    cal.hasPct = true;
    cal.pctSum.push(20, -10);
    cal.hasDim = true;
    cal.dimSum.push('30px', '-10px');
    cal.dimSub.push('20px', '-10px');
    cal.hasEtc = true;
    cal.etcSum.push('r', 'g', 'b');
    cal.etcSub.push('r', 'alpha');
    const res = cal.sum();
    assert.strictEqual(
      res,
      '10 + 10% + 10px + (b + g + r) - (alpha + r)',
      'result'
    );
  });

  it('should sum values', () => {
    const cal = new Calculator();
    cal.hasNum = true;
    cal.numSum.push(20, Infinity);
    const res = cal.sum();
    assert.strictEqual(res, 'Infinity', 'result');
  });

  it('should sum values', () => {
    const cal = new Calculator();
    cal.hasNum = true;
    cal.numSum.push(20, NaN);
    const res = cal.sum();
    assert.strictEqual(res, 'NaN', 'result');
  });

  it('should sum values', () => {
    const cal = new Calculator();
    cal.hasPct = true;
    cal.pctSum.push(20, Infinity);
    const res = cal.sum();
    assert.strictEqual(res, 'Infinity', 'result');
  });

  it('should sum values', () => {
    const cal = new Calculator();
    cal.hasPct = true;
    cal.pctSum.push(20, NaN);
    const res = cal.sum();
    assert.strictEqual(res, 'NaN', 'result');
  });

  it('should sum values', () => {
    const cal = new Calculator();
    cal.hasDim = true;
    cal.dimSum.push('30px', '-10px');
    cal.dimSub.push('10px');
    const res = cal.sum();
    assert.strictEqual(res, '10px', 'result');
  });

  it('should subtract every stored dimension', () => {
    const cal = new Calculator();
    cal.hasDim = true;
    cal.dimSum.push('100vw');
    cal.dimSub.push('10px', '2em');
    assert.strictEqual(cal.sum(), '(100vw - 2em - 10px)');
  });

  it('should sum values', () => {
    const cal = new Calculator();
    cal.hasDim = true;
    cal.dimSum.push('30px', '-10px');
    const res = cal.sum();
    assert.strictEqual(res, '20px', 'result');
  });

  it('should sum values', () => {
    const cal = new Calculator();
    cal.hasDim = true;
    cal.dimSub.push('30px', '-10px');
    const res = cal.sum();
    assert.strictEqual(res, '-20px', 'result');
  });

  it('should sum values', () => {
    const cal = new Calculator();
    cal.hasEtc = true;
    cal.etcSum.push('r', 'g', 'b');
    cal.etcSub.push('r');
    const res = cal.sum();
    assert.strictEqual(res, 'b + g + r - r', 'result');
  });

  it('should sum values', () => {
    const cal = new Calculator();
    cal.hasEtc = true;
    cal.etcSum.push('r', 'g', 'b');
    const res = cal.sum();
    assert.strictEqual(res, 'b + g + r', 'result');
  });

  it('should sum values', () => {
    const cal = new Calculator();
    cal.hasEtc = true;
    cal.etcSub.push('r', 'g', 'b');
    const res = cal.sum();
    assert.strictEqual(res, '-1 * (b + g + r)', 'result');
  });

  it('should sum values', () => {
    const cal = new Calculator();
    cal.hasEtc = true;
    cal.etcSub.push('r');
    const res = cal.sum();
    assert.strictEqual(res, '-1 * r', 'result');
  });

  it('should sum values', () => {
    const cal = new Calculator();
    cal.hasNum = true;
    cal.numSum.push(1);
    cal.hasEtc = true;
    cal.etcSum.push('r');
    const res = cal.sum();
    assert.strictEqual(res, '1 + r', 'result');
  });

  it('should sum values', () => {
    const cal = new Calculator();
    cal.hasEtc = true;
    cal.etcSum.push('r');
    const res = cal.sum();
    assert.strictEqual(res, 'r', 'result');
  });

  it('should sum values', () => {
    const cal = new Calculator();
    cal.hasEtc = true;
    cal.etcSub.push('1 * r');
    const res = cal.sum();
    assert.strictEqual(res, '-1 * (1 * r)', 'result');
  });
});

describe('sort calc values', () => {
  const func = css.sortCalcValues;

  it('should throw', () => {
    assert.throws(() => func(), Error, 'Unexpected array length 0.');
  });

  it('should throw', () => {
    assert.throws(
      () => func(['calc(', ')']),
      Error,
      'Unexpected array length 2.'
    );
  });

  it('should throw', () => {
    assert.throws(() => func(Array(3)), Error, 'Unexpected token undefined.');
  });

  it('should throw', () => {
    assert.throws(
      () => func(['(', null, null]),
      Error,
      'Unexpected token null.'
    );
  });

  it('should throw', () => {
    assert.throws(
      () => func(['(', null, ')']),
      Error,
      'Unexpected token null.'
    );
  });

  it('should throw', () => {
    assert.throws(
      () => func(['(', 1, null, ')']),
      Error,
      'Unexpected token null.'
    );
  });

  it('should get value', () => {
    const res = func(['calc(', '', ')']);
    assert.strictEqual(res, 'calc()', 'result');
  });

  it('should get value', () => {
    const res = func(['calc(', 1, ')']);
    assert.strictEqual(res, 'calc(1)', 'result');
  });

  it('should get value', () => {
    const res = func(['calc(', 'r', '*', 0.5, ')']);
    assert.strictEqual(res, 'calc(0.5 * r)', 'result');
  });

  it('should get value', () => {
    const res = func(['calc(', 'r', '+', 0.5, ')'], true);
    assert.strictEqual(res, 'calc(0.5 + r)', 'result');
  });

  it('should get value', () => {
    const res = func(['calc(', 'r', '*', 0.5, ')']);
    assert.strictEqual(res, 'calc(0.5 * r)', 'result');
  });

  it('should get value', () => {
    const res = func(['calc(', 'r', '/', 2, ')']);
    assert.strictEqual(res, 'calc(0.5 * r)', 'result');
  });

  it('should get value', () => {
    const res = func(['calc(', 'r', '/', '200%', ')']);
    assert.strictEqual(res, 'calc(50% * r)', 'result');
  });

  it('should get value', () => {
    const res = func(['calc(', 'r', '/', '50vw', ')']);
    assert.strictEqual(res, 'calc(1 / 50vw * r)', 'result');
  });

  it('should get value', () => {
    const res = func(['calc(', 'r', '/', 'g', ')']);
    assert.strictEqual(res, 'calc(r / g)', 'result');
  });

  it('should get value', () => {
    const res = func(['calc(', 'r', '*', '1em', ')']);
    assert.strictEqual(res, 'calc(1em * r)', 'result');
  });

  it('should get value', () => {
    const res = func(['calc(', 'r', '-', 1, ')'], true);
    assert.strictEqual(res, 'calc(-1 + r)', 'result');
  });

  it('should get value', () => {
    const res = func(['calc(', 'r', '-', '50%', ')'], true);
    assert.strictEqual(res, 'calc(-50% + r)', 'result');
  });

  it('should get value', () => {
    const res = func(['calc(', 'r', '-', '1em', ')'], true);
    assert.strictEqual(res, 'calc(-1em + r)', 'result');
  });

  it('should get value', () => {
    const res = func(['calc(', 'r', '-', 'b', ')'], true);
    assert.strictEqual(res, 'calc(r - b)', 'result');
  });

  it('should get value', () => {
    const res = func(['calc(', 'r', '+', 1, ')'], true);
    assert.strictEqual(res, 'calc(1 + r)', 'result');
  });

  it('should get value', () => {
    const res = func(['calc(', 'r', '+', '50%', ')'], true);
    assert.strictEqual(res, 'calc(50% + r)', 'result');
  });

  it('should get value', () => {
    const res = func(['calc(', 'r', '+', '1em', ')'], true);
    assert.strictEqual(res, 'calc(1em + r)', 'result');
  });

  it('should get value', () => {
    const res = func(['calc(', 'r', '/', 2, '+', 'r', '*', '50%', ')'], true);
    assert.strictEqual(res, 'calc((0.5 * r) + (50% * r))', 'result');
  });

  it('should get value', () => {
    const res = func(['calc(', 'r', '*', '1', ')'], true);
    assert.strictEqual(res, 'calc(1 * r)', 'result');
  });
});

describe('sort calc values by steps', () => {
  const func = css.sortCalcValues;

  describe('Guard clauses & errors', () => {
    it('should throw error when values.length < TRIA', () => {
      assert.throws(() => func(['calc(']), /Unexpected array length/);
    });

    it('should throw error when start is not a string ending with "("', () => {
      assert.throws(
        () => func([123 as any, '10px', ')']),
        /Unexpected token 123/
      );
      assert.throws(() => func(['calc', '10px', ')']), /Unexpected token calc/);
    });

    it('should throw error when end is not ")"', () => {
      assert.throws(
        () => func(['calc(', '10px', '20px']),
        /Unexpected token 20px/
      );
    });

    it('should handle single item inside function', () => {
      assert.strictEqual(func(['calc(', '10px', ')']), 'calc(10px)');
      assert.throws(
        () => func(['calc(', null as any, ')']),
        /Unexpected token null/
      );
    });

    it('should throw error on invalid token inside calculation loop', () => {
      assert.throws(
        () => func(['calc(', '10px', '+', null as any, ')']),
        /Unexpected token null/
      );
    });
  });

  describe('Loop 1 - Division (/) & Multiplication (*) data types', () => {
    it('should classify types under division operator (/)', () => {
      const input = [
        'calc(',
        '100px',
        '/',
        '2',
        '/',
        '50%',
        '/',
        '2px',
        '/',
        'var(--a)',
        ')'
      ];
      assert.doesNotThrow(() => func(input));
    });

    it('should classify types under multiplication or default operator', () => {
      const input = [
        'calc(',
        '10',
        '*',
        '2',
        '*',
        '50%',
        '*',
        '2px',
        '*',
        'var(--a)',
        ')'
      ];
      assert.doesNotThrow(() => func(input));
    });

    it('should handle empty calculator state on + or - operator', () => {
      const input = ['calc(', '+', '10px', ')'];
      assert.doesNotThrow(() => func(input));
    });

    it('should push sortedValue when cal contains remaining terms', () => {
      assert.strictEqual(func(['calc(', '10px', '*', '2', ')']), 'calc(20px)');
    });

    it('should skip pushing when cal is empty at loop end', () => {
      assert.strictEqual(func(['calc(', '10px', '+', ')']), 'calc(10px +)');
    });
  });

  describe('Finalize processing - addition & subtraction', () => {
    it('should finalize subtraction (-) for all data types', () => {
      const input = [
        'calc(',
        '100px',
        '-',
        '10',
        '-',
        '10%',
        '-',
        '10px',
        '-',
        'var(--a)',
        ')'
      ];
      assert.doesNotThrow(() => func(input, true));
    });

    it('should finalize addition (+) / default for all data types', () => {
      const input = [
        'calc(',
        '10px',
        '+',
        '10',
        '+',
        '10%',
        '+',
        '10px',
        '+',
        'var(--a)',
        ')'
      ];
      assert.doesNotThrow(() => func(input, true));
    });

    it('should bypass finalize', () => {
      assert.strictEqual(
        func(['calc(', '10px', '+', '20px', ')'], false),
        'calc(10px + 20px)'
      );
      assert.strictEqual(
        func(['calc(', '10px', '*', '2', ')'], true),
        'calc(20px)'
      );
    });

    it('should push sortedValue when cal.sum() returns non-empty', () => {
      assert.strictEqual(
        func(['calc(', '10px', '+', '20px', ')'], true),
        'calc(30px)'
      );
    });

    it('should calculate zero values correctly when terms cancel out', () => {
      assert.strictEqual(
        func(['calc(', '10px', '-', '10px', ')'], true),
        'calc(0px)'
      );
    });
  });

  describe('Outer parentheses unwrapping', () => {
    it('should unwrap single outer parentheses', () => {
      assert.strictEqual(
        func(['calc(', '(10px + 20px)', ')']),
        'calc((10px + 20px))'
      );
      assert.strictEqual(
        func(['calc(', '(10px', '+', '20px)', ')']),
        'calc(10px + 20px)'
      );
    });

    it('should not unwrap when multiple parentheses exist', () => {
      const input = ['calc(', '(10px)', '+', '(20px)', ')'];
      assert.strictEqual(func(input), 'calc((10px) + (20px))');
    });
  });
});

describe('resolve node', () => {
  const func = css.resolveNode;

  it('should handle empty node where flatItems[0] is undefined', () => {
    assert.strictEqual(func([], true), 'calc()');
    assert.strictEqual(func([], false), '');
  });

  it('should resolve math function nodes with comma separated args', () => {
    const nodeWithComplexArg = [
      'clamp(',
      '10px',
      '+',
      '5px',
      ',',
      '20px',
      ',',
      '30px',
      ')'
    ];
    assert.strictEqual(
      func(nodeWithComplexArg, false),
      'clamp(15px, 20px, 30px)'
    );

    const nodeWithCalcArg = ['min(', 'calc(10px + 5px)', ',', '20px', ')'];
    assert.strictEqual(func(nodeWithCalcArg, false), 'min(5px + 10px, 20px)');

    const nodeWithSimpleArg = ['max(', '10px', ',', '20px', ')'];
    assert.strictEqual(func(nodeWithSimpleArg, false), 'max(10px, 20px)');
  });

  it('should handle isRoot = true branches correctly', () => {
    assert.strictEqual(
      func(['calc(', '10px', '+', '20px', ')'], true),
      'calc(30px)'
    );
    assert.strictEqual(func(['calc('], true), 'calc(');
    assert.strictEqual(func(['var(--foo)'], true), 'var(--foo)');
    assert.strictEqual(func(['10px'], true), 'calc(10px)');
    assert.strictEqual(func(['10px', ',', '20px'], true), '10px, 20px');
  });

  it('should handle isRoot = false branches correctly', () => {
    assert.strictEqual(
      func(['calc(', '10px', '+', '20px', ')'], false),
      '30px'
    );
    assert.strictEqual(func(['10px', ',', '20px'], false), '10px, 20px');
  });

  it('should recursively resolve nested AST array nodes', () => {
    const nestedNode = ['calc(', ['(', '10px', '+', '20px', ')'], ')'];
    assert.strictEqual(func(nestedNode, true), 'calc((10px + 20px))');
  });

  it('should return joined argNodes for single non-calc values', () => {
    const node = ['min(', '10px', ',', 'var(--a)', ')'];
    assert.strictEqual(func(node, false), 'min(10px, var(--a))');
  });

  it('should return joined argNodes for 2-element arguments', () => {
    const node = ['max(', '-', '10px', ',', '20px', ')'];
    assert.strictEqual(func(node, false), 'max(-10px, 20px)');
  });

  it('should push last currentArg when currentArg.length > 0', () => {
    const node = ['min(', '10px', ',', '20px', ')'];
    assert.strictEqual(func(node, false), 'min(10px, 20px)');
  });

  it('should skip pushing currentArg when currentArg.length is 0', () => {
    const node = ['min(', '10px', ',', ')'];
    assert.strictEqual(func(node, false), 'min(10px)');
  });
});

describe('serialize calc', () => {
  const func = css.serializeCalc;

  it('should throw', () => {
    assert.throws(() => func(), TypeError, 'undefined is not a string.');
  });

  it('should get value', () => {
    const res = func('red');
    assert.strictEqual(res, 'red', 'result');
  });

  it('should get value', () => {
    const res = func('calc(1)');
    assert.strictEqual(res, 'calc(1)', 'result');

    const res2 = func('calc(1)');
    assert.strictEqual(res2, 'calc(1)', 'result');
  });

  it('should get value', () => {
    const res = func('calc(1)', {
      customProperty: {
        callback: () => {}
      },
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'calc(1)', 'result');

    const res2 = func('calc(1)', {
      customProperty: {
        callback: () => {}
      },
      format: 'specifiedValue'
    });
    assert.strictEqual(res2, 'calc(1)', 'result');
  });

  it('should get value', () => {
    const res = func('calc(r * 0.5 - g * 0.5)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'calc((0.5 * r) - (0.5 * g))', 'result');

    const res2 = func('calc(r * 0.5 + r * 0.5)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res2, 'calc((0.5 * r) + (0.5 * r))', 'result');
  });

  it('should get value', () => {
    const res = func('calc(r * 0.5 + r * 0.5)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'calc((0.5 * r) + (0.5 * r))', 'result');

    const res2 = func('calc(r * 0.5 + r * 0.5)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res2, 'calc((0.5 * r) + (0.5 * r))', 'result');
  });

  it('should get value', () => {
    const res = func('calc((r * 0.5) + (r * 0.5))', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'calc((0.5 * r) + (0.5 * r))', 'result');

    const res2 = func('calc((r * 0.5) + (r * 0.5))', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res2, 'calc((0.5 * r) + (0.5 * r))', 'result');
  });

  it('should get value', () => {
    const res = func('calc(r * sign(2px))', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'calc(1 * r)', 'result');

    const res2 = func('calc(r * sign(2px))', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res2, 'calc(1 * r)', 'result');
  });
});

describe('resolve dimension', () => {
  const func = css.resolveDimension;

  it('should throw', () => {
    assert.throws(() => func(), TypeError, 'undefined is not an array.');
  });

  it('should get null object', () => {
    const res = func([]);
    assert.strictEqual(res, null, 'result');
  });

  it('should get null object', () => {
    const token = [
      'dimension-token',
      '100em',
      40,
      44,
      {
        value: 100,
        signCharacter: undefined,
        type: 'integer',
        unit: undefined
      }
    ];
    const res = func(token);
    assert.strictEqual(res, null, 'result');
  });

  it('should get null object', () => {
    const token = [
      'dimension-token',
      '100em',
      40,
      44,
      {
        value: undefined,
        signCharacter: undefined,
        type: 'integer',
        unit: 'em'
      }
    ];
    const res = func(token);
    assert.strictEqual(res, null, 'result');
  });

  it('should get null object', () => {
    const token = [
      'dimension-token',
      '100em',
      40,
      44,
      {
        value: 100,
        signCharacter: undefined,
        type: 'integer',
        unit: 'em'
      }
    ];
    const res = func(token);
    assert.strictEqual(res, null, 'result');
  });

  it('should get value', () => {
    const token = [
      'dimension-token',
      '100px',
      40,
      44,
      {
        value: 100,
        signCharacter: undefined,
        type: 'integer',
        unit: 'px'
      }
    ];
    const res = func(token);
    assert.strictEqual(res, '100px', 'result');
  });

  it('should get value', () => {
    const token = [
      'dimension-token',
      '100px',
      40,
      44,
      {
        value: 100,
        signCharacter: undefined,
        type: 'integer',
        unit: 'em'
      }
    ];
    const res = func(token, {
      dimension: {
        em: 16
      }
    });
    assert.strictEqual(res, '1600px', 'result');
  });

  it('should get value', () => {
    const token = [
      'dimension-token',
      '100px',
      40,
      44,
      {
        value: 100,
        signCharacter: undefined,
        type: 'integer',
        unit: 'em'
      }
    ];
    const unitMap = {
      em: 12,
      rem: 16,
      vw: 10.26
    };
    const resolver = arg => unitMap[arg];
    const res = func(token, {
      dimension: {
        callback: resolver
      }
    });
    assert.strictEqual(res, '1200px', 'result');
  });

  it('should get value', () => {
    const token = [
      'dimension-token',
      '100ch',
      40,
      44,
      {
        value: 100,
        signCharacter: undefined,
        type: 'integer',
        unit: 'ch'
      }
    ];
    const res = func(token, {
      dimension: {
        em: 12,
        rem: 16,
        vw: 10.26
      }
    });
    assert.strictEqual(res, '600px', 'result');
  });

  it('should get value', () => {
    const token = [
      'dimension-token',
      '100ex',
      40,
      44,
      {
        value: 100,
        signCharacter: undefined,
        type: 'integer',
        unit: 'ex'
      }
    ];
    const res = func(token, {
      dimension: {
        em: 12,
        rem: 16,
        vw: 10.26
      }
    });
    assert.strictEqual(res, '600px', 'result');
  });

  it('should get value', () => {
    const token = [
      'dimension-token',
      '100lh',
      40,
      44,
      {
        value: 100,
        signCharacter: undefined,
        type: 'integer',
        unit: 'lh'
      }
    ];
    const res = func(token, {
      dimension: {
        em: 12,
        rem: 16,
        vw: 10.26
      }
    });
    assert.strictEqual(res, '1440px', 'result');
  });

  it('should get value', () => {
    const token = [
      'dimension-token',
      '10rch',
      40,
      44,
      {
        value: 10,
        signCharacter: undefined,
        type: 'integer',
        unit: 'rch'
      }
    ];
    const res = func(token, {
      dimension: {
        em: 12,
        rem: 16,
        vw: 10.26
      }
    });
    assert.strictEqual(res, '80px', 'result');
  });

  it('should get value', () => {
    const token = [
      'dimension-token',
      '10rex',
      40,
      44,
      {
        value: 10,
        signCharacter: undefined,
        type: 'integer',
        unit: 'rex'
      }
    ];
    const res = func(token, {
      dimension: {
        em: 12,
        rem: 16,
        vw: 10.26
      }
    });
    assert.strictEqual(res, '80px', 'result');
  });

  it('should get value', () => {
    const token = [
      'dimension-token',
      '100rlh',
      40,
      45,
      {
        value: 100,
        signCharacter: undefined,
        type: 'integer',
        unit: 'rlh'
      }
    ];
    const res = func(token, {
      dimension: {
        em: 12,
        rem: 16,
        vw: 10.26
      }
    });
    assert.strictEqual(res, '1920px', 'result');
  });

  it('should get null object', () => {
    const token = [
      'dimension-token',
      '100em',
      40,
      44,
      {
        value: 100,
        signCharacter: undefined,
        type: 'integer',
        unit: 'em'
      }
    ];
    const res = func(token, {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, null, 'result');
  });
});

describe('parse CSS calc() tokens', () => {
  const func = css.parseCalcTokens;

  it('should throw', () => {
    assert.throws(() => func(), TypeError, 'undefined is not an array.');
  });

  it('should throw', () => {
    assert.throws(() => func(['foo']), TypeError, 'foo is not an array.');
  });

  it('should get value', () => {
    const tokens = [
      ['function-token', 'color-mix(', 0, 9, { value: 'color-mix' }],
      ['ident-token', 'in', 10, 11, { value: 'in' }],
      ['whitespace-token', ' ', 12, 12, undefined],
      ['ident-token', 'srgb', 13, 16, { value: 'srgb' }],
      ['comma-token', ',', 17, 17, undefined],
      ['whitespace-token', ' ', 18, 18, undefined],
      ['ident-token', 'red', 19, 21, { value: 'red' }],
      ['whitespace-token', ' ', 22, 22, undefined],
      ['function-token', 'calc(', 23, 27, { value: 'calc' }],
      ['whitespace-token', ' ', 28, 28, undefined],
      ['comment', '/* comment */', 29, 41, undefined],
      ['whitespace-token', ' ', 42, 42, undefined],
      [
        'percentage-token',
        '50%',
        43,
        45,
        { value: 50, signCharacter: undefined }
      ],
      ['whitespace-token', ' ', 46, 46, undefined],
      ['delim-token', '+', 47, 47, { value: '+' }],
      ['whitespace-token', ' ', 48, 48, undefined],
      ['(-token', '(', 49, 49, undefined],
      ['function-token', 'sign(', 50, 54, { value: 'sign' }],
      [
        'dimension-token',
        '100em',
        55,
        59,
        {
          value: 100,
          signCharacter: undefined,
          type: 'integer',
          unit: 'em'
        }
      ],
      ['whitespace-token', ' ', 60, 60, undefined],
      ['delim-token', '-', 61, 61, { value: '-' }],
      ['whitespace-token', ' ', 62, 62, undefined],
      [
        'dimension-token',
        '1px',
        63,
        65,
        { value: 1, signCharacter: undefined, type: 'integer', unit: 'px' }
      ],
      [')-token', ')', 66, 66, undefined],
      ['whitespace-token', ' ', 67, 67, undefined],
      ['delim-token', '*', 68, 68, { value: '*' }],
      ['whitespace-token', ' ', 69, 69, undefined],
      [
        'percentage-token',
        '10%',
        70,
        72,
        { value: 10, signCharacter: undefined }
      ],
      [')-token', ')', 73, 73, undefined],
      [')-token', ')', 74, 74, undefined],
      ['comma-token', ',', 75, 75, undefined],
      ['whitespace-token', ' ', 76, 76, undefined],
      ['ident-token', 'blue', 77, 80, { value: 'blue' }],
      [')-token', ')', 81, 81, undefined],
      ['EOF-token', '', -1, -1, undefined]
    ];
    const res = func(tokens);
    assert.deepEqual(
      res,
      [
        'color-mix(',
        'in',
        ' ',
        'srgb',
        ',',
        ' ',
        'red',
        ' ',
        'calc(',
        '50%',
        ' ',
        '+',
        ' ',
        '(',
        'sign(',
        '100em',
        ' ',
        '-',
        ' ',
        '1px',
        ')',
        ' ',
        '*',
        ' ',
        '10%',
        ')',
        ')',
        ',',
        ' ',
        'blue',
        ')'
      ],
      'result'
    );
  });

  it('should get value', () => {
    const tokens = [[]];
    const res = func(tokens);
    assert.deepEqual(res, [''], 'result');
  });

  it('should get value', () => {
    const tokens = [
      ['whitespace-token', ' ', 12, 12, undefined],
      [')-token', ')', 66, 66, undefined],
      ['whitespace-token', ' ', 67, 67, undefined],
      [')-token', ')', 73, 73, undefined]
    ];
    const res = func(tokens);
    assert.deepEqual(res, [')', ')'], 'result');
  });
});

describe('sort math function terms', () => {
  const func = css.sortMathFnTerms;

  it('should return original expression if terms array is empty', () => {
    const res = func('');
    assert.strictEqual(res, '', 'result');

    const res2 = func('   ');
    assert.strictEqual(res2, '   ', 'result');
  });

  it('should get original value if only one term', () => {
    const res = func('100px');
    assert.strictEqual(res, '100px', 'result');
  });

  it('should sort by units', () => {
    const res = func('80vw - 24px');
    assert.strictEqual(res, '-24px + 80vw', 'result');
  });

  it('should sort different units alphabetically', () => {
    const res = func('80vw - 24px + 1em');
    assert.strictEqual(res, '1em - 24px + 80vw', 'result');
  });

  it('should sort by units and handle numerical values', () => {
    const res = func('1vw + 1px - 1em');
    assert.strictEqual(res, '-1em + 1px + 1vw', 'result');
  });

  it('should sort same units by numerical value', () => {
    const res = func('30px - 10px + 20px');
    assert.strictEqual(res, '-10px + 20px + 30px', 'result');
  });

  it('should sort correctly with percentages', () => {
    const res = func('10px - 5% + 2em');
    assert.strictEqual(res, '-5% + 2em + 10px', 'result');
  });

  it('should not split terms inside parentheses or nested functions', () => {
    const res = func('10px - calc(5vw + 10px)');
    const resIncludesCalc = res.includes('calc(5vw + 10px)');
    assert.strictEqual(resIncludesCalc, true, 'result');
  });

  it.each([
    ['1px - min(5%, 20px)', '1px - min(5%, 20px)'],
    ['10% - (10% + 1px)', '10% - (10% + 1px)'],
    ['2px + 1em - max(5%, 1px) * 2', '1em - max(5%, 1px) * 2 + 2px'],
    ['1px - min(5%, 1em) - max(1%, 2px)', '1px - max(1%, 2px) - min(5%, 1em)'],
    ['1px - -5%', '1px - -5%'],
    ['+5px - min(5%, 20px)', '+5px - min(5%, 20px)'],
    ['+.5px - (5% + 1em)', '+.5px - (5% + 1em)'],
    ['1px - +5%', '1px - +5%'],
    ['2px - min(5%, 1px) - +1%', '2px - +1% - min(5%, 1px)'],
    ['10px + --offset()', '--offset() + 10px'],
    ['10px - --offset()', '10px - --offset()']
  ])(
    'should only put a minus sign first before a number: %s',
    (expr, expected) => {
      assert.strictEqual(func(expr), expected);
    }
  );

  it('should return 0 when comparing identical non-numeric terms', () => {
    const res1 = func('calc(1vw) + calc(1vw)');
    assert.strictEqual(res1, 'calc(1vw) + calc(1vw)', 'result');
    const res2 = func('var(--foo) + var(--foo)');
    assert.strictEqual(res2, 'var(--foo) + var(--foo)', 'result');
    const res3 = func('env(safe-area-inset-top) + env(safe-area-inset-top)');
    assert.strictEqual(
      res3,
      'env(safe-area-inset-top) + env(safe-area-inset-top)',
      'result'
    );
  });

  it('should sort non-numeric terms alphabetically', () => {
    const res0 = func('var(--a) + var(--b)');
    assert.strictEqual(res0, 'var(--a) + var(--b)', 'result');
    const res1 = func('var(--b) + var(--a)');
    assert.strictEqual(res1, 'var(--a) + var(--b)', 'result');
    const res2 = func('min(1px) + max(1px)');
    assert.strictEqual(res2, 'max(1px) + min(1px)', 'result');
    const res3 = func('calc(1vw) + 10px');
    assert.strictEqual(res3, '10px + calc(1vw)', 'result');
  });

  it('should push term when currentTerm is not empty (true branch)', () => {
    assert.strictEqual(func('10px + 20px'), '10px + 20px');
  });

  it('should skip pushing when expression starts with an operator sign', () => {
    assert.strictEqual(func('+ 10px + 20px'), '10px + 20px');
    assert.strictEqual(func('- 10px + 20px'), '-10px + 20px');
  });

  it('should retain explicit sign when attached to token', () => {
    assert.strictEqual(func('+10px + 20px'), '+10px + 20px');
  });
});

describe('evaluate math function expression', () => {
  const func = css.evaluateMathFnExpr;

  it('should evaluate min() and max() with same unit terms', () => {
    assert.strictEqual(func('min(80%, 40%)'), '40%');
    assert.strictEqual(func('max(10px, 25px, 5px)'), '25px');
    assert.strictEqual(func('min(10, -3, 7)'), '-3');
  });

  it('should evaluate clamp() with 3 same unit terms', () => {
    assert.strictEqual(func('clamp(10%, 50%, 80%)'), '50%');
    assert.strictEqual(func('clamp(30px, 100px, 20px)'), '30px');
    assert.strictEqual(func('clamp(10px, 5px, 20px)'), '10px');
  });

  it('should handle case-insensitive function names and precision rounding', () => {
    assert.strictEqual(func('MIN(20%, 10%)'), '10%');
    assert.strictEqual(func('max(0.1234567, 0.05)'), '0.123457');
  });

  it('should return null when expression does not match single-level math call', () => {
    assert.strictEqual(func('min(80%, min(40%, 20%))'), null);
    assert.strictEqual(func('50%'), null);
    assert.strictEqual(func(''), null);
  });

  it('should return null for invalid argument count or mismatched units', () => {
    assert.strictEqual(func('clamp(10%, 50%)'), null);
    assert.strictEqual(func('clamp(10%, 50%, 80%, 90%)'), null);
    assert.strictEqual(func('min(10%, 20px)'), null);
    assert.strictEqual(func('min(10%, invalid)'), null);
  });

  it('should return null when evaluated result is not finite', () => {
    assert.strictEqual(func('min(1e500%, 2e500%)'), null);
    assert.strictEqual(func('max(1e500px, 2e500px)'), null);
    assert.strictEqual(func('clamp(1e500%, 2e500%, 3e500%)'), null);
  });
});

describe('resolve math functions', () => {
  const func = css.resolveMathFunctions;

  it('should resolve single and nested math functions from innermost to outermost', () => {
    assert.strictEqual(func('min(80%, 40%)'), '40%');
    assert.strictEqual(func('min(80%, max(20%, 40%))'), '40%');
    assert.strictEqual(func('clamp(10%, min(90%, max(20%, 50%)), 80%)'), '50%');
  });

  it('should partially resolve nested expressions when inner part is evaluable', () => {
    assert.strictEqual(func('min(80%, min(40%, 20%))'), '20%');
    assert.strictEqual(
      func('min(80%, max(10%, 20px))'),
      'min(80%, max(10%, 20px))'
    );
  });

  it('should return input unchanged when no evaluable math function is present', () => {
    assert.strictEqual(func('50%'), '50%');
    assert.strictEqual(func('calc(20% + 10%)'), 'calc(20% + 10%)');
    assert.strictEqual(func(''), '');
  });
});

describe('resolve calc from tokens', () => {
  const func = css.resolveCalcFromTokens;

  it('should resolve basic calc() tokens', () => {
    const tokens = tokenize({ css: 'calc(10px + 20px)' });
    assert.strictEqual(func(tokens), '30px');
  });

  it('should resolve dimension tokens with dimension options', () => {
    const tokens = tokenize({ css: 'calc(10em + 4px)' });
    assert.strictEqual(
      func(tokens, {
        dimension: {
          em: 16
        }
      }),
      '164px'
    );
  });

  it('should handle specifiedValue format for numeric calc results', () => {
    const tokens = tokenize({ css: 'calc(2 / 3)' });
    assert.strictEqual(
      func(tokens, {
        format: 'specifiedValue'
      }),
      'calc(0.666667)'
    );
  });

  it('should handle specifiedValue format for expressions with operators', () => {
    const tokens = tokenize({ css: 'calc(100% - 100px)' });
    assert.strictEqual(
      func(tokens, {
        format: 'specifiedValue'
      }),
      'calc(100% - 100px)'
    );
  });

  it('should keep dimension tokens as-is in specifiedValue format outside math functions', () => {
    const tokens = tokenize({ css: 'calc(50em * calc(2 / 3))' });
    assert.strictEqual(
      func(tokens, {
        dimension: {
          em: 16
        },
        format: 'specifiedValue'
      }),
      'calc(33.3333em)'
    );
  });

  it('should handle NaN results in specifiedValue format without calling serializeCalc', () => {
    const tokens = tokenize({ css: 'acos(-1.5)' });
    assert.strictEqual(
      func(tokens, {
        format: 'specifiedValue'
      }),
      'calc(NaN * 1deg)'
    );
  });

  it('should handle var() tokens when resolvedValue starts with var(', () => {
    const tokens = tokenize({ css: 'var(--foo)' });
    assert.strictEqual(func(tokens), 'var(--foo)');
  });

  it('should round numeric value inside calc(...) when parseTerm returns null', () => {
    const tokens = tokenize({ css: 'calc(0.6666666666667)' });
    assert.strictEqual(
      func(tokens, {
        format: 'specifiedValue'
      }),
      'calc(0.666667)'
    );
  });

  it('should round finite parsed terms when format is not specifiedValue', () => {
    const tokens = tokenize({ css: 'calc(2 / 3)' });
    assert.strictEqual(func(tokens), '0.666667');
  });

  it('should return resolvedValue as-is when parseTerm returns null', () => {
    const tokens = tokenize({ css: 'calc(infinity)' });
    assert.strictEqual(func(tokens), 'calc(infinity)');
  });

  it('should return resolvedValue as-is when parseTerm returns null', () => {
    const tokens = tokenize({ css: 'calc(100% - 100px)' });
    assert.strictEqual(func(tokens), 'calc(100% - 100px)');
  });

  it('should throw when tokens is not an array', () => {
    assert.throws(() => func(null as any), TypeError, 'null is not an array.');
  });

  it('should handle calc(NaN)', () => {
    const tokens = tokenize({ css: 'calc(NaN)' });
    assert.strictEqual(
      func(tokens, {
        format: 'specifiedValue'
      }),
      'calc(NaN)'
    );
  });
});

describe('CSS calc()', () => {
  const func = css.cssCalc;

  it('should keep a subtracted function valid inside min()', () => {
    const res = func('min(1px - min(5%, 20px), 20%)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'min(1px - min(5%, 20px), 20%)', 'result');
    assert.strictEqual(func(res, { format: 'specifiedValue' }), res, 'again');
  });

  it.each([
    ['calc(10px + --offset())', 'calc(10px + --offset())'],
    ['min(10px + --offset(), 20%)', 'min(--offset() + 10px, 20%)'],
    ['min(10px - --offset(), 20%)', 'min(10px - --offset(), 20%)']
  ])('should keep the name of a custom function in %s', (value, expected) => {
    const res = func(value, { format: 'specifiedValue' });
    assert.strictEqual(res, expected, 'result');
  });

  it('should throw', () => {
    assert.throws(() => func(), TypeError, 'undefined is not a string.');
  });

  it('should return empty string if value exceeds max length', () => {
    const value = 'a'.repeat(11);
    const res = func(value, { maxLength: 10 });
    assert.strictEqual(res, '');
  });

  it('should get value', () => {
    const res = func('var(--foo)');
    assert.strictEqual(res, '', 'result');
  });

  it('should get value', () => {
    const res = func('var(--foo)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'var(--foo)', 'result');
  });

  it('should get value', () => {
    const res = func('var(--foo)', {
      customProperty: {
        '--foo': '20px'
      },
      format: 'computedValue'
    });
    assert.strictEqual(res, '20px', 'result');
  });

  it('should get value', () => {
    const res = func('calc(var(--foo))', {
      customProperty: {
        '--foo': '20px'
      }
    });
    assert.strictEqual(res, '20px', 'result');
  });

  it('should get value', () => {
    const res = func('');
    assert.strictEqual(res, '', 'result');
  });

  it('should get value', () => {
    const res = func('foo');
    assert.strictEqual(res, 'foo', 'result');
  });

  it('should get value', () => {
    const res = func('calc()');
    assert.strictEqual(res, 'calc()', 'result');
  });

  it('should get value', () => {
    const res = func(
      'color-mix(in srgb, red calc( /* comment */ 50% + (sign(100em - 1px) * 10%)), blue)',
      {
        dimension: {
          em: 16
        }
      }
    );
    assert.strictEqual(res, 'color-mix(in srgb, red 60%, blue)', 'result');

    const res2 = func(
      'color-mix(in srgb, red calc( /* comment */ 50% + (sign(100em - 1px) * 10%)), blue)',
      {
        dimension: {
          em: 16
        }
      }
    );
    assert.strictEqual(res2, 'color-mix(in srgb, red 60%, blue)', 'result');
  });

  it('should get value', () => {
    const res = func('calc( /* comment */ 50% + (sign(100em - 1px) * 10%))', {
      dimension: {
        em: 16
      }
    });
    assert.strictEqual(res, '60%', 'result');
  });

  it('should get value', () => {
    const res = func('calc( /* comment */ 50% + (sign(100em - 1px) * 10%))', {
      dimension: {
        em: 16
      },
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'calc(60%)', 'result');
  });

  it('should get value', () => {
    const res = func('calc( /* comment */ 50em * calc(2 / 3))', {
      dimension: {
        em: 16
      }
    });
    assert.strictEqual(res, '533.333px', 'result');
  });

  it('should get value', () => {
    const res = func('calc( /* comment */ 50em * calc(2 / 3))', {
      dimension: {
        em: 16
      },
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'calc(33.3333em)', 'result');
  });

  it('should get value', () => {
    const res = func('calc(100% - 100px)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'calc(100% - 100px)', 'result');
  });

  it.each([
    ['calc(10em - 10px - 20px)', 'calc(10em - 10px - 20px)'],
    ['calc(10em - 1px - 2vw - 3vh)', 'calc(10em - 1px - 3vh - 2vw)']
  ])('should preserve the subtractions in %s', (input, expected) => {
    assert.strictEqual(func(input, { format: 'specifiedValue' }), expected);
  });

  it('should get value', () => {
    const res = func('abs(sign(-0.5) * 2px / 3)');
    assert.strictEqual(res, '0.666667px', 'result');
  });

  it('should get value', () => {
    const res = func('acos(1)');
    assert.strictEqual(res, '0deg', 'result');
  });

  it('should get value', () => {
    const res = func('acos(1)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'calc(0deg)', 'result');
  });

  it('should get value', () => {
    const res = func('acos(-1)');
    assert.strictEqual(res, '180deg', 'result');
  });

  it('should get value', () => {
    const res = func('acos(-1)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'calc(180deg)', 'result');
  });

  it('should get value', () => {
    const res = func('acos(-1.5)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'calc(NaN * 1deg)', 'result');
  });

  it('should get value', () => {
    const res = func('asin(1)');
    assert.strictEqual(res, '90deg', 'result');
  });

  it('should get value', () => {
    const res = func('asin(1)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'calc(90deg)', 'result');
  });

  it('should get value', () => {
    const res = func('asin(-1)');
    assert.strictEqual(res, '-90deg', 'result');
  });

  it('should get value', () => {
    const res = func('asin(-1)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'calc(-90deg)', 'result');
  });

  it('should get value', () => {
    const res = func('asin(-1.5)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'calc(NaN * 1deg)', 'result');
  });

  it('should get value', () => {
    const res = func('atan(1)');
    assert.strictEqual(res, '45deg', 'result');
  });

  it('should get value', () => {
    const res = func('atan(1)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'calc(45deg)', 'result');
  });

  it('should get value', () => {
    const res = func('atan(-1)');
    assert.strictEqual(res, '-45deg', 'result');
  });

  it('should get value', () => {
    const res = func('atan(-1)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'calc(-45deg)', 'result');
  });

  it('should get value', () => {
    const res = func('atan(infinity)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'calc(90deg)', 'result');
  });

  it('should get value', () => {
    const res = func('atan2(37.320508075, 10)');
    assert.strictEqual(res, '75deg', 'result');
  });

  it('should get value', () => {
    const res = func('atan2(37.320508075, 10)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'calc(75deg)', 'result');
  });

  it('should get value', () => {
    const res = func('atan2(1s, 1000ms)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'calc(45deg)', 'result');
  });

  it('should get value', () => {
    const res = func('atan2(infinity, infinity)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'calc(45deg)', 'result');
  });

  it('should get value', () => {
    const res = func('atan2(-infinity, -infinity)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'calc(-135deg)', 'result');
  });

  it('should get value', () => {
    const res = func('calc(asin(sin(pi/2)))');
    assert.strictEqual(res, '90deg', 'result');
  });

  it('should get value', () => {
    const res = func('calc(asin(sin(30deg + 1.0471967rad ) ))');
    assert.strictEqual(res, '90deg', 'result');
  });

  it('should get value', () => {
    const res = func('cos(0)');
    assert.strictEqual(res, '1', 'result');
  });

  it('should get value', () => {
    const res = func('cos(0)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'calc(1)', 'result');
  });

  it('should get value', () => {
    const res = func('sin(0)');
    assert.strictEqual(res, '0', 'result');
  });

  it('should get value', () => {
    const res = func('sin(0)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'calc(0)', 'result');
  });

  it('should get value', () => {
    const res = func('tan(0)');
    assert.strictEqual(res, '0', 'result');
  });

  it('should get value', () => {
    const res = func('tan(0)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'calc(0)', 'result');
  });

  it('should get value', () => {
    const res = func('sin(30deg)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'calc(0.5)', 'result');
  });

  it('should get value', () => {
    const res = func('cos(60deg)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'calc(0.5)', 'result');
  });

  it('should get value', () => {
    const res = func('tan(45deg)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'calc(1)', 'result');
  });

  it('should get value', () => {
    const res = func('clamp(1px, 2px, 3px)');
    assert.strictEqual(res, '2px', 'result');
  });

  it('should get value', () => {
    const res = func('clamp(1px, 2px, 3px)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'calc(2px)', 'result');
  });

  it('should get value', () => {
    const res = func('clamp(30px, 100px, 20px)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'calc(30px)', 'result');
  });

  it('should get value', () => {
    const res = func('clamp(1px, 1em, 1vh)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'clamp(1px, 1em, 1vh)', 'result');
  });

  it('should get value', () => {
    const res = func('exp(0)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'calc(1)', 'result');
  });

  it('should get value', () => {
    const res = func('log(1)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'calc(0)', 'result');
  });

  it('should get value', () => {
    const res = func('pow(1, 1)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'calc(1)', 'result');
  });

  it('should get value', () => {
    const res = func('hypot(1)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'calc(1)', 'result');
  });

  it('should get value', () => {
    const res = func('sqrt(1)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'calc(1)', 'result');
  });

  it('should get value', () => {
    const res = func('round(1.1, 1)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'calc(1)', 'result');
  });

  it('should get value', () => {
    const res = func('mod(1, 1)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'calc(0)', 'result');
  });

  it('should get value', () => {
    const res = func('rem(1, 1)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'calc(0)', 'result');
  });

  it('should get value', () => {
    const res = func('min(1px, 2px)');
    assert.strictEqual(res, '1px', 'result');

    const res2 = func('min(1px, 2px)');
    assert.strictEqual(res2, '1px', 'result');
  });

  it('should get value', () => {
    const res = func('min(1px, 2px)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'calc(1px)', 'result');

    const res2 = func('min(1px, 2px)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res2, 'calc(1px)', 'result');
  });

  it('should get value', () => {
    const res = func('min(1px, 2px)', {
      customProperty: {
        callback: () => {}
      }
    });
    assert.strictEqual(res, '1px', 'result');

    const res2 = func('min(1px, 2px)', {
      customProperty: {
        callback: () => {}
      }
    });
    assert.strictEqual(res2, '1px', 'result');
  });

  it('should get value', () => {
    const res = func('calc(10px + 20%)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'calc(20% + 10px)', 'result');

    const res2 = func('calc(10px + 20%)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res2, 'calc(20% + 10px)', 'result');
  });

  it('should get value', () => {
    const res = func('calc(10px + 100vh)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'calc(10px + 100vh)', 'result');

    const res2 = func('calc(10px + 100vh)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res2, 'calc(10px + 100vh)', 'result');
  });

  it('should get value', () => {
    const res = func('calc(100vh + 10px)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'calc(10px + 100vh)', 'result');

    const res2 = func('calc(100vh + 10px)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res2, 'calc(10px + 100vh)', 'result');
  });

  it('should get value', () => {
    const res = func('calc(2 / 3)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'calc(0.666667)', 'result');

    const res2 = func('calc(2 / 3)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res2, 'calc(0.666667)', 'result');
  });

  it('should get value', () => {
    const res = func('min(180px, calc(80vw - 24px))', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'min(180px, -24px + 80vw)', 'result');
  });

  it('should get value', () => {
    const res = func('max(10px, calc(1vw + 1px))', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'max(10px, 1px + 1vw)', 'result');
  });

  it('should resolve and sort subtraction directly inside math functions', () => {
    const res = func('min(180px, 80vw - 24px)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'min(180px, -24px + 80vw)', 'result');
  });

  it('should unwrap calc() and sort subtraction inside math functions', () => {
    const res = func('max(10px, calc(1vw - 1px))', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'max(10px, -1px + 1vw)', 'result');
  });

  it('should handle addition without breaking regex replacement', () => {
    const res = func('clamp(10px, calc(50vw + 20px), 100px)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'clamp(10px, 20px + 50vw, 100px)', 'result');
  });

  it('should apply both branches correctly in a complex math function', () => {
    const res = func(
      'clamp(calc(10vw - 5px), 100vw - 20px, calc(50vw - 10px))',
      {
        format: 'specifiedValue'
      }
    );
    assert.strictEqual(
      res,
      'clamp(-5px + 10vw, -20px + 100vw, -10px + 50vw)',
      'result'
    );
  });

  it('should not wrap if it starts with an unknown math function', () => {
    const res = func('some-fn(1px, 2px)', { format: 'specifiedValue' });
    assert.strictEqual(res, 'some-fn(1px, 2px)', 'result');
  });

  it('should not wrap if it is an empty unknown function', () => {
    const res = func('some-fn()', { format: 'specifiedValue' });
    assert.strictEqual(res, 'some-fn()', 'result');
  });

  it('should not double-wrap if it already starts with calc(', () => {
    const res = func('calc(1px, 2px)', { format: 'specifiedValue' });
    assert.strictEqual(res, 'calc(1px, 2px)', 'result');
  });
});

describe('serialize calc edge cases', () => {
  const func = css.serializeCalc;

  it('should handle incomplete top-level tokens', () => {
    const res = func('calc(1) +', { format: 'specifiedValue' });
    assert.strictEqual(res, 'calc(1)', 'result');
  });

  it('should handle unmatched closing parenthesis', () => {
    const res = func('calc(1) )', { format: 'specifiedValue' });
    assert.strictEqual(res, 'calc(1)', 'result');
  });

  it('should handle inner node with fewer than 3 items', () => {
    const res = func('calc(1 + ())', { format: 'specifiedValue' });
    assert.strictEqual(res, 'calc(1 + ())', 'result');
  });

  it('should handle empty calc wrapper', () => {
    const res = func('calc()', { format: 'specifiedValue' });
    assert.strictEqual(res, 'calc()', 'result');
  });

  it('should throw if top-level items >= 3 but not matching pattern', () => {
    assert.throws(
      () => func('calc(1) + 2', { format: 'specifiedValue' }),
      Error,
      'Unexpected token 1.'
    );
  });

  it('should join and format comma-separated values inside calc()', () => {
    const res = func('calc(1px,   2px)', { format: 'specifiedValue' });
    assert.strictEqual(res, 'calc(1px, 2px)', 'result');
  });

  it('should join and format incomplete comma math function', () => {
    const res = func('min(1px,   2px', { format: 'specifiedValue' });
    assert.strictEqual(res, 'min(1px, 2px', 'result');
  });

  it('should return as-is when first starts with calc(', () => {
    const res = func('calc(10px)', { format: 'specifiedValue' });
    assert.strictEqual(res, 'calc(10px)');
  });

  it('should return as-is when first is another CSS function', () => {
    const res = func('calc(var(--foo))', { format: 'specifiedValue' });
    assert.strictEqual(res, 'calc(var(--foo))');
  });
});

describe('resolve CSS variable', () => {
  const func = css.resolveCustomProperty;

  it('should throw', () => {
    assert.throws(() => func(), TypeError, 'undefined is not an array.');
  });

  it('should throw', () => {
    assert.throws(() => func(['foo']), TypeError, 'foo is not an array.');
  });

  it('should get value', () => {
    const res = func([[]]);
    assert.deepEqual(res, [[], ''], 'result');
  });

  it('should get value', () => {
    const res = func([
      ['ident-token', '--foo'],
      [')-token', ')']
    ]);
    assert.deepEqual(res, [[], ''], 'result');
  });

  it('should get value', () => {
    const res = func([
      ['ident-token', '--foo'],
      ['comma-token', ','],
      ['whitespace-token', ' '],
      ['ident-token', 'red'],
      [')-token', ')']
    ]);
    assert.deepEqual(res, [[], 'red'], 'result');
  });

  it('should get value', () => {
    const res = func([
      ['ident-token', '--foo'],
      ['comma-token', ','],
      ['whitespace-token', ' '],
      ['ident-token', 'red'],
      [')-token', ')'],
      [')-token', ')']
    ]);
    assert.deepEqual(res, [[[')-token', ')']], 'red'], 'result');
  });

  it('should get value', () => {
    const res = func(
      [
        ['ident-token', '--foo'],
        ['comma-token', ','],
        ['whitespace-token', ' '],
        ['ident-token', 'red'],
        [')-token', ')'],
        [')-token', ')']
      ],
      {
        customProperty: {
          '--foo': 'blue'
        }
      }
    );
    assert.deepEqual(res, [[[')-token', ')']], 'blue'], 'result');
  });

  it('should get value', () => {
    const getPropertyValue = v => {
      let res;
      switch (v) {
        case '--foo':
          res = 'blue';
          break;
        case '--bar':
          res = 'green';
          break;
        default:
      }
      return res;
    };
    const res = func(
      [
        ['ident-token', '--foo'],
        ['comma-token', ','],
        ['whitespace-token', ' '],
        ['ident-token', 'red'],
        [')-token', ')'],
        [')-token', ')']
      ],
      {
        customProperty: {
          callback: getPropertyValue
        }
      }
    );
    assert.deepEqual(res, [[[')-token', ')']], 'blue'], 'result');
  });

  it('should get value', () => {
    const getPropertyValue = v => {
      let res;
      switch (v) {
        case '--bar':
          res = 'green';
          break;
        case '--baz':
          res = 'yellow';
          break;
        default:
      }
      return res;
    };
    const res = func(
      [
        ['ident-token', '--foo'],
        ['comma-token', ','],
        ['whitespace-token', ' '],
        ['ident-token', 'red'],
        [')-token', ')'],
        [')-token', ')']
      ],
      {
        customProperty: {
          callback: getPropertyValue
        }
      }
    );
    assert.deepEqual(res, [[[')-token', ')']], 'red'], 'result');
  });

  it('should get value', () => {
    const res = func(
      [
        ['ident-token', '--FOO'],
        ['comma-token', ','],
        ['whitespace-token', ' '],
        ['ident-token', 'red'],
        [')-token', ')'],
        [')-token', ')']
      ],
      {
        customProperty: {
          '--foo': 'blue'
        }
      }
    );
    assert.deepEqual(res, [[[')-token', ')']], 'red'], 'result');
  });

  it('should get value', () => {
    const res = func(
      [
        ['ident-token', '--foo'],
        ['comma-token', ','],
        ['whitespace-token', ' '],
        ['ident-token', 'red'],
        [')-token', ')'],
        [')-token', ')']
      ],
      {
        customProperty: {
          '--foo': '20px'
        }
      }
    );
    assert.deepEqual(res, [[[')-token', ')']], 'red'], 'result');
  });

  it('should get value', () => {
    const res = func(
      [
        ['ident-token', '--foo'],
        ['comma-token', ','],
        ['whitespace-token', ' '],
        ['ident-token', 'red'],
        [')-token', ')'],
        [')-token', ')']
      ],
      {
        customProperty: {
          '--bar': 'blue'
        }
      }
    );
    assert.deepEqual(res, [[[')-token', ')']], 'red'], 'result');
  });

  it('should get value', () => {
    const res = func(
      [
        ['ident-token', '--foo'],
        ['comma-token', ','],
        ['whitespace-token', ' '],
        ['ident-token', 'red'],
        [')-token', ')'],
        [')-token', ')']
      ],
      {
        customProperty: {
          '--foo': 'currentColor'
        }
      }
    );
    assert.deepEqual(res, [[[')-token', ')']], 'currentColor'], 'result');
  });

  it('should get value', () => {
    const res = func(
      [
        ['ident-token', '--foo'],
        ['comma-token', ','],
        ['whitespace-token', ' '],
        ['ident-token', 'red'],
        [')-token', ')'],
        [')-token', ')']
      ],
      {
        customProperty: {
          '--foo': 'var(--bar)',
          '--bar': 'blue'
        }
      }
    );
    assert.deepEqual(res, [[[')-token', ')']], 'blue'], 'result');
  });

  it('should get value', () => {
    const res = func(
      [
        ['ident-token', '--foo'],
        ['comma-token', ','],
        ['whitespace-token', ' '],
        ['ident-token', 'red'],
        [')-token', ')'],
        [')-token', ')']
      ],
      {
        customProperty: {
          '--foo': 'var(--bar)',
          '--bar': 'bar'
        }
      }
    );
    assert.deepEqual(res, [[[')-token', ')']], 'red'], 'result');
  });

  it('should get value', () => {
    const res = func(
      [
        ['ident-token', '--foo'],
        ['comma-token', ','],
        ['whitespace-token', ' '],
        ['ident-token', 'red'],
        [')-token', ')'],
        [')-token', ')']
      ],
      {
        customProperty: {
          '--foo': 'var(--bar)',
          '--bar': 'initial'
        }
      }
    );
    assert.deepEqual(res, [[[')-token', ')']], 'red'], 'result');
  });

  it('should get value', () => {
    const res = func(
      [
        ['ident-token', '--foo'],
        ['comma-token', ','],
        ['whitespace-token', ' '],
        ['ident-token', '10px'],
        [')-token', ')'],
        [')-token', ')']
      ],
      {
        customProperty: {
          '--foo': 'var(--bar)',
          '--bar': '20px'
        }
      }
    );
    assert.deepEqual(res, [[[')-token', ')']], '20px'], 'result');
  });

  it('should get value', () => {
    const res = func(
      [
        ['ident-token', '--foo'],
        ['comma-token', ','],
        ['whitespace-token', ' '],
        ['ident-token', 'red'],
        [')-token', ')'],
        [')-token', ')']
      ],
      {
        customProperty: {
          '--foo': 'rgb(255 0 calc(255 / 2))'
        }
      }
    );
    assert.deepEqual(res, [[[')-token', ')']], 'rgb(255 0 127.5)'], 'result');
  });

  it('should get value', () => {
    const res = func(
      [
        ['ident-token', '--foo'],
        ['comma-token', ','],
        ['whitespace-token', ' '],
        ['ident-token', 'red'],
        [')-token', ')'],
        [')-token', ')']
      ],
      {
        customProperty: {
          '--foo': 'color-mix(in oklab, rgb(255 0 0), green)'
        }
      }
    );
    assert.deepEqual(
      res,
      [[[')-token', ')']], 'color-mix(in oklab, rgb(255 0 0), green)'],
      'result'
    );
  });

  it('should get value', () => {
    const res = func(
      [
        ['ident-token', '--foo'],
        ['comma-token', ','],
        ['whitespace-token', ' '],
        ['ident-token', 'red'],
        [')-token', ')'],
        [')-token', ')']
      ],
      {
        customProperty: {
          '--foo': 'transparent'
        }
      }
    );
    assert.deepEqual(res, [[[')-token', ')']], 'transparent'], 'result');
  });

  it('should get value', () => {
    const res = func(
      [
        ['function-token', 'var('],
        ['ident-token', '--foo'],
        ['comma-token', ','],
        ['whitespace-token', ' '],
        ['ident-token', 'red'],
        [')-token', ')'],
        [')-token', ')']
      ],
      {
        customProperty: {
          '--foo': 'blue'
        }
      }
    );
    assert.deepEqual(res, [[], 'blue'], 'result');
  });

  it('should get value', () => {
    const res = func(
      [
        ['function-token', 'var('],
        ['ident-token', '--foo'],
        ['comma-token', ','],
        ['whitespace-token', ' '],
        ['ident-token', 'red'],
        [')-token', ')'],
        [')-token', ')']
      ],
      {
        customProperty: {
          '--foo': 'calc(1 / 2)'
        }
      }
    );
    assert.deepEqual(res, [[], 'red'], 'result');
  });

  it('should get value', () => {
    const res = func(
      [
        ['function-token', 'var('],
        ['ident-token', '--foo'],
        ['comma-token', ','],
        ['whitespace-token', ' '],
        ['ident-token', '1'],
        [')-token', ')'],
        [')-token', ')']
      ],
      {
        customProperty: {
          '--foo': 'calc(1 / 2)'
        }
      }
    );
    assert.deepEqual(res, [[], '0.5'], 'result');
  });

  it('should get value', () => {
    const res = func(
      [
        ['function-token', 'var('],
        ['ident-token', '--foo'],
        ['comma-token', ','],
        ['whitespace-token', ' '],
        ['ident-token', 'red'],
        [')-token', ')'],
        [')-token', ')']
      ],
      {
        customProperty: {
          '--foo': 'initial'
        }
      }
    );
    assert.deepEqual(res, [[], 'red'], 'result');
  });

  it('should break loop if token is falsy', () => {
    const res = func([undefined] as any);
    assert.deepEqual(res, [[], ''], 'result');
  });

  it('should return null when var() resolves to falsy value', () => {
    const res = css.resolveVar('var(--a, var(--missing))', {
      customProperty: {}
    });
    assert.strictEqual(res, null);
  });

  it('should fallback to next valid value if available', () => {
    const res = css.resolveVar('var(--a, var(--missing, red))', {
      customProperty: {}
    });
    assert.strictEqual(res, 'red');
  });

  it('should resolve value using a plain function resolver', () => {
    const tokens = tokenize({ css: '--foo)' });
    const [, resolvedValue] = func(tokens, {
      customProperty: {
        '--foo': name => `${name}-resolved`
      }
    });
    assert.strictEqual(resolvedValue, '--foo-resolved');
  });

  it('should resolve value using a static string resolver', () => {
    const tokens = tokenize({ css: '--foo)' });
    const [, resolvedValue] = func(tokens, {
      customProperty: {
        '--foo': '20px'
      }
    });
    assert.strictEqual(resolvedValue, '20px');
  });
});

describe('parse CSS var() tokens', () => {
  const func = css.parseVarTokens;

  it('should get null object', () => {
    const res = func([
      ['function-token', 'var('],
      ['ident-token', '--foo'],
      [')-token', ')']
    ]);
    assert.deepEqual(res, null, 'result');
  });

  it('should get value', () => {
    const res = func([[]]);
    assert.deepEqual(res, [''], 'result');
  });

  it('should get value', () => {
    const res = func([
      ['function-token', 'var('],
      ['ident-token', '--foo'],
      ['comma-token', ','],
      ['whitespace-token', ' '],
      ['ident-token', 'red'],
      [')-token', ')']
    ]);
    assert.deepEqual(res, ['red'], 'result');
  });

  it('should get value', () => {
    const res = func([
      ['function-token', 'calc('],
      ['whitespace-token', ' '],
      ['function-token', 'var('],
      ['ident-token', '--foo'],
      ['comma-token', ','],
      ['whitespace-token', ' '],
      ['ident-token', 'red'],
      [')-token', ')'],
      ['whitespace-token', ' '],
      [')-token', ')']
    ]);
    assert.deepEqual(res, ['calc(', 'red', ')'], 'result');
  });

  it('should get value', () => {
    const res = func([
      ['whitespace-token', ' '],
      ['function-token', 'calc('],
      ['whitespace-token', ' '],
      ['function-token', 'var('],
      ['ident-token', '--foo'],
      ['comma-token', ','],
      ['whitespace-token', ' '],
      ['ident-token', 'red'],
      [')-token', ')'],
      ['whitespace-token', ' '],
      [')-token', ')']
    ]);
    assert.deepEqual(res, ['calc(', 'red', ')'], 'result');
  });

  it('should get value', () => {
    const res = func([
      ['ident-token', '--foo'],
      [')-token', ')'],
      ['whitespace-token', ' '],
      [')-token', ')']
    ]);
    assert.deepEqual(res, ['--foo', ')', ')'], 'result');
  });

  it('should get value', () => {
    const res = func([[')-token', ')']]);
    assert.deepEqual(res, [')'], 'result');
  });

  it('should break loop if token is falsy', () => {
    const res = func([undefined] as any);
    assert.deepEqual(res, [], 'result');
  });
});

describe('resolve CSS var() from tokens', () => {
  const func = css.resolveVarFromTokens;

  it('should resolve var() tokens with customProperty', () => {
    const tokens = tokenize({ css: 'var(--foo)' });
    assert.strictEqual(
      func(tokens, {
        customProperty: {
          '--foo': 'red'
        }
      }),
      'red'
    );
  });

  it('should resolve var() tokens with fallback value', () => {
    const tokens = tokenize({ css: 'var(--missing, blue)' });
    assert.strictEqual(func(tokens), 'blue');
  });

  it('should resolve calc() inside var() tokens', () => {
    const tokens = tokenize({ css: 'calc(var(--half) * 255)' });
    assert.strictEqual(
      func(tokens, {
        customProperty: {
          '--half': '0.5'
        }
      }),
      '127.5'
    );
  });

  it('should pass through options such as format to cssCalc()', () => {
    const tokens = tokenize({ css: 'calc(var(--val) / 3)' });
    assert.strictEqual(
      func(tokens, {
        customProperty: {
          '--val': '2'
        },
        format: 'specifiedValue'
      }),
      'calc(0.666667)'
    );
  });

  it('should return null when parseVarTokens returns null', () => {
    const tokens = tokenize({ css: 'var(--missing)' });
    assert.strictEqual(func(tokens), null);
  });
});

describe('resolve CSS var()', () => {
  const func = css.resolveVar;

  it('should throw', () => {
    assert.throws(() => func(), TypeError, 'undefined is not a string.');
  });

  it('should return null if value exceeds max length', () => {
    const value = 'a'.repeat(11);
    const res = func(value, { maxLength: 10 });
    assert.strictEqual(res, null);
  });

  it('should get value', () => {
    const res = func('');
    assert.strictEqual(res, '', 'result');
  });

  it('should get value', () => {
    const res = func('foo');
    assert.strictEqual(res, 'foo', 'result');
  });

  it('should get value', () => {
    const res = func('var(--foo)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'var(--foo)', 'result');
  });

  it('should get null object', () => {
    const res = func('var(--foo)');
    assert.deepEqual(res, null, 'result');

    const res2 = func('var(--foo)');
    assert.deepEqual(res2, null, 'result');
  });

  it('should get value', () => {
    const res = func('var(--foo)', {
      customProperty: {
        '--foo': 'red'
      }
    });
    assert.strictEqual(res, 'red', 'result');

    const res2 = func('var(--foo)', {
      customProperty: {
        '--foo': 'red'
      }
    });
    assert.strictEqual(res2, 'red', 'result');
  });

  it('should get value', () => {
    const getPropertyValue = v => {
      let res;
      switch (v) {
        case '--foo':
          res = 'blue';
          break;
        case '--bar':
          res = 'green';
          break;
        case '--baz':
          res = 'yellow';
          break;
        default:
      }
      return res;
    };
    const res = func('var(--foo)', {
      customProperty: {
        callback: getPropertyValue
      }
    });
    assert.strictEqual(res, 'blue', 'result');

    const res2 = func('var(--foo)', {
      customProperty: {
        callback: getPropertyValue
      }
    });
    assert.strictEqual(res2, 'blue', 'result');
  });

  it('should get value', () => {
    const colorMap = {
      '--foo': 'blue',
      '--bar': 'green',
      '--baz': 'yellow'
    };
    const getPropertyValue = v => {
      const res = colorMap[v];
      return res;
    };
    const res = func('var(--qux, red)', {
      customProperty: {
        callback: getPropertyValue
      }
    });
    assert.strictEqual(res, 'red', 'result');

    colorMap['--qux'] = 'cyan';
    const res2 = func('var(--qux, red)', {
      customProperty: {
        callback: getPropertyValue
      }
    });
    assert.strictEqual(res2, 'cyan', 'result');

    colorMap['--qux'] = 'teal';
    const res3 = func('var(--qux, red)', {
      customProperty: {
        callback: getPropertyValue
      }
    });
    assert.strictEqual(res3, 'teal', 'result');
  });

  it('should get value', () => {
    const res = func('rgb( 0 calc( var( --max-rgb ) * var( --half ) ) 0 )', {
      customProperty: {
        '--half': '.5',
        '--max-rgb': '255'
      }
    });
    assert.strictEqual(res, 'rgb(0 127.5 0)', 'result');

    const res2 = func('rgb( 0 calc( var( --max-rgb ) * var( --half ) ) 0 )', {
      customProperty: {
        '--half': '.5',
        '--max-rgb': '255'
      }
    });
    assert.strictEqual(res2, 'rgb(0 127.5 0)', 'result');
  });

  it('should return null when resolved color length exceeds maxLength', () => {
    const value = 'var(--a)';
    const resolvedValue = '12345678901';
    const res = css.resolveVar(value, {
      maxLength: 10,
      customProperty: {
        '--a': resolvedValue
      }
    });
    assert.strictEqual(res, null);

    const cachedRes = css.resolveVar(value, {
      maxLength: 10,
      customProperty: {
        '--a': resolvedValue
      }
    });
    assert.strictEqual(cachedRes, null);
  });
});

describe('CSS var()', () => {
  const func = css.cssVar;

  it('should get value', () => {
    const res = func('');
    assert.strictEqual(res, '', 'result');
  });

  it('should get value', () => {
    const res = func('var(--foo)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'var(--foo)', 'result');
  });

  it('should get empty string', () => {
    const res = func('var(--foo)');
    assert.strictEqual(res, '', 'result');
  });

  it('should get value', () => {
    const res = func('var(--foo)', {
      customProperty: {
        '--foo': 'red'
      }
    });
    assert.strictEqual(res, 'red', 'result');
  });

  it('should get value', () => {
    const getPropertyValue = v => {
      let res;
      switch (v) {
        case '--foo':
          res = 'blue';
          break;
        case '--bar':
          res = 'green';
          break;
        case '--baz':
          res = 'yellow';
          break;
        default:
      }
      return res;
    };
    const res = func('var(--foo)', {
      customProperty: {
        callback: getPropertyValue
      }
    });
    assert.strictEqual(res, 'blue', 'result');
  });

  it('should get value', () => {
    const colorMap = {
      '--foo': 'blue',
      '--bar': 'green',
      '--baz': 'yellow'
    };
    const getPropertyValue = v => {
      const res = colorMap[v];
      return res;
    };
    const res = func('var(--qux, red)', {
      customProperty: {
        callback: getPropertyValue
      }
    });
    assert.strictEqual(res, 'red', 'result');

    colorMap['--qux'] = 'teal';
    const res2 = func('var(--qux, red)', {
      customProperty: {
        callback: getPropertyValue
      }
    });
    assert.strictEqual(res2, 'teal', 'result');
  });

  it('should get value', () => {
    const res = func('rgb( 0 calc( var( --max-rgb ) * var( --half ) ) 0 )', {
      customProperty: {
        '--half': '.5',
        '--max-rgb': '255'
      }
    });
    assert.strictEqual(res, 'rgb(0 127.5 0)', 'result');
  });
});
