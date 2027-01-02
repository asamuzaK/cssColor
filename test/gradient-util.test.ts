/**
 * gradient-util.test
 */

/* api */
import { tokenize } from '@csstools/css-tokenizer';
import { afterEach, assert, beforeEach, describe, it } from 'vitest';

/* test */
import { lruCache } from '../src/utils/cache';
import * as grad from '../src/gradients/gradient-util';

beforeEach(() => {
  lruCache.clear();
});

afterEach(() => {
  lruCache.clear();
});

describe('split color stop', () => {
  const func = grad.splitColorStop;

  it.each<[string, string[]]>([
    ['red calc/**/(1px)', ['red', 'calc', '(1px)']],
    ['red c/**/alc(1px)', ['red', 'c', 'alc(1px)']],
    ['red/**/calc(1px)', ['red', 'calc(1px)']],
    ['red calc(1px/**/ +/**/ 2px)', ['red', 'calc(1px/**/ +/**/ 2px)']],
    ['rgb(0 /* c */ 0 0) 10%', ['rgb(0 /* c */ 0 0)', '10%']],
    ['/* start */ red 10% /* end */', ['red', '10%']],
    ['red calc(1px', ['red', 'calc(1px']],
    ['/**/ ', []]
  ])('should preserve original component values in %s', (value, expected) => {
    assert.deepEqual(func(value), expected);
  });

  it('should preserve the tokens inside a calculation', () => {
    const value = 'calc(1px + m\\69/**/n(2px, 3px))';
    const [position] = func(`red ${value}`).slice(1);
    assert.deepEqual(tokenize({ css: position! }), tokenize({ css: value }));
  });
});

describe('is valid gradient position', () => {
  const func = grad.isValidPosition;

  it('should return false for undefined value', () => {
    const res = func();
    assert.strictEqual(res, false, 'result');
  });

  it('should return false for non-string value', () => {
    const res = func(1);
    assert.strictEqual(res, false, 'result');
  });

  it('should return empty string and true for empty string value', () => {
    const res = func('');
    assert.strictEqual(res, false, 'result');
  });

  it('should return empty string and true for space', () => {
    const res = func(' ');
    assert.strictEqual(res, false, 'result');
  });

  it.each<[string, boolean, boolean]>([
    ['0', false, true],
    ['10px', false, true],
    ['50%', false, true],
    ['10deg', false, false],
    ['calc(100% - 24px)', false, true],
    ['min(1px, 2%)', false, true],
    ['calc(1px/**/ +/**/ 2px)', false, true],
    ['calc/**/(1px)', false, false],
    ['c/**/alc(1px)', false, false],
    ['calc(1px/**/+/**/2px)', false, false],
    ['calc(1px + m\\69/**/n(2px, 3px))', false, false],
    ['calc(1px * 2px / 1px)', false, false],
    ['0', true, true],
    ['1', true, false],
    ['10deg', true, true],
    ['50%', true, true],
    ['10px', true, false],
    ['calc(0)', true, false],
    ['calc(10%)', true, true],
    ['calc(10% + 5deg)', true, true],
    ['calc(1px)', true, false],
    ['calc(1 + 2)', true, false],
    ['calc(10deg * 5deg)', true, false],
    ['calc(10deg+5%)', true, false],
    ['red', false, false]
  ])('should validate %s with conic=%s', (value, isConic, expected) => {
    assert.strictEqual(func(value, isConic), expected);
  });
});

