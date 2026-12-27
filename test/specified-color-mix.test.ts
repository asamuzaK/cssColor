/**
 * specified-color-mix.test
 */

/* api */
import { afterEach, assert, beforeEach, describe, it } from 'vitest';
import { tokenize } from '@csstools/css-tokenizer';

/* test */
import { lruCache } from '../src/utils/cache';
import { resolveSpecifiedValue } from '../src/resolvers/specified-value';
import * as specColorMix from '../src/resolvers/specified-color-mix';

beforeEach(() => {
  lruCache.clear();
});

afterEach(() => {
  lruCache.clear();
});

describe('has unresolved math function', () => {
  const func = specColorMix.hasUnresolvedMath;

  it('should return true for unresolved function tokens', () => {
    for (const expr of [
      'calc(var(--p) * 50%)',
      'calc(env(--safe) * 100%)',
      'calc(attr(data-p %) * 1%)',
      'calc(sign(10px) * 50%)',
      'calc(SIGN(10px) * 50%)'
    ]) {
      const tokens = tokenize({ css: expr });
      assert.isTrue(func(tokens), expr);
    }
  });

  it('should return true for relative length dimension tokens', () => {
    for (const expr of [
      '10em',
      '2rem',
      '50vw',
      '100dvh',
      '25cqw',
      '1.5rlh',
      '10REM'
    ]) {
      const tokens = tokenize({ css: expr });
      assert.isTrue(func(tokens), expr);
    }
  });

  it('should return false for resolved math and non-relative units', () => {
    for (const expr of [
      '',
      '50%',
      '100px',
      '10cm',
      '45deg',
      'calc(10% + 20%)',
      'calc(max(10%, 20%))',
      'rgb(10 20 30)'
    ]) {
      const tokens = tokenize({ css: expr });
      assert.isFalse(func(tokens), expr);
    }
  });

  it('should resolve unit from extra.unit or fall back to raw suffix', () => {
    const extraUpperTokens = tokenize({ css: '10px' }).map(token => {
      const [type, raw, start, end] = token;
      return [type, raw, start, end, { unit: 'REM' }] as typeof token;
    });
    assert.isTrue(func(extraUpperTokens));

    const nonRelativeFallbackTokens = tokenize({ css: '10px' }).map(token => {
      const [type, raw, start, end] = token;
      return [type, raw, start, end, undefined] as typeof token;
    });
    assert.isFalse(func(nonRelativeFallbackTokens));

    const noUnitTokens = tokenize({ css: '10' }).map(token => {
      const [type, raw, start, end] = token;
      return [type, raw, start, end, undefined] as typeof token;
    });
    assert.isFalse(func(noUnitTokens));
  });
});

describe('parse color space', () => {
  const func = specColorMix.parseColorSpace;

  it('should parse rectangular and polar color spaces without hue arc', () => {
    assert.deepEqual(func('in srgb'), {
      colorSpace: 'srgb',
      hueArc: ''
    });
    assert.deepEqual(func('in oklch'), {
      colorSpace: 'oklch',
      hueArc: ''
    });
  });

  it('should parse color space with hue arc before "hue"', () => {
    assert.deepEqual(func('in oklch longer hue'), {
      colorSpace: 'oklch',
      hueArc: 'longer'
    });
    assert.deepEqual(func('in hsl shorter hue'), {
      colorSpace: 'hsl',
      hueArc: 'shorter'
    });
    assert.deepEqual(func('in lch increasing hue'), {
      colorSpace: 'lch',
      hueArc: 'increasing'
    });
    assert.deepEqual(func('in oklch decreasing hue'), {
      colorSpace: 'oklch',
      hueArc: 'decreasing'
    });
  });

  it('should handle case-insensitive color space names', () => {
    assert.deepEqual(func('in OKLCH longer hue'), {
      colorSpace: 'OKLCH',
      hueArc: 'longer'
    });
    assert.deepEqual(func('in Srgb'), {
      colorSpace: 'Srgb',
      hueArc: ''
    });
  });

  it('should return null when not starting with "in"', () => {
    assert.strictEqual(func('srgb'), null);
    assert.strictEqual(func('from oklch'), null);
    assert.strictEqual(func(''), null);
  });

  it('should return null when color space is missing or invalid', () => {
    assert.strictEqual(func('in'), null);
    assert.strictEqual(func('in invalid-space'), null);
    assert.strictEqual(func('in invalid-space longer hue'), null);
  });

  it('should return null for invalid hue interpolation syntax', () => {
    // non-polar color space with hue interpolation
    assert.strictEqual(func('in srgb longer hue'), null);
    assert.strictEqual(func('in xyz longer hue'), null);
    assert.strictEqual(func('in oklab shorter hue'), null);

    // missing hue arc before "hue" (csTokens.length < 4)
    assert.strictEqual(func('in oklch hue'), null);

    // trailing tokens after "hue" (hueIndex !== csTokens.length - 1)
    assert.strictEqual(func('in oklch longer hue extra'), null);

    // extra tokens without "hue" (csTokens.length !== 2)
    assert.strictEqual(func('in oklch longer'), null);
    assert.strictEqual(func('in srgb foo'), null);
  });
});

