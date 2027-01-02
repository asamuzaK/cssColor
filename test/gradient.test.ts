/**
 * gradient.test
 */

/* api */
import { afterEach, assert, beforeEach, describe, it } from 'vitest';

/* test */
import { lruCache } from '../src/utils/cache';
import * as grad from '../src/gradients/gradient';

const gradientTypes = [
  'linear-gradient',
  'radial-gradient',
  'repeating-linear-gradient',
  'repeating-radial-gradient'
];

const mathStopLists = (position: string): string[] => [
  `red ${position}, blue`,
  `red, blue ${position}`,
  `red ${position} calc(4px), blue`,
  `red, ${position}, blue`
];

beforeEach(() => {
  lruCache.clear();
});

afterEach(() => {
  lruCache.clear();
});

describe('resolve CSS gradient', () => {
  const func = grad.resolveGradient;

  it('should get none', () => {
    const res = func();
    assert.strictEqual(res, 'none', 'result');
  });

  it('should get empty string', () => {
    const res = func('', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, '', 'result');
  });

  it('should get none', () => {
    const value = 'a'.repeat(11);
    const res = func(value, {
      maxLength: 10
    });
    assert.strictEqual(res, 'none', 'result');
  });

  it('should get none', () => {
    const value = 'a'.repeat(11);
    const res = func(value, {
      format: 'specifiedValue',
      maxLength: 10
    });
    assert.strictEqual(res, '', 'result');
  });

  it('should get none', () => {
    const res = func('foo(red, blue)');
    assert.strictEqual(res, 'none', 'result');
  });

  it('should get none', () => {
    const res = func('linear-gradient(red)');
    assert.strictEqual(res, 'none', 'result');
  });

  it('should get value', () => {
    const res = func('linear-gradient(red, blue)');
    assert.strictEqual(
      res,
      'linear-gradient(rgb(255, 0, 0), rgb(0, 0, 255))',
      'result'
    );
  });

  it('should get value', () => {
    const res = func('linear-gradient(to right, red, blue)');
    assert.strictEqual(
      res,
      'linear-gradient(to right, rgb(255, 0, 0), rgb(0, 0, 255))',
      'result'
    );
  });

  it('should get value', () => {
    const res = func('linear-gradient(red, blue)', {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, 'linear-gradient(red, blue)', 'result');
  });

  it('should get value', () => {
    const res = func(
      'radial-gradient(ellipse closest-side, #1e90ff 50%, #008000)',
      {
        format: 'specifiedValue'
      }
    );
    assert.strictEqual(
      res,
      'radial-gradient(closest-side, rgb(30, 144, 255) 50%, rgb(0, 128, 0))',
      'result'
    );
  });

  it('should get value', () => {
    const res = func('radial-gradient(transparent, var(--custom-color))', {
      customProperty: {
        '--custom-color': 'rgb(0, 128, 0)'
      }
    });
    assert.strictEqual(
      res,
      'radial-gradient(rgba(0, 0, 0, 0), rgb(0, 128, 0))',
      'result'
    );
  });

  it('should get value', () => {
    const res = func('radial-gradient(transparent, var(--custom-color))', {
      format: 'specifiedValue'
    });
    assert.strictEqual(
      res,
      'radial-gradient(transparent, var(--custom-color))',
      'result'
    );
  });

  it('should get value', () => {
    const res = func(
      'radial-gradient(transparent, /* comment */ var(--custom-color))',
      {
        format: 'specifiedValue'
      }
    );
    assert.strictEqual(
      res,
      'radial-gradient(transparent, var(--custom-color))',
      'result'
    );
  });

  it('should get value', () => {
    const res = func(
      'radial-gradient(transparent, /* comment */ var(--custom-color))',
      {
        customProperty: {
          '--custom-color': 'rgb(0, 128, 0)'
        },
        format: 'computedValue'
      }
    );
    assert.strictEqual(
      res,
      'radial-gradient(rgba(0, 0, 0, 0), rgb(0, 128, 0))',
      'result'
    );
  });

  it('should return "none" when color stops are not enough', () => {
    const res = func('linear-gradient(red)');
    assert.strictEqual(res, 'none', 'result');
  });

  it('should return empty string when color stops are not enough', () => {
    const res = func('linear-gradient(red)', { format: 'specifiedValue' });
    assert.strictEqual(res, '', 'result');
  });

  it('should keep non-default radial position starting with center', () => {
    const value = 'radial-gradient(at center 10px, red, blue)';
    const res = func(value, {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, value, 'result');
  });

  it('should keep non-default conic position starting with center', () => {
    const value = 'conic-gradient(at center top, red, blue)';
    const res = func(value, {
      format: 'specifiedValue'
    });
    assert.strictEqual(res, value, 'result');
  });

  it.each([
    'conic-gradient(red 0 90deg, blue 0)',
    'conic-gradient(red, 0, blue)',
    'conic-gradient(from 0, red, blue)',
    'linear-gradient(0, red, blue)',
    'linear-gradient(in oklch 0, red, blue)'
  ])('should preserve unitless zero in %s', value => {
    assert.strictEqual(func(value, { format: 'specifiedValue' }), value);
  });

  it.each([
    [
      'LINEAR-GRADIENT(TO RIGHT, RED, BLUE)',
      'linear-gradient(to right, rgb(255, 0, 0), rgb(0, 0, 255))'
    ],
    [
      'Radial-Gradient(CIRCLE CLOSEST-SIDE AT CENTER, #FFF, #000)',
      'radial-gradient(circle closest-side, rgb(255, 255, 255), rgb(0, 0, 0))'
    ],
    [
      'CONIC-GRADIENT(FROM 45DEG AT CENTER, RED 0DEG, BLUE 360DEG)',
      'conic-gradient(from 45deg, rgb(255, 0, 0) 0deg, rgb(0, 0, 255) 360deg)'
    ],
    [
      'Repeating-Linear-Gradient(45DEG, RED 10%, BLUE 20%)',
      'repeating-linear-gradient(45deg, rgb(255, 0, 0) 10%, rgb(0, 0, 255) 20%)'
    ]
  ])('should resolve %s case-insensitively', (input, expected) => {
    assert.strictEqual(grad.resolveGradient(input), expected);
    assert.isTrue(grad.isGradient(input));
  });

  it('should resolve specifiedValue casing for colors and stops', () => {
    const input = 'LINEAR-GRADIENT(TO RIGHT, Red 10%, Blue 90%)';
    assert.strictEqual(
      grad.resolveGradient(input, { format: 'specifiedValue' }),
      'linear-gradient(to right, red 10%, blue 90%)'
    );
  });

  it('should resolve math functions case-insensitively in stops', () => {
    const input = 'LINEAR-GRADIENT(RED CALC(1PX + 2PX), BLUE MIN(50%, 100PX))';
    assert.strictEqual(
      grad.resolveGradient(input, { format: 'specifiedValue' }),
      'linear-gradient(red calc(3px), blue min(50%, 100px))'
    );
  });

  it('should preserve multiple subtractions in a specified stop position', () => {
    const input = 'linear-gradient(red calc(100vw - 10px - 2em), blue)';
    assert.strictEqual(
      grad.resolveGradient(input, { format: 'specifiedValue' }),
      'linear-gradient(red calc(100vw - 2em - 10px), blue)'
    );
  });

  it('should preserve case-sensitivity when var() is used in specifiedValue', () => {
    const value =
      'LINEAR-GRADIENT(TO RIGHT, VAR(--Custom-Color), var(--custom-color))';
    const resComputed = func(value, {
      format: 'specifiedValue'
    });
    assert.strictEqual(
      resComputed,
      'LINEAR-GRADIENT(TO RIGHT, VAR(--Custom-Color), var(--custom-color))'
    );
  });

  it('should resolve gradients with var()', () => {
    const value =
      'LINEAR-GRADIENT(TO RIGHT, VAR(--Custom-Color), var(--custom-color))';
    const res = func(value, {
      customProperty: {
        '--Custom-Color': 'rgb(255, 0, 0)',
        '--custom-color': 'rgb(0, 0, 255)'
      }
    });
    assert.strictEqual(
      res,
      'linear-gradient(to right, rgb(255, 0, 0), rgb(0, 0, 255))'
    );
  });

  it('should not match differently cased custom property in var()', () => {
    const value = 'radial-gradient(transparent, var(--Custom-Color))';
    const res = func(value, {
      customProperty: {
        '--custom-color': 'rgb(0, 128, 0)'
      }
    });
    assert.strictEqual(res, 'none');
  });

  it('should resolve fallback color in var() for computedValue and specifiedValue', () => {
    const value = 'LINEAR-GRADIENT(TO RIGHT, var(--Missing, red), blue)';
    assert.strictEqual(
      func(value),
      'linear-gradient(to right, rgb(255, 0, 0), rgb(0, 0, 255))'
    );
    assert.strictEqual(
      func(value, { format: 'specifiedValue' }),
      'LINEAR-GRADIENT(TO RIGHT, var(--Missing, red), blue)'
    );
  });

  it('should return none for computedValue and preserve var() for specifiedValue when fallback cannot be resolved', () => {
    const value = 'linear-gradient(var(--Missing, not-a-color), blue)';
    assert.strictEqual(func(value), 'none');
    assert.strictEqual(
      func(value, { format: 'specifiedValue' }),
      'linear-gradient(var(--Missing, not-a-color), blue)'
    );
    assert.isTrue(grad.isGradient(value));
    assert.isFalse(grad.isGradient(value, { format: 'computedValue' }));
  });

  it('should preserve case and resolve nested var() fallbacks', () => {
    const value =
      'LINEAR-GRADIENT(TO RIGHT, VAR(--Missing, var(--Fallback, blue)), green)';
    assert.strictEqual(
      func(value),
      'linear-gradient(to right, rgb(0, 0, 255), rgb(0, 128, 0))'
    );
    assert.strictEqual(
      func(value, { format: 'specifiedValue' }),
      'LINEAR-GRADIENT(TO RIGHT, VAR(--Missing, var(--Fallback, blue)), green)'
    );
    assert.strictEqual(
      func(value, {
        customProperty: {
          '--Fallback': 'rgb(255, 0, 0)'
        }
      }),
      'linear-gradient(to right, rgb(255, 0, 0), rgb(0, 128, 0))'
    );
  });
});

describe('gradient color output', () => {
  it.each(['linear-gradient', 'radial-gradient', 'conic-gradient'])(
    'should reject unresolved colors in %s',
    type => {
      assert.strictEqual(
        grad.resolveGradient(`${type}(currentcolor, blue)`, {
          format: 'hex'
        }),
        'none'
      );
      assert.strictEqual(
        grad.resolveGradient(`${type}(currentcolor, blue)`, {
          format: 'hexAlpha'
        }),
        'none'
      );
      assert.strictEqual(
        grad.resolveGradient(`${type}(currentcolor, blue)`, {
          format: 'mixedValue'
        }),
        'none'
      );
    }
  );

  it.each(['hex', 'hexAlpha'])(
    'should resolve supplied currentColor in %s',
    format => {
      assert.strictEqual(
        grad.resolveGradient('linear-gradient(currentcolor, blue)', {
          format,
          currentColor: 'red'
        }),
        'linear-gradient(#ff0000, #0000ff)'
      );
    }
  );

  it('should retain transparent first colors in supported formats', () => {
    const value = 'linear-gradient(transparent, blue)';
    assert.strictEqual(
      grad.resolveGradient(value, { format: 'specifiedValue' }),
      value
    );
    assert.strictEqual(
      grad.resolveGradient(value),
      'linear-gradient(rgba(0, 0, 0, 0), rgb(0, 0, 255))'
    );
    assert.strictEqual(grad.resolveGradient(value, { format: 'hex' }), 'none');
    assert.strictEqual(
      grad.resolveGradient(value, { format: 'hexAlpha' }),
      'linear-gradient(#00000000, #0000ff)'
    );
  });
});

describe('gradient line calculations', () => {
  const options = { format: 'specifiedValue' as const };

  it.each([
    ['repeating-linear', 'calc(1deg * 45)', 'calc(45deg)', '45deg'],
    [
      'conic',
      'from min(10deg, 1turn) at clamp(10%, 20%, 30%) calc(-10px)',
      'from calc(10deg) at calc(20%) calc(-10px)',
      'from 10deg at 20% -10px'
    ],
    ['radial', 'calc(-10px)', 'calc(-10px)', '0px'],
    ['radial', 'calc(-1px / 0)', 'calc(1px * -infinity)', '0px'],
    ['radial', 'calc(-1e309px)', 'calc(1px * -infinity)', '0px'],
    ['radial', 'calc(-1e309px + 1px)', 'calc(1px * -infinity)', '0px'],
    ['radial', 'calc(1px - 1e309px)', 'calc(1px * -infinity)', '0px'],
    ['radial', 'circle min(2px, 1px)', 'circle calc(1px)', 'circle 1px'],
    [
      'radial',
      'ellipse calc(-10px) max(4px, 8px) at center center',
      'calc(-10px) calc(8px)',
      '0px 8px'
    ],
    ['radial', 'calc(-20%) calc(-1px)', 'calc(-20%) calc(-1px)', '0% 0px'],
    ['conic', 'from/**/calc(2deg/* a */ * 2)', 'from calc(4deg)', 'from 4deg'],
    [
      'radial',
      'calc(1% + 10px) 20px',
      'calc(1% + 10px) 20px',
      'calc(1% + 10px) 20px'
    ]
  ])(
    'should resolve calculations on a %s gradient line: %s',
    (type, line, specified, computed) => {
      const value = `${type}-gradient(${line}, red, blue)`;
      assert.isTrue(grad.isGradient(value));
      assert.strictEqual(
        grad.resolveGradient(value, options),
        `${type}-gradient(${specified}, red, blue)`
      );
      assert.strictEqual(
        grad.resolveGradient(value, { format: 'computedValue' }),
        `${type}-gradient(${computed}, rgb(255, 0, 0), rgb(0, 0, 255))`
      );
    }
  );

  it('should apply the dimension callback only to lengths on a gradient line', () => {
    const value =
      'conic-gradient(from calc(2 * 15deg) at center calc(2em + 5px), red, blue)';
    assert.strictEqual(
      grad.resolveGradient(value, { dimension: { callback: () => 2 } }),
      'conic-gradient(from 30deg at 50% 9px, rgb(255, 0, 0), rgb(0, 0, 255))'
    );
  });

  it.each([
    ['linear', 'calc(1/**/deg)'],
    ['linear', 'calc/**/(90deg)'],
    ['linear', 'c/**/alc(90deg)'],
    ['conic', 'fr/**/om calc(90deg)'],
    ['linear', 'calc(10px)'],
    ['conic', 'from calc(0)'],
    ['conic', 'from calc(10% + 5deg)'],
    ['radial', 'circle calc(10px + 1%)'],
    ['radial', 'ellipse calc(10px)'],
    ['radial', 'circle calc(10px) 20px'],
    ['radial', 'ellipse 10px at calc(20%)'],
    ['radial', '10px 20px circle at calc(20%)'],
    ['radial', '-10px at calc(20%)']
  ])(
    'should reject invalid calculations on a %s gradient line: %s',
    (type, line) => {
      const value = `${type}-gradient(${line}, red, blue)`;
      assert.isFalse(grad.isGradient(value));
      assert.strictEqual(grad.resolveGradient(value, options), '');
      assert.strictEqual(grad.resolveGradient(value), 'none');
    }
  );
});

describe('gradient math positions', () => {
  const options = { format: 'specifiedValue' as const };

  it.each(gradientTypes)(
    'should resolve mixed length-percentage stops in %s',
    type => {
      const value = `${type}(#000 0, #000 24px, #000 calc(100% - 24px), transparent 100%)`;
      assert.strictEqual(
        grad.resolveGradient(value, options),
        `${type}(rgb(0, 0, 0) 0, rgb(0, 0, 0) 24px, rgb(0, 0, 0) calc(100% - 24px), transparent 100%)`
      );
      assert.isTrue(grad.isGradient(value, options));
    }
  );

  it.each([
    'calc(100% - 24px)',
    'min(100% - 1em, 50px)',
    'max(10px, 2vw)',
    'clamp(1em, 50% + 1px, 100px)'
  ])('should accept a typed math position %s', position => {
    const stops = `#000 ${position}, transparent 100%`;
    const resolvedStops = `rgb(0, 0, 0) ${position}, transparent 100%`;
    assert.strictEqual(
      grad.resolveGradient(`linear-gradient(${stops})`, options),
      `linear-gradient(${resolvedStops})`
    );
    assert.strictEqual(
      grad.resolveGradient(`radial-gradient(circle, ${stops})`, options),
      `radial-gradient(circle, ${resolvedStops})`
    );
  });

  it('should accept math hints and two stop positions', () => {
    assert.strictEqual(
      grad.resolveGradient(
        'linear-gradient(#000 calc(1px) calc(2px), calc(50% - 1em), transparent 100%)',
        options
      ),
      'linear-gradient(rgb(0, 0, 0) calc(1px) calc(2px), calc(50% - 1em), transparent 100%)'
    );
  });

  it.each([
    ['red calc(3 * 25%), blue 0', 'red calc(75%), blue 0', 'red 75%, blue 0'],
    [
      'red calc(10% + 5deg), blue',
      'red calc(10% + 5deg), blue',
      'red calc(10% + 5deg), blue'
    ],
    [
      'red, min(10%, 90deg), blue',
      'red, min(10%, 90deg), blue',
      'red, min(10%, 90deg), blue'
    ],
    [
      'red 0 clamp(0deg, 45deg, 1turn), blue 0',
      'red 0 calc(45deg), blue 0',
      'red 0 45deg, blue 0'
    ]
  ])(
    'should resolve angle-percentage math in conic stops: %s',
    (stops, specified, computed) => {
      const value = `conic-gradient(${stops})`;
      const computedColors = computed
        .replace('red', 'rgb(255, 0, 0)')
        .replace('blue', 'rgb(0, 0, 255)');
      assert.isTrue(grad.isGradient(value));
      assert.strictEqual(
        grad.resolveGradient(value, options),
        `conic-gradient(${specified})`
      );
      assert.strictEqual(
        grad.resolveGradient(value),
        `conic-gradient(${computedColors})`
      );
    }
  );

  it('should not convert angles in conic stops to pixels', () => {
    const value = 'conic-gradient(red calc(10deg), calc(20deg), blue)';
    assert.strictEqual(
      grad.resolveGradient(value, { dimension: { callback: () => 2 } }),
      'conic-gradient(rgb(255, 0, 0) 10deg, 20deg, rgb(0, 0, 255))'
    );
  });

  it.each([
    'calc(10px +)',
    'calc(10deg)',
    'calc(100% + 20deg)',
    'calc(1px / 2px)',
    'calc(0)',
    'calc(1p/**/x)'
  ])('should reject an invalid math position %s', position => {
    for (const type of gradientTypes) {
      const value = `${type}(#000 0, transparent ${position})`;
      assert.strictEqual(grad.resolveGradient(value, options), '', value);
      assert.strictEqual(grad.resolveGradient(value), 'none', value);
      assert.isFalse(grad.isGradient(value), value);
    }
  });

  it.each(['calc(1px * 2px / 1px)', 'calc(1px / 2px * 3em)'])(
    'should reject typed arithmetic outside the supported subset: %s',
    position => {
      const value = `linear-gradient(red ${position}, blue)`;
      assert.isFalse(grad.isGradient(value));
      assert.strictEqual(grad.resolveGradient(value, options), '');
    }
  );

  it.each([
    'linear-gradient(to sideways, #000 0, transparent calc(100% - 24px))',
    'linear-gradient(invalid-color 0, transparent calc(100% - 24px))',
    'linear-gradient(#000 calc(100% - 24px))',
    'linear-gradient(calc(50%), #000, transparent)',
    'linear-gradient(#000, calc(50%), calc(60%), transparent)',
    'linear-gradient(#000, transparent, calc(50%))',
    'conic-gradient(#000 0deg, transparent calc(100% - 24px))',
    'conic-gradient(red 1, blue)',
    'conic-gradient(from 1, red, blue)',
    'linear-gradient(1, red, blue)',
    'conic-gradient(0, red, blue)',
    'linear-gradient(0, 0, red, blue)',
    'conic-gradient(red calc(0), blue)',
    'conic-gradient(red calc(10px + 5%), blue)',
    'conic-gradient(red, calc(10deg + 5px), blue)'
  ])('should retain gradient validation for %s', value => {
    assert.strictEqual(grad.resolveGradient(value, options), '');
    assert.isFalse(grad.isGradient(value));
  });
});

describe('gradient math comments', () => {
  it.each([
    'calc/**/(1px)',
    'c/**/alc(1px)',
    'min/**/(1px, 2px)',
    'max/**/(1px, 2px)',
    'clamp/**/(1px, 2px, 3px)'
  ])(
    'should reject a function manufactured by comment removal: %s',
    position => {
      for (const type of gradientTypes) {
        for (const stops of mathStopLists(position)) {
          const value = `${type}(${stops})`;
          assert.isFalse(grad.isGradient(value), value);
          assert.strictEqual(grad.resolveGradient(value), 'none', value);
          assert.strictEqual(
            grad.resolveGradient(value, { format: 'specifiedValue' }),
            '',
            value
          );
        }
      }
    }
  );

  it.each([
    ['calc(1px/**/ +/**/ 2px)', 'calc(3px)'],
    ['min(calc(1px /* term */ + 2px), 4%)', 'min(3px, 4%)']
  ])('should strip comments and serialize: %s', (...items) => {
    const [input, output] = items;
    const inputStops = mathStopLists(input);
    const outputStops = mathStopLists(output);
    for (const type of gradientTypes) {
      for (let i = 0; i < inputStops.length; i++) {
        const value = `${type}(${inputStops[i]})`;
        const expected = `${type}(${outputStops[i]})`;
        assert.isTrue(grad.isGradient(value), value);
        assert.strictEqual(
          grad.resolveGradient(value, { format: 'specifiedValue' }),
          expected,
          value
        );
      }
    }
  });

  it.each(['calc(1p/**/x)', 'calc(1/**/px)', 'calc(1px * 2/**/0)'])(
    'should reject split tokens in first stops, double stops and hints: %s',
    position => {
      for (const stops of mathStopLists(position)) {
        const value = `linear-gradient(${stops})`;
        assert.strictEqual(
          grad.resolveGradient(value, { format: 'specifiedValue' }),
          '',
          value
        );
      }
    }
  );

  it.each([
    [
      'linear-gradient(rgb(0 /*c*/ 0 0), #fff)',
      'linear-gradient(rgb(0, 0, 0), rgb(255, 255, 255))'
    ],
    [
      'linear-gradient(#000, rgb(0 /*c*/ 0 0) 10%)',
      'linear-gradient(rgb(0, 0, 0), rgb(0, 0, 0) 10%)'
    ],
    [
      'linear-gradient(rgb(0 /*c*/ 0 0) calc(1px/**/ +/**/ 2px), #fff)',
      'linear-gradient(rgb(0, 0, 0) 3px, rgb(255, 255, 255))'
    ],
    [
      'conic-gradient(#000, rgb(0 /*c*/ 0 0) 10deg)',
      'conic-gradient(rgb(0, 0, 0), rgb(0, 0, 0) 10deg)'
    ]
  ])('should strip comments in stop colors %s', (value, expected) => {
    assert.isTrue(grad.isGradient(value));
    assert.strictEqual(grad.resolveGradient(value), expected);
  });

  it.each([
    ['linear-gradient(red /* a */, blue)', 'linear-gradient(red, blue)'],
    ['linear-gradient(red, blue /* a */)', 'linear-gradient(red, blue)'],
    [
      'linear-gradient(red 10% /* a */, blue 20% 30% /* b */)',
      'linear-gradient(red 10%, blue 20% 30%)'
    ],
    [
      'linear-gradient(red, 50% /* hint */, blue)',
      'linear-gradient(red, 50%, blue)'
    ],
    [
      'linear-gradient(red calc(1px + 2px) /* a */, blue)',
      'linear-gradient(red calc(3px), blue)'
    ],
    [
      'linear-gradient(\n  red, /* start */\n  blue /* end */\n)',
      'linear-gradient(red, blue)'
    ]
  ])('should ignore trailing comments in stops %s', (value, expected) => {
    assert.strictEqual(
      grad.resolveGradient(value, { format: 'specifiedValue' }),
      expected
    );
  });

  it('should strip comments and serialize calc', () => {
    const value =
      'linear-gradient(/* line */ to right, /* color */ red, blue calc(1px /* term */ + 2px))';
    assert.strictEqual(
      grad.resolveGradient(value, { format: 'specifiedValue' }),
      'linear-gradient(to right, red, blue calc(3px))'
    );
  });
});

describe('is CSS gradient', () => {
  const func = grad.isGradient;

  it('should get false', () => {
    const res = func();
    assert.strictEqual(res, false, 'result');
  });

  it('should get false', () => {
    const res = func('foo(red, blue)');
    assert.strictEqual(res, false, 'result');
  });

  it('should get false', () => {
    const res = func('linear-gradient(red)');
    assert.strictEqual(res, false, 'result');
  });

  it('should get true', () => {
    const res = func('linear-gradient(red, blue)');
    assert.strictEqual(res, true, 'result');
  });

  it('should get true', () => {
    const res = func('radial-gradient(transparent, var(--custom-color))');
    assert.strictEqual(res, true, 'result');
  });

  it('should get true', () => {
    const res = func('radial-gradient(transparent, var(--custom-color))');
    assert.strictEqual(res, true, 'result');
  });

  it('should get true', () => {
    const res = func(
      'radial-gradient(transparent, /* comment */ var(--custom-color))'
    );
    assert.strictEqual(res, true, 'result');
  });
});