describe('get gradient type', () => {
  const func = grad.getGradientType;

  it('should get empty string', () => {
    const res = func();
    assert.strictEqual(res, '', 'result');
  });

  it('should get empty string', () => {
    const res = func('foo');
    assert.strictEqual(res, '', 'result');
  });

  it('should get empty string', () => {
    const res = func('foo-gradient(red, blue)');
    assert.strictEqual(res, '', 'result');
  });

  it('should get value', () => {
    const res = func('linear-gradient(green, blue)');
    assert.strictEqual(res, 'linear-gradient', 'result');
  });

  it('should get value', () => {
    const res = func('repeating-linear-gradient(green, blue)');
    assert.strictEqual(res, 'repeating-linear-gradient', 'result');
  });

  it('should get value', () => {
    const res = func('radial-gradient(green, blue)');
    assert.strictEqual(res, 'radial-gradient', 'result');
  });

  it('should get value', () => {
    const res = func('repeating-radial-gradient(green, blue)');
    assert.strictEqual(res, 'repeating-radial-gradient', 'result');
  });

  it('should get value', () => {
    const res = func('conic-gradient(green, blue)');
    assert.strictEqual(res, 'conic-gradient', 'result');
  });

  it('should get value', () => {
    const res = func('repeating-conic-gradient(green, blue)');
    assert.strictEqual(res, 'repeating-conic-gradient', 'result');
  });

  it('should return empty string when trimmed value is falsy', () => {
    assert.strictEqual(func(''), '');
    assert.strictEqual(func('   '), '');
    assert.strictEqual(func('\t\n'), '');
  });
});

describe('gradient case normalization', () => {
  it('should lowercase math function names in color hint stop list', () => {
    const res = grad.validateColorStopList(
      ['red', 'CALC(10px + 20%)', 'blue'],
      'linear-gradient',
      { format: 'specifiedValue' }
    );
    assert.deepEqual(res, {
      colorStops: ['red', 'calc(20% + 10px)', 'blue'],
      valid: true
    });
  });

  it('should evaluate and simplify math functions in computedValue', () => {
    const res = grad.validateColorStopList(
      ['red', 'CALC(10px + 20px)', 'blue'],
      'linear-gradient',
      { format: 'computedValue' }
    );
    assert.deepEqual(res, {
      colorStops: ['rgb(255, 0, 0)', '30px', 'rgb(0, 0, 255)'],
      valid: true
    });
  });

  it('should lowercase math function names in color stop positions', () => {
    const res = grad.validateColorStopList(
      ['red MIN(10%, 20px)', 'blue MAX(50%, 80px)'],
      'linear-gradient',
      { format: 'specifiedValue' }
    );
    assert.deepEqual(res, {
      colorStops: ['red min(10%, 20px)', 'blue max(50%, 80px)'],
      valid: true
    });
  });

  it('should preserve math function casing when preserveCase is true', () => {
    const res = grad.validateColorStopList(
      ['red', 'CALC(10px + 20%)', 'blue'],
      'linear-gradient',
      { format: 'specifiedValue', preserveCase: true }
    );
    assert.deepEqual(res, {
      colorStops: ['red', 'CALC(20% + 10px)', 'blue'],
      valid: true
    });
  });

  it('should lowercase math function names when reaching normalizeStopPosition', () => {
    const res = grad.validateColorStopList(
      ['red', 'CALC(10px + 20%)', 'blue'],
      'linear-gradient',
      { format: 'specifiedValue' }
    );
    assert.deepEqual(res, {
      colorStops: ['red', 'calc(20% + 10px)', 'blue'],
      valid: true
    });
  });
});

describe('validate linear gradient line', () => {
  const func = grad.validateLinearGradientLine;

  it('should return false for undefined value', () => {
    const res = func();
    assert.deepEqual(
      res,
      {
        line: '',
        valid: false
      },
      'result'
    );
  });

  it('should return false for non-string value', () => {
    const res = func(1);
    assert.deepEqual(
      res,
      {
        line: '',
        valid: false
      },
      'result'
    );
  });

  it('should return empty string and true for empty string value', () => {
    const res = func('');
    assert.deepEqual(
      res,
      {
        line: '',
        valid: true
      },
      'result'
    );
  });

  it('should return empty string and true for space', () => {
    const res = func(' ');
    assert.deepEqual(
      res,
      {
        line: '',
        valid: true
      },
      'result'
    );
  });

  it('should return false for comment', () => {
    const res = func('/* comment */');
    assert.deepEqual(
      res,
      {
        line: '/* comment */',
        valid: false
      },
      'result'
    );
  });

  it('should return false for invalid syntax', () => {
    const res = func('foo');
    assert.deepEqual(
      res,
      {
        line: 'foo',
        valid: false
      },
      'result'
    );
  });

  it('should validate angle units', () => {
    const res = func('45deg');
    assert.deepEqual(
      res,
      {
        line: '45deg',
        valid: true
      },
      'result'
    );
  });

  it('should validate side-or-corner keywords', () => {
    const res = func('to left top');
    assert.deepEqual(
      res,
      {
        line: 'to left top',
        valid: true
      },
      'result'
    );
  });

  it('should normalize default "to bottom" to empty string', () => {
    const res = func('to  bottom');
    assert.deepEqual(
      res,
      {
        line: '',
        valid: true
      },
      'result'
    );
  });

  it('should keep color space interpolation and remove "to bottom"', () => {
    const res = func('to bottom in oklab');
    assert.deepEqual(
      res,
      {
        line: 'in oklab',
        valid: true
      },
      'result'
    );
  });

  it('should keep color space interpolation with custom angle', () => {
    const res = func('90deg in hsl longer hue');
    assert.deepEqual(
      res,
      {
        line: '90deg in hsl longer hue',
        valid: true
      },
      'result'
    );
  });
});