describe('is possibly percentage', () => {
  const func = specColorMix.isPossiblyPercentage;

  it('should return true for percentage strings', () => {
    assert.strictEqual(func('50%'), true);
    assert.strictEqual(func('12.5%'), true);
    assert.strictEqual(func('0%'), true);
  });

  it('should return true for calc() expressions', () => {
    assert.strictEqual(func('calc(50% + 10%)'), true);
    assert.strictEqual(func('CALC(25%)'), true);
  });

  it('should return true for var() expressions', () => {
    assert.strictEqual(func('var(--pct)'), true);
    assert.strictEqual(func('VAR(--foo)'), true);
  });

  it('should return false for non-percentage strings or non-strings', () => {
    assert.strictEqual(func('red'), false);
    assert.strictEqual(func('100px'), false);
    assert.strictEqual(func('0.5'), false);
    assert.strictEqual(func(''), false);
    assert.strictEqual(func(null as any), false);
    assert.strictEqual(func(undefined as any), false);
    assert.strictEqual(func(50 as any), false);
  });
});

describe('parse color and pct', () => {
  const func = specColorMix.parseColorAndPct;

  it('should parse color only when no percentage is present', () => {
    assert.deepEqual(func('red'), {
      color: 'red',
      pct: ''
    });
    assert.deepEqual(func('rgb(255 0 0)'), {
      color: 'rgb(255 0 0)',
      pct: ''
    });
  });

  it('should parse trailing percentage token', () => {
    assert.deepEqual(func('red 30%'), {
      color: 'red',
      pct: '30%'
    });
    assert.deepEqual(func('rgb(255 0 0) calc(20% + 10%)'), {
      color: 'rgb(255 0 0)',
      pct: 'calc(20% + 10%)'
    });
    assert.deepEqual(func('rebeccapurple var(--p)'), {
      color: 'rebeccapurple',
      pct: 'var(--p)'
    });
  });

  it('should parse leading percentage token', () => {
    assert.deepEqual(func('30% red'), {
      color: 'red',
      pct: '30%'
    });
    assert.deepEqual(func('calc(20% + 10%) rgb(255 0 0)'), {
      color: 'rgb(255 0 0)',
      pct: 'calc(20% + 10%)'
    });
    assert.deepEqual(func('var(--p) rebeccapurple'), {
      color: 'rebeccapurple',
      pct: 'var(--p)'
    });
  });

  it('should keep all tokens as color when neither edge is a percentage', () => {
    assert.deepEqual(func('color(srgb 1 0 0)'), {
      color: 'color(srgb 1 0 0)',
      pct: ''
    });
  });
});

