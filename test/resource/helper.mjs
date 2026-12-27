export const FUZZY_EPSILON = 1e-4;
const HUE_CHANNEL_INDEX = {
  hsl: 0,
  hwb: 0,
  lch: 2,
  oklch: 2
};
const PERCENT_TOKEN_RE = /^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)%$/i;

/**
 * The approx helper
 * @param assert - assertion object
 * @param actual - actual result
 * @param expected - expected result
 * @param tolerance - tolerance
 */
export function assertApprox(assert, actual, expected, tolerance = 0.05) {
  if (actual === expected) {
    return;
  }

  const getTokens = str => str.split(/[\s(),/]+/).filter(Boolean);
  const actualTokens = getTokens(actual);
  const expectedTokens = getTokens(expected);

  assert.strictEqual(
    actualTokens.length,
    expectedTokens.length,
    `Token length mismatch: "${actual}" vs "${expected}"`
  );

  for (let i = 0; i < actualTokens.length; i++) {
    const act = actualTokens[i];
    const exp = expectedTokens[i];

    if (act === exp) {
      continue;
    }

    const actNum = Number(act);
    const expNum = Number(exp);

    if (!Number.isNaN(actNum) && !Number.isNaN(expNum)) {
      const diff = Math.abs(actNum - expNum);
      const tol =
        expNum === 0
          ? tolerance
          : Math.max(tolerance, Math.abs(expNum) * tolerance);
      assert.isTrue(
        diff <= tol || diff < 1e-3,
        `Expected "${exp}" (from "${expected}") to be close to "${act}" (from "${actual}"), diff: ${diff}`
      );
    } else {
      assert.strictEqual(
        act,
        exp,
        `Mismatch at token ${i}: "${act}" vs "${exp}"`
      );
    }
  }
}

const splitTopLevel = (input, sepChar) => {
  const parts = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < input.length; i += 1) {
    const ch = input[i];
    if (ch === '(') {
      depth += 1;
    } else if (ch === ')') {
      depth = Math.max(0, depth - 1);
    } else if (depth === 0 && ch === sepChar) {
      parts.push(input.slice(start, i).trim());
      start = i + 1;
    }
  }
  parts.push(input.slice(start).trim());
  return parts.filter(Boolean);
};

const tokenizeTopLevel = input => {
  const tokens = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < input.length; i += 1) {
    const ch = input[i];
    if (ch === '(') {
      depth += 1;
    } else if (ch === ')') {
      depth = Math.max(0, depth - 1);
    } else if (depth === 0 && /\s/.test(ch)) {
      if (i > start) {
        tokens.push(input.slice(start, i));
      }
      start = i + 1;
    }
  }
  if (start < input.length) {
    tokens.push(input.slice(start));
  }
  return tokens;
};

const parseColorNode = value => {
  if (typeof value !== 'string') {
    return null;
  }
  const trimmed = value.trim();
  const openIdx = trimmed.indexOf('(');
  if (openIdx <= 0 || !trimmed.endsWith(')')) {
    return null;
  }
  const fn = trimmed.slice(0, openIdx).toLowerCase();
  const inner = trimmed.slice(openIdx + 1, -1).trim();
  const [body, alpha] = splitTopLevel(inner, '/');
  const args = splitTopLevel(body ?? '', ',').flatMap(tokenizeTopLevel);
  return { fn, args, alpha };
};

const parsePercentToken = value => {
  if (typeof value !== 'string') {
    return null;
  }
  const match = PERCENT_TOKEN_RE.exec(value.trim());
  if (!match) {
    return null;
  }
  const num = Number(match[1]);
  return Number.isFinite(num) ? num : null;
};

const assertFuzzyToken = (
  assert,
  actual,
  expected,
  eps,
  context,
  { isHue = false } = {}
) => {
  if (actual === expected) {
    return;
  }
  const aNode = parseColorNode(actual);
  const eNode = parseColorNode(expected);
  if (aNode && eNode) {
    assert.strictEqual(aNode.fn, eNode.fn, context);
    assert.strictEqual(aNode.args.length, eNode.args.length, context);
    const hueIndex = HUE_CHANNEL_INDEX[eNode.fn];
    for (let i = 0; i < eNode.args.length; i += 1) {
      assertFuzzyToken(assert, aNode.args[i], eNode.args[i], eps, context, {
        isHue: i === hueIndex
      });
    }
    if (eNode.alpha !== undefined || aNode.alpha !== undefined) {
      assertFuzzyToken(
        assert,
        aNode.alpha ?? '',
        eNode.alpha ?? '',
        eps,
        context
      );
    }
    return;
  }
  if (actual === 'none' || expected === 'none') {
    assert.strictEqual(actual, expected, context);
    return;
  }
  const an = Number(actual);
  const en = Number(expected);
  if (Number.isFinite(an) && Number.isFinite(en)) {
    let diff = Math.abs(an - en);
    if (isHue) {
      const wrapped = Math.abs(((((an - en + 180) % 360) + 360) % 360) - 180);
      diff = Math.min(diff, wrapped);
    }
    assert.isAtMost(diff, eps, context);
    return;
  }
  const actualPct = parsePercentToken(actual);
  const expectedPct = parsePercentToken(expected);
  if (actualPct !== null && expectedPct !== null) {
    assert.isAtMost(Math.abs(actualPct - expectedPct), eps, context);
    return;
  }
  assert.strictEqual(actual, expected, context);
};

/**
 * The fuzzy color assertion helper.
 * @param assert - assertion object
 * @param actual - actual result
 * @param expected - expected result
 * @param eps - tolerance
 */
export function assertFuzzyColor(
  assert,
  actual,
  expected,
  eps = FUZZY_EPSILON
) {
  if (actual === expected) {
    return;
  }
  assertFuzzyToken(assert, actual, expected, eps, `${actual} vs ${expected}`);
}