describe('validate radial gradient line', () => {
  const func = grad.validateRadialGradientLine;

  it('should return false for undefined value', () => {
    const res = func();
    assert.deepEqual(
      res,
      {
        line: '',
        valid: false
      },
      'result'
    );
  });

  it('should return false for non-string value', () => {
    const res = func(1);
    assert.deepEqual(
      res,
      {
        line: '',
        valid: false
      },
      'result'
    );
  });

  it('should return empty string and true for empty string value', () => {
    const res = func('');
    assert.deepEqual(
      res,
      {
        line: '',
        valid: true
      },
      'result'
    );
  });

  it('should return empty string and true for space', () => {
    const res = func(' ');
    assert.deepEqual(
      res,
      {
        line: '',
        valid: true
      },
      'result'
    );
  });

  it('should return false for comment', () => {
    const res = func('/* comment */');
    assert.deepEqual(
      res,
      {
        line: '/* comment */',
        valid: false
      },
      'result'
    );
  });

  it('should return false for invalid syntax', () => {
    const res = func('foo');
    assert.deepEqual(
      res,
      {
        line: 'foo',
        valid: false
      },
      'result'
    );
  });

  it('should validate circle shape and normalize center position', () => {
    const res = func('circle at center');
    assert.deepEqual(
      res,
      {
        line: 'circle',
        valid: true
      },
      'result'
    );
  });

  it('should remove default values (ellipse farthest-corner at center)', () => {
    const res = func('ellipse farthest-corner at center');
    assert.deepEqual(
      res,
      {
        line: '',
        valid: true
      },
      'result'
    );
  });

  it('should keep "at center left"', () => {
    const res = func('at center left');
    assert.deepEqual(
      res,
      {
        line: 'at 0% 50%',
        valid: true
      },
      'result'
    );
  });

  it('should keep "at center 10px"', () => {
    const res = func('at center 10px');
    assert.deepEqual(
      res,
      {
        line: 'at 50% 10px',
        valid: true
      },
      'result'
    );
  });

  it('should normalize default "at center center"', () => {
    const res = func('at center center');
    assert.deepEqual(
      res,
      {
        line: '',
        valid: true
      },
      'result'
    );
  });

  it('should remove default "at center" before color space', () => {
    const res = func('at center in hsl');
    assert.deepEqual(
      res,
      {
        line: 'in hsl',
        valid: true
      },
      'result'
    );
  });

  it('should remove default "at center" before color space in any case', () => {
    const res = func('AT Center IN hsl');
    assert.deepEqual(
      res,
      {
        line: 'IN hsl',
        valid: true
      },
      'result'
    );
  });

  it('should keep "at center left in hsl"', () => {
    const res = func('at center left in hsl');
    assert.deepEqual(
      res,
      {
        line: 'at 0% 50% in hsl',
        valid: true
      },
      'result'
    );
  });

  it('should validate size keyword', () => {
    const res = func('ellipse closest-side');
    assert.deepEqual(
      res,
      {
        line: 'closest-side',
        valid: true
      },
      'result'
    );
  });

  it('should wrap non-percentage right/bottom offsets in calc(100% - ...)', () => {
    const res = func('at left 10px bottom 20px');
    assert.deepEqual(
      res,
      {
        line: 'at 10px calc(100% - 20px)',
        valid: true
      },
      'result'
    );
  });

  it('should omit default center position in computed radial gradient line', () => {
    const res = func('at center', { format: 'computedValue' });
    assert.deepEqual(
      res,
      {
        line: '',
        valid: true
      },
      'result'
    );
  });
});