describe('parse inner content color items', () => {
  const func = specColorMix.parseInnerContentColorItems;

  it('should parse color items with percentages and sum totalPercentage', () => {
    const res = func(['red 30%', 'blue 70%']);
    assert.deepEqual(res, {
      colors: [
        { color: 'red', pct: '30%' },
        { color: 'blue', pct: '70%' }
      ],
      totalPercentage: 100
    });
  });

  it('should handle items without percentages', () => {
    const res = func(['red', 'blue']);
    assert.deepEqual(res, {
      colors: [
        { color: 'red', pct: '' },
        { color: 'blue', pct: '' }
      ],
      totalPercentage: 0
    });
  });

  it('should resolve calc() percentage items via resolveCalcFromTokens', () => {
    const res = func(['red calc(20%)', 'blue 40%']);
    assert.deepEqual(res, {
      colors: [
        { color: 'red', pct: 'calc(20%)' },
        { color: 'blue', pct: '40%' }
      ],
      totalPercentage: Number.NaN
    });
  });

  it('should resolve calc() sum percentage items via resolveCalcFromTokens', () => {
    const res = func(['red calc(20% + 10%)', 'blue 40%']);
    assert.deepEqual(res, {
      colors: [
        { color: 'red', pct: 'calc(30%)' },
        { color: 'blue', pct: '40%' }
      ],
      totalPercentage: Number.NaN
    });
  });

  it('should resolve calc() and math function items via resolveCalcFromTokens', () => {
    const res = func(['red calc(min(20%, 10%))', 'blue 40%']);
    assert.deepEqual(res, {
      colors: [
        { color: 'red', pct: 'calc(10%)' },
        { color: 'blue', pct: '40%' }
      ],
      totalPercentage: Number.NaN
    });
  });

  it('should set totalPercentage to NaN when var() is used in color or pct', () => {
    const resColorVar = func(['var(--c) 20%', 'blue 30%']);
    assert.deepEqual(resColorVar?.colors, [
      { color: 'var(--c)', pct: '20%' },
      { color: 'blue', pct: '30%' }
    ]);
    assert.isNaN(resColorVar?.totalPercentage);

    const resPctVar = func(['red var(--p)', 'blue 30%']);
    assert.deepEqual(resPctVar?.colors, [
      { color: 'red', pct: 'var(--p)' },
      { color: 'blue', pct: '30%' }
    ]);
    assert.isNaN(resPctVar?.totalPercentage);
  });

  it('should return null for empty color or negative percentage', () => {
    assert.strictEqual(func(['']), null);
    assert.strictEqual(func(['red -10%']), null);
  });

  it('should return null when calc() percentage cannot be resolved', () => {
    assert.strictEqual(func(['red calc(invalid)']), null);
  });

  it('should return null when calc() percentage resolves to empty string', () => {
    const res = specColorMix.parseInnerContentColorItems(
      ['red calc()', 'blue'],
      {}
    );
    assert.strictEqual(res, null);
  });

  it('should return null when an item contains multiple color functions', () => {
    assert.strictEqual(
      func(['color(srgb .1 .2 .3) color(srgb .5 .6 .7)']),
      null
    );
    assert.strictEqual(func(['rgb(255 0 0) hsl(120deg 100% 50%)']), null);
    assert.strictEqual(func(['oklch(0.6 0.15 180) 50% lab(50% 20 -10)']), null);
  });
});