describe('validate conic gradient line', () => {
  const func = grad.validateConicGradientLine;

  it('should return false for undefined value', () => {
    const res = func();
    assert.deepEqual(
      res,
      {
        line: '',
        valid: false
      },
      'result'
    );
  });

  it('should return false for non-string value', () => {
    const res = func(1);
    assert.deepEqual(
      res,
      {
        line: '',
        valid: false
      },
      'result'
    );
  });

  it('should return empty string and true for empty string value', () => {
    const res = func('');
    assert.deepEqual(
      res,
      {
        line: '',
        valid: true
      },
      'result'
    );
  });

  it('should return empty string and true for space', () => {
    const res = func(' ');
    assert.deepEqual(
      res,
      {
        line: '',
        valid: true
      },
      'result'
    );
  });

  it('should return false for comment', () => {
    const res = func('/* comment */');
    assert.deepEqual(
      res,
      {
        line: '/* comment */',
        valid: false
      },
      'result'
    );
  });

  it('should return false for invalid syntax', () => {
    const res = func('foo');
    assert.deepEqual(
      res,
      {
        line: 'foo',
        valid: false
      },
      'result'
    );
  });

  it('should validate from angle', () => {
    const res = func('from 45deg');
    assert.deepEqual(
      res,
      {
        line: 'from 45deg',
        valid: true
      },
      'result'
    );
  });

  it('should normalize default "at center"', () => {
    const res = func('at center');
    assert.deepEqual(
      res,
      {
        line: '',
        valid: true
      },
      'result'
    );
  });

  it('should keep "at center left"', () => {
    const res = func('at center left');
    assert.deepEqual(
      res,
      {
        line: 'at 0% 50%',
        valid: true
      },
      'result'
    );
  });

  it('should keep "at center 10px"', () => {
    const res = func('at center 10px');
    assert.deepEqual(
      res,
      {
        line: 'at 50% 10px',
        valid: true
      },
      'result'
    );
  });

  it('should normalize default "at center center"', () => {
    const res = func('at center center');
    assert.deepEqual(
      res,
      {
        line: '',
        valid: true
      },
      'result'
    );
  });

  it('should remove default "at center" before color space', () => {
    const res = func('at center in hsl');
    assert.deepEqual(
      res,
      {
        line: 'in hsl',
        valid: true
      },
      'result'
    );
  });

  it('should remove default "at center" before color space in any case', () => {
    const res = func('AT Center IN hsl');
    assert.deepEqual(
      res,
      {
        line: 'IN hsl',
        valid: true
      },
      'result'
    );
  });

  it('should keep "at center left in hsl"', () => {
    const res = func('at center left in hsl');
    assert.deepEqual(
      res,
      {
        line: 'at 0% 50% in hsl',
        valid: true
      },
      'result'
    );
  });

  it('should keep "from 45deg at center top"', () => {
    const res = func('from 45deg at center top');
    assert.deepEqual(
      res,
      {
        line: 'from 45deg at 50% 0%',
        valid: true
      },
      'result'
    );
  });
});