describe('parse color-mix inner content', () => {
  const func = specColorMix.parseColorMixInnerContent;

  it('should return null when inner content is empty', () => {
    assert.strictEqual(func('color-mix()', {}), null);
    assert.strictEqual(func('color-mix(   )', {}), null);
  });

  describe('with color space specification', () => {
    it('should parse color-mix with standard color space and colors', () => {
      const res = func('color-mix(in srgb, red, blue)', {});
      assert.deepEqual(res, {
        colorSpace: 'srgb',
        hueArc: '',
        colors: [
          { color: 'red', pct: '' },
          { color: 'blue', pct: '' }
        ],
        totalPercentage: 0
      });
    });

    it('should parse color-mix with color space, hue arc, and percentages', () => {
      const res = func('color-mix(in oklch longer hue, red 30%, blue 70%)', {});
      assert.deepEqual(res, {
        colorSpace: 'oklch',
        hueArc: 'longer',
        colors: [
          { color: 'red', pct: '30%' },
          { color: 'blue', pct: '70%' }
        ],
        totalPercentage: 100
      });
    });

    it('should return null if any color item in rest items is invalid', () => {
      assert.strictEqual(func('color-mix(in srgb, red, )', {}), null);
      assert.strictEqual(func('color-mix(in srgb, red -10%, blue)', {}), null);
    });

    it('should return null if no color items follow the color space', () => {
      assert.strictEqual(func('color-mix(in srgb)', {}), null);
    });
  });

  describe('without color space specification', () => {
    it('should parse color-mix without color space and default colorSpace to null', () => {
      const res = func('color-mix(red, blue)', {});
      assert.deepEqual(res, {
        colorSpace: null,
        hueArc: '',
        colors: [
          { color: 'red', pct: '' },
          { color: 'blue', pct: '' }
        ],
        totalPercentage: 0
      });
    });

    it('should parse color-mix without color space and with percentages', () => {
      const res = func('color-mix(red 40%, blue 60%)', {});
      assert.deepEqual(res, {
        colorSpace: null,
        hueArc: '',
        colors: [
          { color: 'red', pct: '40%' },
          { color: 'blue', pct: '60%' }
        ],
        totalPercentage: 100
      });
    });

    it('should return null if first item or rest item is invalid', () => {
      assert.strictEqual(func('color-mix(, blue)', {}), null);
      assert.strictEqual(func('color-mix(red, )', {}), null);
      assert.strictEqual(func('color-mix(red -5%, blue)', {}), null);
    });
  });

  describe('with calc() and math functions in percentages', () => {
    it('should resolve calc() percentage and set totalPercentage to NaN', () => {
      const res = func('color-mix(in srgb, red calc(20% + 10%), blue 70%)', {});
      assert.isNotNull(res);
      assert.strictEqual(res?.colorSpace, 'srgb');
      assert.deepEqual(res?.colors, [
        { color: 'red', pct: 'calc(30%)' },
        { color: 'blue', pct: '70%' }
      ]);
      assert.isNaN(res?.totalPercentage);
    });

    it('should resolve nested math function inside calc() percentage', () => {
      const res = func('color-mix(in srgb, red calc(min(80%, 40%)), blue)', {});
      assert.isNotNull(res);
      assert.deepEqual(res?.colors, [
        { color: 'red', pct: 'calc(40%)' },
        { color: 'blue', pct: '' }
      ]);
      assert.isNaN(res?.totalPercentage);
    });

    it('should return null for invalid calc() percentage expression', () => {
      assert.strictEqual(
        func('color-mix(in srgb, red calc(invalid), blue)', {}),
        null
      );
    });
  });
});

describe('normalize color items', () => {
  const func = specColorMix.normalizeColorItems;
  const opt = {};
  const resolver = resolveSpecifiedValue;

  it('should set pct to "0%" when totalPercentage > 100 and pct is empty', () => {
    const colors = [
      { color: 'red', pct: '60%' },
      { color: 'green', pct: '60%' },
      { color: 'blue', pct: '' }
    ];
    const res = func(colors, 120, opt, resolver);
    assert.deepEqual(res, {
      colors: [
        { color: 'red', pct: '60%' },
        { color: 'green', pct: '60%' },
        { color: 'blue', pct: '0%' }
      ],
      totalPercentage: 120
    });
  });

  it('should distribute remaining percentage equally when totalPercentage > 0 and <= 100', () => {
    const colors = [
      { color: 'red', pct: '' },
      { color: 'green', pct: '' },
      { color: 'blue', pct: '70%' }
    ];
    const res = func(colors, 70, opt, resolver);
    assert.deepEqual(res, {
      colors: [
        { color: 'red', pct: '15%' },
        { color: 'green', pct: '15%' },
        { color: 'blue', pct: '70%' }
      ],
      totalPercentage: 100
    });
  });

  it('should leave empty pct untouched when totalPercentage is 0', () => {
    const colors = [
      { color: 'red', pct: '' },
      { color: 'blue', pct: '' }
    ];
    const res = func(colors, 0, opt, resolver);
    assert.deepEqual(res, {
      colors: [
        { color: 'red', pct: '' },
        { color: 'blue', pct: '' }
      ],
      totalPercentage: 0
    });
  });

  it('should return null if resolver cannot resolve a color', () => {
    const colors = [
      { color: 'invalid-color', pct: '50%' },
      { color: 'blue', pct: '50%' }
    ];
    const res = func(colors, 100, opt, resolver);
    assert.isNull(res);
  });

  it('should resolve nested variables using customProperty options', () => {
    const colors = [
      { color: 'var(--my-red)', pct: '40%' },
      { color: 'blue', pct: '60%' }
    ];
    const customOpt = {
      customProperty: {
        '--my-red': 'red'
      }
    };
    const res = func(colors, 100, customOpt, resolver);
    assert.deepEqual(res, {
      colors: [
        { color: 'var(--my-red)', pct: '40%' },
        { color: 'blue', pct: '60%' }
      ],
      totalPercentage: 100
    });
  });

  it('should clear uniform percentages and reset totalPercentage to MAX_PCT when >= 100%', () => {
    const colors = [
      { color: 'red', pct: '50%' },
      { color: 'blue', pct: '50%' }
    ];
    const res = func(colors, 100, opt, resolver);
    assert.deepEqual(res, {
      colors: [
        { color: 'red', pct: '' },
        { color: 'blue', pct: '' }
      ],
      totalPercentage: 100
    });

    const overColors = [
      { color: 'red', pct: '60%' },
      { color: 'blue', pct: '60%' }
    ];
    const overRes = func(overColors, 120, opt, resolver);
    assert.deepEqual(overRes, {
      colors: [
        { color: 'red', pct: '' },
        { color: 'blue', pct: '' }
      ],
      totalPercentage: 100
    });
  });
});