describe('validate gradient line', () => {
  const func = grad.validateGradientLine;

  it.each([
    [
      'linear',
      'in oklch MAX(10DEG, .25TURN)',
      'in oklch calc(90deg)',
      'in oklch 90deg'
    ],
    [
      'conic',
      'FROM CLAMP(0deg, 40deg, 1turn) at center',
      'from calc(40deg)',
      'from 40deg'
    ],
    [
      'radial',
      'ellipse farthest-corner at center calc(10% + 20%)',
      'at center calc(30%)',
      'at 50% 30%'
    ],
    [
      'radial',
      'at left calc(1px * 2) top min(20%, 30%)',
      'at left calc(2px) top calc(20%)',
      'at 2px 20%'
    ],
    [
      'radial',
      'at bottom calc(10px + 5px) right calc(20% + 5%)',
      'at right calc(25%) bottom calc(15px)',
      'at 75% calc(100% - 15px)'
    ],
    [
      'conic',
      'at right calc(10% - 3px) top min(1px, 5%)',
      'at right calc(10% - 3px) top min(1px, 5%)',
      'at calc(100% - calc(10% - 3px)) min(1px, 5%)'
    ],
    [
      'conic',
      'from 10deg at calc(25% * 2) calc(50%) in hsl',
      'from 10deg at calc(50%) calc(50%) in hsl',
      'from 10deg in hsl'
    ]
  ])(
    'should resolve math in a %s gradient line: %s',
    (type, value, specified, computed) => {
      assert.deepEqual(
        func(value, `${type}-gradient`, { format: 'specifiedValue' }),
        {
          line: specified,
          valid: true
        }
      );
      assert.deepEqual(
        func(value, `${type}-gradient`, { format: 'computedValue' }),
        {
          line: computed,
          valid: true
        }
      );
    }
  );

  it.each([
    ['linear', 'calc(10% + 5deg)'],
    ['conic', 'from min(10%, 5deg)'],
    ['conic', 'at center calc(5deg)'],
    ['radial', 'at clamp(0, 1, 2)'],
    ['radial', 'circle min(10%, 20%)'],
    ['radial', 'ellipse calc(10px)'],
    ['radial', 'circle calc(10px) 20px'],
    ['radial', 'calc(10px) -20px']
  ])('should reject invalid math in a %s gradient line: %s', (type, value) => {
    assert.deepEqual(func(value, `${type}-gradient`), {
      line: value,
      valid: false
    });
  });

  it('should reject a calculation longer than maxLength', () => {
    const value = 'at bottom calc(10px + 5px) right 25%';
    assert.deepEqual(func(value, 'radial-gradient', { maxLength: 12 }), {
      line: value,
      valid: false
    });
  });

  it('should preserve gradient line casing when preserveCase is true', () => {
    assert.deepEqual(
      func('FROM calc(2 * 15DEG) AT CENTER calc(10PX)', 'conic-gradient', {
        format: 'specifiedValue',
        preserveCase: true
      }),
      { line: 'FROM calc(30DEG) AT CENTER calc(10PX)', valid: true }
    );
  });

  it('should get false', () => {
    const res = func();
    assert.deepEqual(
      res,
      {
        line: undefined,
        valid: false
      },
      'result'
    );
  });

  it('should get false', () => {
    const res = func('foo');
    assert.deepEqual(
      res,
      {
        line: 'foo',
        valid: false
      },
      'result'
    );
  });

  it('should get false', () => {
    const res = func('foo', 'bar');
    assert.deepEqual(
      res,
      {
        line: 'foo',
        valid: false
      },
      'result'
    );
  });

  it('should get false', () => {
    const res = func('foo', 'linear-gradient');
    assert.deepEqual(
      res,
      {
        line: 'foo',
        valid: false
      },
      'result'
    );
  });

  it('should get true', () => {
    const res = func('from 45deg', 'conic-gradient');
    assert.deepEqual(
      res,
      {
        line: 'from 45deg',
        valid: true
      },
      'result'
    );
  });

  it('should get true', () => {
    const res = func('from 90deg at 0 0', 'conic-gradient');
    assert.deepEqual(
      res,
      {
        line: 'from 90deg at 0 0',
        valid: true
      },
      'result'
    );
  });

  it('should get true', () => {
    const res = func('in hsl longer hue', 'conic-gradient');
    assert.deepEqual(
      res,
      {
        line: 'in hsl longer hue',
        valid: true
      },
      'result'
    );
  });

  it('should get true', () => {
    const res = func('circle at center', 'radial-gradient');
    assert.deepEqual(
      res,
      {
        line: 'circle',
        valid: true
      },
      'result'
    );
  });

  it('should get true', () => {
    const res = func('in hsl longer hue', 'radial-gradient');
    assert.deepEqual(
      res,
      {
        line: 'in hsl longer hue',
        valid: true
      },
      'result'
    );
  });

  it('should get true', () => {
    const res = func('circle at center in hsl longer hue', 'radial-gradient');
    assert.deepEqual(
      res,
      {
        line: 'circle in hsl longer hue',
        valid: true
      },
      'result'
    );
  });

  it('should get true', () => {
    const res = func('circle at center in hsl', 'radial-gradient');
    assert.deepEqual(
      res,
      {
        line: 'circle in hsl',
        valid: true
      },
      'result'
    );
  });

  it('should get true', () => {
    const res = func('ellipse closest-side', 'radial-gradient');
    assert.deepEqual(
      res,
      {
        line: 'closest-side',
        valid: true
      },
      'result'
    );
  });

  it('should get true', () => {
    const res = func('45deg', 'linear-gradient');
    assert.deepEqual(
      res,
      {
        line: '45deg',
        valid: true
      },
      'result'
    );
  });

  it('should get true', () => {
    const res = func('to left top', 'linear-gradient');
    assert.deepEqual(
      res,
      {
        line: 'to left top',
        valid: true
      },
      'result'
    );
  });

  it('should get true', () => {
    const res = func('in oklab', 'linear-gradient');
    assert.deepEqual(
      res,
      {
        line: 'in oklab',
        valid: true
      },
      'result'
    );
  });

  it('should get true', () => {
    const res = func('to  bottom', 'linear-gradient');
    assert.deepEqual(
      res,
      {
        line: '',
        valid: true
      },
      'result'
    );
  });

  it('should get true', () => {
    const res = func('ellipse farthest-corner at  center', 'radial-gradient');
    assert.deepEqual(
      res,
      {
        line: '',
        valid: true
      },
      'result'
    );
  });

  it('should get true', () => {
    const res = func('at  center', 'conic-gradient');
    assert.deepEqual(
      res,
      {
        line: '',
        valid: true
      },
      'result'
    );
  });
});