describe('format specified value', () => {
  const func = specColorMix.formatSpecifiedValue;

  it('should format color-mix with color space and color items', () => {
    const colors = [
      { color: 'rgb(255, 0, 0)', pct: '30%' },
      { color: 'rgb(0, 0, 255)', pct: '70%' }
    ];
    const res = func('srgb', '', colors);
    assert.strictEqual(
      res,
      'color-mix(in srgb, rgb(255, 0, 0) 30%, rgb(0, 0, 255) 70%)'
    );
  });

  it('should format color-mix with color space and items without pct', () => {
    const colors = [
      { color: 'rgb(255, 0, 0)', pct: '' },
      { color: 'rgb(0, 0, 255)', pct: '' }
    ];
    const res = func('srgb', '', colors);
    assert.strictEqual(
      res,
      'color-mix(in srgb, rgb(255, 0, 0), rgb(0, 0, 255))'
    );
  });

  it('should format color-mix with color space and omit hue arc', () => {
    const colors = [
      { color: 'rgb(255, 0, 0)', pct: '50%' },
      { color: 'rgb(0, 0, 255)', pct: '50%' }
    ];
    const res = func('oklch', 'shorter', colors);
    assert.strictEqual(
      res,
      'color-mix(in oklch, rgb(255, 0, 0) 50%, rgb(0, 0, 255) 50%)'
    );
  });

  it('should format color-mix without color space (null)', () => {
    const colors = [
      { color: 'rgb(255, 0, 0)', pct: '40%' },
      { color: 'rgb(0, 0, 255)', pct: '60%' }
    ];
    const res = func(null, '', colors);
    assert.strictEqual(
      res,
      'color-mix(rgb(255, 0, 0) 40%, rgb(0, 0, 255) 60%)'
    );
  });

  it('should omit color space when colorSpace is oklab and no non-shorter hue arc is set', () => {
    const colors = [
      { color: 'rgb(255, 0, 0)', pct: '50%' },
      { color: 'rgb(0, 0, 255)', pct: '50%' }
    ];
    assert.strictEqual(
      func('oklab', '', colors),
      'color-mix(rgb(255, 0, 0) 50%, rgb(0, 0, 255) 50%)'
    );
    assert.strictEqual(
      func('oklab', 'shorter', colors),
      'color-mix(rgb(255, 0, 0) 50%, rgb(0, 0, 255) 50%)'
    );
  });
});