describe('validate color stop list', () => {
  const func = grad.validateColorStopList;

  it('should get false', () => {
    const res = func();
    assert.deepEqual(
      res,
      {
        colorStops: undefined,
        valid: false
      },
      'result'
    );
  });

  it('should get false', () => {
    const res = func(['foo']);
    assert.deepEqual(
      res,
      {
        colorStops: ['foo'],
        valid: false
      },
      'result'
    );
  });

  it('should get false', () => {
    const res = func(['foo'], 'bar');
    assert.deepEqual(
      res,
      {
        colorStops: ['foo'],
        valid: false
      },
      'result'
    );
  });

  it('should get false', () => {
    const res = func(['foo'], 'linear-gradient');
    assert.deepEqual(
      res,
      {
        colorStops: ['foo'],
        valid: false
      },
      'result'
    );
  });

  it('should get false', () => {
    const res = func(['red'], 'linear-gradient');
    assert.deepEqual(
      res,
      {
        colorStops: ['red'],
        valid: false
      },
      'result'
    );
  });

  it('should get false', () => {
    const res = func(['red', 'foo'], 'linear-gradient');
    assert.deepEqual(
      res,
      {
        colorStops: ['red', 'foo'],
        valid: false
      },
      'result'
    );
  });

  it('should get true', () => {
    const res = func(['blue', 'green', 'yellow 180deg'], 'conic-gradient', {
      format: 'specifiedValue'
    });
    assert.deepEqual(
      res,
      {
        colorStops: ['blue', 'green', 'yellow 180deg'],
        valid: true
      },
      'result'
    );
  });

  it('should get true', () => {
    const res = func(
      ['red 36deg', 'orange 36deg 170deg', 'yellow 170deg'],
      'conic-gradient',
      {
        format: 'specifiedValue'
      }
    );
    assert.deepEqual(
      res,
      {
        colorStops: ['red 36deg', 'orange 36deg 170deg', 'yellow 170deg'],
        valid: true
      },
      'result'
    );
  });

  it('should get true', () => {
    const res = func(['lime 28px', 'red 77%', 'cyan'], 'linear-gradient', {
      format: 'specifiedValue'
    });
    assert.deepEqual(
      res,
      {
        colorStops: ['lime 28px', 'red 77%', 'cyan'],
        valid: true
      },
      'result'
    );
  });

  it('should get true', () => {
    const res = func(['cyan 50%', 'palegoldenrod 50%'], 'linear-gradient', {
      format: 'specifiedValue'
    });
    assert.deepEqual(
      res,
      {
        colorStops: ['cyan 50%', 'palegoldenrod 50%'],
        valid: true
      },
      'result'
    );
  });

  it('should get true', () => {
    const res = func(['blue', '10%', 'pink'], 'linear-gradient', {
      format: 'specifiedValue'
    });
    assert.deepEqual(
      res,
      {
        colorStops: ['blue', '10%', 'pink'],
        valid: true
      },
      'result'
    );
  });

  it('should get false', () => {
    const res = func(['blue', '10%', '20%', 'pink'], 'linear-gradient', {
      format: 'specifiedValue'
    });
    assert.deepEqual(
      res,
      {
        colorStops: ['blue', '10%', '20%', 'pink'],
        valid: false
      },
      'result'
    );
  });

  it('should get true', () => {
    const res = func(['#0000ff', '10%', '#008000'], 'linear-gradient', {
      format: 'specifiedValue'
    });
    assert.deepEqual(
      res,
      {
        colorStops: ['rgb(0, 0, 255)', '10%', 'rgb(0, 128, 0)'],
        valid: true
      },
      'result'
    );
  });

  it('should get true', () => {
    const res = func(['blue', '10%', 'green'], 'linear-gradient', {
      format: 'specifiedValue'
    });
    assert.deepEqual(
      res,
      {
        colorStops: ['blue', '10%', 'green'],
        valid: true
      },
      'result'
    );
  });

  it('should get true', () => {
    const res = func(['blue', '10%', 'green'], 'linear-gradient', {
      format: 'computedValue'
    });
    assert.deepEqual(
      res,
      {
        colorStops: ['rgb(0, 0, 255)', '10%', 'rgb(0, 128, 0)'],
        valid: true
      },
      'result'
    );
  });

  it('should get false for non-string items', () => {
    const res = func(['red', undefined as any], 'linear-gradient');
    assert.deepEqual(
      res,
      {
        colorStops: ['red', undefined as any],
        valid: false
      },
      'result'
    );
  });

  it('should get false if a color hint is the first item', () => {
    const res = func(['50%', 'blue'], 'linear-gradient');
    assert.deepEqual(
      res,
      {
        colorStops: ['50%', 'blue'],
        valid: false
      },
      'result'
    );
  });

  it('should get false if a color hint is the last item', () => {
    const res = func(['red', '50%'], 'linear-gradient');
    assert.deepEqual(
      res,
      {
        colorStops: ['red', '50%'],
        valid: false
      },
      'result'
    );
  });

  it('should get false if an item is empty or whitespace', () => {
    const res = func(['red', ''], 'linear-gradient');
    assert.deepEqual(
      res,
      {
        colorStops: ['red', ''],
        valid: false
      },
      'result'
    );
  });

  it('should get false if an item has more than 3 tokens', () => {
    const res = func(['red 10% 20% 30%', 'blue'], 'linear-gradient');
    assert.deepEqual(
      res,
      {
        colorStops: ['red 10% 20% 30%', 'blue'],
        valid: false
      },
      'result'
    );
  });

  it('should get false if position unit is invalid for linear-gradient', () => {
    const res = func(['red 45deg', 'blue'], 'linear-gradient');
    assert.deepEqual(
      res,
      {
        colorStops: ['red 45deg', 'blue'],
        valid: false
      },
      'result'
    );
  });

  it('should get false if position unit is invalid for conic-gradient', () => {
    const res = func(['red 10px', 'blue'], 'conic-gradient');
    assert.deepEqual(
      res,
      {
        colorStops: ['red 10px', 'blue'],
        valid: false
      },
      'result'
    );
  });

  it('should get false if position contains an invalid token', () => {
    const res = func(['red foo', 'blue'], 'linear-gradient');
    assert.deepEqual(
      res,
      {
        colorStops: ['red foo', 'blue'],
        valid: false
      },
      'result'
    );
  });
});