describe('resolve color mix components', () => {
  const func = specColorMix.resolveColorMixComponents;
  const opt = {};
  const resolver = resolveSpecifiedValue;

  it('should resolve color-mix components with color space and percentages', () => {
    const res = func('color-mix(in srgb, red 30%, blue 70%)', resolver, opt);
    assert.strictEqual(res, 'color-mix(in srgb, red 30%, blue 70%)');
  });

  it('should normalize xyz color space to xyz-d65', () => {
    const res = func('color-mix(in xyz, red, blue)', resolver, opt);
    assert.strictEqual(res, 'color-mix(in xyz-d65, red, blue)');
  });

  it('should preserve hue arc when specified', () => {
    const res = func(
      'color-mix(in oklch longer hue, red 40%, blue 60%)',
      resolver,
      opt
    );
    assert.strictEqual(
      res,
      'color-mix(in oklch longer hue, red 40%, blue 60%)'
    );
  });

  it('should resolve color-mix without explicit color space', () => {
    const res = func('color-mix(red, blue)', resolver, opt);
    assert.strictEqual(res, 'color-mix(red, blue)');
  });

  it('should resolve calc() and math functions inside color-mix', () => {
    const res = func(
      'color-mix(in srgb, red calc(min(80%, 40%)), blue)',
      resolver,
      opt
    );
    assert.strictEqual(res, 'color-mix(in srgb, red calc(40%), blue)');
  });

  it('should return null when inner content is invalid', () => {
    assert.strictEqual(func('color-mix()', resolver, opt), null);
    assert.strictEqual(
      func('color-mix(in srgb, red -10%, blue)', resolver, opt),
      null
    );
  });

  it('should return null when color normalization fails', () => {
    assert.strictEqual(
      func('color-mix(in srgb, invalid-color, blue)', resolver, opt),
      null
    );
  });
});

describe('resolve color mix', () => {
  const func = specColorMix.resolveColorMix;
  const resolver = resolveSpecifiedValue;

  it('should throw TypeError when value is not a string', () => {
    assert.throws(() => func(123 as any, resolver), TypeError);
    assert.throws(() => func(null as any, resolver), TypeError);
    assert.throws(() => func(undefined as any, resolver), TypeError);
  });

  it('should return input unchanged when value is not a color-mix() call or contains var()', () => {
    assert.strictEqual(func('red', resolver), 'red');
    assert.strictEqual(
      func('red', resolver, {
        format: 'specifiedValue'
      }),
      'red'
    );
    assert.strictEqual(func('rgb(255, 0, 0)', resolver), 'rgb(255, 0, 0)');
    assert.strictEqual(
      func('color-mix(in srgb, var(--foo), blue)', resolver),
      'color-mix(in srgb, var(--foo), blue)'
    );
  });

  it('should resolve valid color-mix() expressions to specified value string', () => {
    assert.strictEqual(
      func('  color-mix(in srgb, red 30%, blue 70%)  ', resolver),
      'color-mix(in srgb, red 30%, blue 70%)'
    );
    assert.strictEqual(
      func('color-mix(in srgb, red, blue', resolver),
      'color-mix(in srgb, red, blue)'
    );
    assert.strictEqual(
      func('color-mix(in xyz, red, blue)', resolver),
      'color-mix(in xyz-d65, red, blue)'
    );
    assert.strictEqual(
      func('color-mix(in oklch longer hue, red, blue)', resolver),
      'color-mix(in oklch longer hue, red, blue)'
    );
    assert.strictEqual(
      func('color-mix(red, blue)', resolver),
      'color-mix(red, blue)'
    );
  });

  it('should resolve calc() and math functions inside color-mix()', () => {
    assert.strictEqual(
      func('color-mix(in srgb, red calc(min(80%, 40%)), blue)', resolver),
      'color-mix(in srgb, red calc(40%), blue)'
    );
  });

  it('should resolve math function inside color-mix()', () => {
    assert.strictEqual(
      func('color-mix(in srgb, red 50%, blue min(50%, 60%))', resolver),
      'color-mix(in srgb, red 50%, blue calc(50%))'
    );
  });

  it('should return empty string and cache failure for invalid color-mix()', () => {
    assert.strictEqual(func('color-mix()', resolver), '');
    assert.strictEqual(
      func('color-mix(in srgb, red -10%, blue)', resolver),
      ''
    );
    assert.strictEqual(
      func('color-mix(in srgb, invalid-color, blue)', resolver),
      ''
    );
  });

  it('should return cached result on subsequent calls', () => {
    const input = 'color-mix(in srgb, red 25%, blue 75%)';
    const res1 = func(input, resolver);
    const res2 = func(input, resolver);
    assert.strictEqual(res1, 'color-mix(in srgb, red 25%, blue 75%)');
    assert.strictEqual(res2, res1);
  });
});
