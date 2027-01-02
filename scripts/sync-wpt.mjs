/**
 * sync-wpt.mjs
 * HTML AST (<script>) + JS AST (ESTree) based WPT css-color / css-images extractor.
 */
/* eslint-disable no-await-in-loop */

import fs from 'node:fs/promises';
import path from 'node:path';
import { parse as parseHtml } from 'parse5';
import { parseScript } from 'meriyah';

const WPT_API_TREE =
  'https://api.github.com/repos/web-platform-tests/wpt/git/trees/master?recursive=1';
const WPT_RAW_BASE =
  'https://raw.githubusercontent.com/web-platform-tests/wpt/master/';
const CONFIG = {
  htmlRootDir: path.resolve('test/wpt/html'),
  jsRootDir: path.resolve('test/wpt/js'),
  reportPath: path.resolve('test/wpt/sync-report.json'),
  userAgent: 'asamuzakjp-sync-wpt/1.0',
  resolveOptions: { format: 'specifiedValue' },
  targets: [
    {
      name: 'css-color',
      targetPrefix: 'css/css-color/parsing/',
      includePatterns: [],
      excludePatterns: [/opacity-/i, /tentative/i],
      resolveFn: 'resolve',
      htmlDir: path.resolve('test/wpt/html/css-color'),
      jsDir: path.resolve('test/wpt/js/css-color')
    },
    {
      name: 'css-images',
      targetPrefix: 'css/css-images/parsing/',
      includePatterns: [/gradient-/i],
      excludePatterns: [/tentative/i],
      resolveFn: 'resolveGradient',
      htmlDir: path.resolve('test/wpt/html/css-images'),
      jsDir: path.resolve('test/wpt/js/css-images')
    }
  ]
};

const COMPUTED_VALUE_HELPERS = new Set([
  'fuzzy_test_computed_color',
  'test_computed_value'
]);

const SPECIFIED_VALUE_HELPERS = new Set([
  'fuzzy_test_valid_color',
  'test_valid_value',
  'test_invalid_value'
]);

const FUZZY_HELPERS = new Set([
  'fuzzy_test_computed_color',
  'fuzzy_test_valid_color'
]);

const TARGET_CALLS = new Set([
  ...SPECIFIED_VALUE_HELPERS,
  ...COMPUTED_VALUE_HELPERS
]);

const SKIP_KEYS = [
  [/\bcurrentcolor\b/i],
  [/\blight-dark\(/i],
  [/\bvar\(/i],
  [/\bcalc\(/i],
  [/\dcq(?:[bhiw]|max|min)/i],
  [/\dem/i]
];

const SYSTEM_COLORS = [
  /\b(?:accentcolor|canvas|field|highlight|mark|selecteditem)(?:text)?\b/i,
  /\b(?:active|gray|link|visited)text\b/i,
  /\bbutton(?:border|face|text)\b/i
];

const UNSUPPORTED_COLORS = [
  /\bcolor-layers\b/i,
  /\bsibling-(?:index|count)\b/i
];

const NESTED_COLOR_SPACE_RE = /\b(?:lch|oklch|lab|oklab)\(/i;

const RELATIVE_RGB_COARSE_RE =
  /^(?:hsl|hwb)\(\s*from\s+rgb\(\s*20%,\s*40%,\s*60%,\s*80%\s*\)/i;

const FUZZY_EPSILON_OVERRIDES = [
  {
    // WPT color-computed-relative-color.html expectations rounded to ~0.01 (diff ~0.002064)
    match: input => RELATIVE_RGB_COARSE_RE.test(input),
    epsilon: 0.0021
  },
  {
    // WPT lch expectations can be rounded to 2-3 decimals (e.g. 54.29 vs 54.2905)
    pattern: /^color-mix\(\s*in lch\b/i,
    epsilon: 0.0006
  },
  {
    // color-mix() with nested lch/oklch/lab/oklab operands in hsl/hwb
    match: input =>
      /^color-mix\(\s*in (?:hsl|hwb)(?:[\s,)]|$)/i.test(input) &&
      NESTED_COLOR_SPACE_RE.test(input),
    epsilon: 0.0005
  },
  {
    // Upstream color-parser HSL/HWB channel precision drift & 6-sig-fig rounding
    pattern: /^color-mix\(\s*in (?:hsl|hwb)\b/i,
    epsilon: 0.0005
  },
  {
    // roundToPrecision() uses toPrecision(6), capping oklch hue decimals (~5e-4 drift)
    pattern: /^color-mix\(\s*in oklch\b/i,
    epsilon: 0.0005
  },
  {
    // roundToPrecision() uses toPrecision(6), capping oklch hue/channel decimals
    pattern: /^oklch\(\s*from\b/i,
    epsilon: 0.0005
  },
  {
    // Relative color conversions through 6-sig-fig serialization
    pattern: /^(?:hsl|hwb|lch)\(\s*from\b/i,
    epsilon: 0.0005
  },
  {
    // WPT oklab expectations can be coarser (~2.3e-4 diff vs 6-sig-fig output)
    pattern: /^color-mix\(\s*(?:in oklab\b|white\b|blue\b)/i,
    epsilon: 0.0004
  }
];

/**
 * Determine whether a test case should be skipped.
 * @param testCase - IR test case descriptor.
 * @returns True if the test case should be skipped.
 */
const shouldSkipCase = testCase => {
  const { input, expected, format } = testCase;
  const isSystemColor = SYSTEM_COLORS.some(
    re => re.test(input) || (typeof expected === 'string' && re.test(expected))
  );
  if (isSystemColor) {
    return true;
  }
  const isUnsupportedColor = UNSUPPORTED_COLORS.some(
    re => re.test(input) || (typeof expected === 'string' && re.test(expected))
  );
  if (isUnsupportedColor) {
    return true;
  }
  if (format === 'specifiedValue') {
    return false;
  }
  return SKIP_KEYS.some(keys => {
    let skip = false;
    for (const re of keys) {
      skip =
        re.test(input) || (typeof expected === 'string' && re.test(expected));
      if (skip) {
        break;
      }
    }
    return skip;
  });
};

/**
 * Check whether a WPT path matches a target's include/exclude rules.
 * @param target - Target configuration entry
 * @param filePath - WPT path relative to repo root
 * @returns True if the path should be included
 */
function matchesTargetPatterns(target, filePath) {
  const includes = target.includePatterns ?? [];
  if (includes.length > 0 && !includes.some(re => re.test(filePath))) {
    return false;
  }
  const excludes = target.excludePatterns ?? [];
  if (excludes.some(re => re.test(filePath))) {
    return false;
  }
  return true;
}

/**
 * Fetch WPT target file paths from GitHub Tree API and reset target output dirs.
 * @returns Target entries paired with matching WPT HTML paths
 */
async function fetchTargetEntries() {
  const res = await fetch(WPT_API_TREE, {
    headers: { 'User-Agent': CONFIG.userAgent }
  });
  if (!res.ok) {
    throw new Error(`GitHub Tree API failed: ${res.status} ${res.statusText}`);
  }
  const data = await res.json();

  for (const target of CONFIG.targets) {
    await fs.rm(target.htmlDir, { recursive: true, force: true });
    await fs.rm(target.jsDir, { recursive: true, force: true });
    await fs.mkdir(target.htmlDir, { recursive: true });
    await fs.mkdir(target.jsDir, { recursive: true });
  }

  const entries = [];
  for (const item of data.tree ?? []) {
    if (item.type !== 'blob' || !item.path.endsWith('.html')) {
      continue;
    }
    const target = CONFIG.targets.find(
      t =>
        item.path.startsWith(t.targetPrefix) &&
        matchesTargetPatterns(t, item.path)
    );
    if (target) {
      entries.push({ target, relPath: item.path });
    }
  }
  return entries;
}

/**
 * Walk parse5 AST and collect inline/external script descriptors.
 * @param document - Parsed parse5 document node
 * @returns Inline scripts and external src URLs
 */
function extractScriptsFromHtml(document) {
  const inline = [];
  const srcs = [];

  const visit = node => {
    if (node.nodeName === 'script') {
      const srcAttr = node.attrs?.find(a => a.name === 'src');
      if (srcAttr?.value) {
        srcs.push(srcAttr.value);
      } else {
        const text = (node.childNodes ?? [])
          .filter(c => c.nodeName === '#text')
          .map(c => c.value)
          .join('');
        if (text.trim()) {
          inline.push(text);
        }
      }
    }
    for (const child of node.childNodes ?? []) {
      visit(child);
    }
  };

  visit(document);
  return { inline, srcs };
}

/**
 * Convert a Meriyah/ESTree regex Literal node into a RegExp instance.
 * @param node - ESTree Literal node
 * @returns RegExp instance or null
 */
function toRegExpLiteral(node) {
  if (node?.type !== 'Literal' || !node.regex) {
    return null;
  }
  return new RegExp(node.regex.pattern, node.regex.flags);
}

/**
 * Evaluate simple equality checks used in WPT colorSpace loops.
 * @param node - ESTree BinaryExpression node
 * @param env - Current variable bindings
 * @returns Boolean comparison result or failure reason
 */
function evalBinaryTest(node, env) {
  if (node?.type !== 'BinaryExpression') {
    return { ok: false, reason: 'unsupported:BinaryExpression' };
  }
  const left = evalStaticNode(node.left, env);
  const right = evalStaticNode(node.right, env);
  if (!left.ok || !right.ok) {
    return { ok: false, reason: 'template-expressions' };
  }
  if (node.operator === '==' || node.operator === '===') {
    return { ok: true, value: left.value === right.value };
  }
  if (node.operator === '!=' || node.operator === '!==') {
    return { ok: true, value: left.value !== right.value };
  }
  return { ok: false, reason: `binary:${node.operator}` };
}

/**
 * Evaluate String.prototype.replace on a statically evaluated receiver.
 * @param node - ESTree CallExpression node
 * @param env - Current lexical/loop variable bindings
 * @returns Evaluated string or failure reason
 */
function evalStringReplaceCall(node, env) {
  const callee = node.callee;
  if (
    callee?.type !== 'MemberExpression' ||
    callee.computed ||
    callee.property?.type !== 'Identifier' ||
    callee.property.name !== 'replace'
  ) {
    return { ok: false, reason: 'unsupported:CallExpression' };
  }

  const targetRes = evalStaticNode(callee.object, env);
  if (!targetRes.ok) {
    return targetRes;
  }
  if (typeof targetRes.value !== 'string') {
    return { ok: false, reason: 'replace:non-string-target' };
  }

  const args = node.arguments ?? [];
  if (args.length < 2) {
    return { ok: false, reason: 'replace:missing-args' };
  }

  const patternNode = args[0];
  const regex = toRegExpLiteral(patternNode);
  let pattern = regex;
  if (!pattern) {
    const patRes = evalStaticNode(patternNode, env);
    if (!patRes.ok) {
      return patRes;
    }
    pattern = String(patRes.value);
  }

  const replRes = evalStaticNode(args[1], env);
  if (!replRes.ok) {
    return replRes;
  }

  return {
    ok: true,
    value: targetRes.value.replace(pattern, String(replRes.value))
  };
}

/**
 * Evaluate a pure ESTree literal/array/template node with optional bindings.
 * @param node - ESTree expression node
 * @param env - Current lexical/loop variable bindings
 * @returns Evaluated value or failure reason
 */
function evalStaticNode(node, env = new Map()) {
  if (!node) {
    return { ok: false, reason: 'missing-node' };
  }
  switch (node.type) {
    case 'Literal': {
      const regex = toRegExpLiteral(node);
      if (regex) {
        return { ok: true, value: regex };
      }
      return { ok: true, value: node.value };
    }
    case 'Identifier': {
      if (env.has(node.name)) {
        return { ok: true, value: env.get(node.name) };
      }
      return { ok: false, reason: `unsupported:Identifier:${node.name}` };
    }
    case 'TemplateLiteral': {
      let out = node.quasis[0]?.value.cooked ?? '';
      for (let i = 0; i < node.expressions.length; i += 1) {
        const exprRes = evalStaticNode(node.expressions[i], env);
        if (!exprRes.ok) {
          return { ok: false, reason: 'template-expressions' };
        }
        out += String(exprRes.value);
        out += node.quasis[i + 1]?.value.cooked ?? '';
      }
      return { ok: true, value: out };
    }
    case 'ConditionalExpression': {
      const testRes = evalBinaryTest(node.test, env);
      if (!testRes.ok) {
        return testRes;
      }
      return evalStaticNode(
        testRes.value ? node.consequent : node.alternate,
        env
      );
    }
    case 'UnaryExpression': {
      if (node.operator === '!') {
        const inner = evalStaticNode(node.argument, env);
        if (inner.ok) {
          return { ok: true, value: !inner.value };
        }
      }
      if (node.operator === '-' || node.operator === '+') {
        const inner = evalStaticNode(node.argument, env);
        if (inner.ok && typeof inner.value === 'number') {
          return {
            ok: true,
            value: node.operator === '-' ? -inner.value : inner.value
          };
        }
      }
      return { ok: false, reason: `unary:${node.operator}` };
    }
    case 'CallExpression':
      return evalStringReplaceCall(node, env);
    case 'ObjectExpression': {
      const obj = {};
      for (const prop of node.properties ?? []) {
        if (prop.type !== 'Property' || prop.kind !== 'init') {
          return { ok: false, reason: `unsupported:Property:${prop.type}` };
        }
        let key;
        if (prop.computed) {
          const keyRes = evalStaticNode(prop.key, env);
          if (!keyRes.ok) {
            return keyRes;
          }
          key = String(keyRes.value);
        } else if (prop.key?.type === 'Identifier') {
          key = prop.key.name;
        } else if (prop.key?.type === 'Literal') {
          key = String(prop.key.value);
        } else {
          return { ok: false, reason: 'unsupported:PropertyKey' };
        }
        const valRes = evalStaticNode(prop.value, env);
        if (!valRes.ok) {
          return valRes;
        }
        obj[key] = valRes.value;
      }
      return { ok: true, value: obj };
    }
    case 'MemberExpression': {
      if (node.optional) {
        return { ok: false, reason: 'unsupported:OptionalMemberExpression' };
      }
      const objRes = evalStaticNode(node.object, env);
      if (!objRes.ok) {
        return objRes;
      }
      const target = objRes.value;
      if (target === null || target === undefined) {
        return { ok: false, reason: 'member:nullish-object' };
      }

      let propKey;
      if (node.computed) {
        const propRes = evalStaticNode(node.property, env);
        if (!propRes.ok) {
          return propRes;
        }
        propKey = propRes.value;
      } else if (node.property?.type === 'Identifier') {
        propKey = node.property.name;
      } else {
        return { ok: false, reason: 'unsupported:MemberProperty' };
      }

      if (Array.isArray(target)) {
        if (typeof propKey !== 'number' || !Number.isInteger(propKey)) {
          return { ok: false, reason: 'member:non-integer-index' };
        }
        if (propKey < 0 || propKey >= target.length) {
          return { ok: false, reason: 'member:index-out-of-bounds' };
        }
        return { ok: true, value: target[propKey] };
      }

      if (typeof target === 'object') {
        const key = String(propKey);
        if (!Object.hasOwn(target, key)) {
          return { ok: false, reason: `member:missing-key:${key}` };
        }
        return { ok: true, value: target[key] };
      }

      if (typeof target === 'string' && propKey === 'length') {
        return { ok: true, value: target.length };
      }

      return {
        ok: false,
        reason: `member:unsupported-target:${typeof target}`
      };
    }
    case 'BinaryExpression': {
      const left = evalStaticNode(node.left, env);
      const right = evalStaticNode(node.right, env);
      if (!left.ok || !right.ok) {
        return { ok: false, reason: 'template-expressions' };
      }
      if (typeof left.value !== 'number' || typeof right.value !== 'number') {
        return { ok: false, reason: `binary-types:${node.operator}` };
      }
      switch (node.operator) {
        case '+':
          return { ok: true, value: left.value + right.value };
        case '-':
          return { ok: true, value: left.value - right.value };
        case '*':
          return { ok: true, value: left.value * right.value };
        case '/':
          if (right.value === 0) {
            return { ok: false, reason: 'binary:div-by-zero' };
          }
          return { ok: true, value: left.value / right.value };
        default:
          return { ok: false, reason: `binary:${node.operator}` };
      }
    }
    case 'ArrayExpression': {
      const values = [];
      for (const el of node.elements) {
        if (el?.type === 'SpreadElement') {
          const spreadRes = evalStaticNode(el.argument, env);
          if (!spreadRes.ok) {
            return spreadRes;
          }
          if (!Array.isArray(spreadRes.value)) {
            return { ok: false, reason: 'spread:non-array' };
          }
          values.push(...spreadRes.value);
          continue;
        }
        const res = evalStaticNode(el, env);
        if (!res.ok) {
          return res;
        }
        values.push(res.value);
      }
      return { ok: true, value: values };
    }
    default:
      return { ok: false, reason: `unsupported:${node.type}` };
  }
}

/**
 * Resolve an epsilon override for fuzzy WPT cases when needed.
 * @param testCase - IR test case descriptor.
 * @returns Override epsilon value, or undefined to keep default/WPT value.
 */
const getFuzzyEpsilonOverride = testCase => {
  if (!testCase.fuzzy) {
    return undefined;
  }
  const entry = FUZZY_EPSILON_OVERRIDES.find(({ match, pattern }) => {
    if (typeof match === 'function') {
      return match(testCase.input);
    }
    return pattern?.test(testCase.input);
  });
  return entry?.epsilon;
};

/**
 * Resolve argument positions for WPT color helper calls.
 * @param name - WPT helper function name
 * @param args - CallExpression argument nodes
 * @returns Input, expected, and optional epsilon AST nodes
 */
function getHelperArgNodes(name, args) {
  if (name === 'fuzzy_test_computed_color') {
    return {
      inputArg: args[0],
      expectedArg: args[1],
      epsilonArg: args[2]
    };
  }
  if (name === 'fuzzy_test_valid_color') {
    return {
      inputArg: args[0],
      expectedArg: args[1],
      epsilonArg: args[2]
    };
  }
  if (name === 'test_valid_value' || name === 'test_computed_value') {
    return {
      inputArg: args[1],
      expectedArg: args[2] ?? args[1],
      epsilonArg: undefined
    };
  }
  return { inputArg: args[1], expectedArg: undefined, epsilonArg: undefined };
}

/**
 * Map a single WPT helper CallExpression into an IR entry.
 * @param node - ESTree CallExpression node
 * @param diag - Per-file diagnostic collector
 * @param env - Current lexical/loop variable bindings
 * @returns Mapped IR case or null when unresolved
 */
function mapHelperCall(node, diag, env = new Map()) {
  const name = node.callee.name;
  const args = node.arguments ?? [];

  if (name === 'test_invalid_value') {
    const input = evalStaticNode(args[1], env);
    if (!input.ok) {
      diag.unresolved.push({
        kind: name,
        reason: input.reason,
        line: node.loc?.start?.line ?? null
      });
      return null;
    }
    return {
      kind: name,
      format: 'specifiedValue',
      input: String(input.value),
      expected: '',
      source: name
    };
  }

  const { inputArg, expectedArg, epsilonArg } = getHelperArgNodes(name, args);
  const input = evalStaticNode(inputArg, env);
  const expected = expectedArg ? evalStaticNode(expectedArg, env) : input;
  if (!input.ok || !expected.ok) {
    diag.unresolved.push({
      kind: name,
      reason: !input.ok
        ? `input:${input.reason}`
        : `expected:${expected.reason}`,
      line: node.loc?.start?.line ?? null
    });
    return null;
  }

  const expectedValues = Array.isArray(expected.value)
    ? expected.value.map(String)
    : [String(expected.value)];

  const format = SPECIFIED_VALUE_HELPERS.has(name)
    ? 'specifiedValue'
    : 'computedValue';

  let epsilon;
  if (FUZZY_HELPERS.has(name) && epsilonArg) {
    const epsRes = evalStaticNode(epsilonArg, env);
    if (
      epsRes.ok &&
      typeof epsRes.value === 'number' &&
      Number.isFinite(epsRes.value)
    ) {
      epsilon = epsRes.value;
    }
  }

  return {
    kind: name,
    format,
    input: String(input.value),
    expected: expectedValues.length === 1 ? expectedValues[0] : expectedValues,
    fuzzy: FUZZY_HELPERS.has(name),
    epsilon,
    source: name
  };
}

/**
 * Extract single-identifier loop variable name from a ForOfStatement left node.
 * @param left - ESTree ForOfStatement left node
 * @returns Loop variable name or null
 */
function getForOfBindingName(left) {
  if (left?.type === 'Identifier') {
    return left.name;
  }
  if (
    left?.type === 'VariableDeclaration' &&
    left.declarations.length === 1 &&
    left.declarations[0].id?.type === 'Identifier'
  ) {
    return left.declarations[0].id.name;
  }
  return null;
}

/**
 * Execute an inline helper function body with bound parameters.
 * @param fn - Stored FunctionDeclaration descriptor
 * @param callNode - ESTree CallExpression node
 * @param env - Caller lexical/loop variable bindings
 * @param functions - Declared helper functions map
 * @param diag - Per-file diagnostic collector
 * @param cases - Output IR case list
 */
function inlineFunctionCall(fn, callNode, env, functions, diag, cases) {
  const nextEnv = new Map(env);
  const callArgs = callNode.arguments ?? [];

  for (let i = 0; i < fn.params.length; i += 1) {
    const param = fn.params[i];
    if (param?.type !== 'Identifier') {
      continue;
    }
    if (i < callArgs.length) {
      const evaluated = evalStaticNode(callArgs[i], env);
      if (evaluated.ok) {
        nextEnv.set(param.name, evaluated.value);
      } else {
        nextEnv.set(param.name, undefined);
      }
    } else {
      nextEnv.set(param.name, undefined);
    }
  }

  executeStatements(fn.body.body ?? [], nextEnv, functions, diag, cases);
}

/**
 * Execute a small subset of statements inside inlined WPT helper functions.
 * @param statements - ESTree Statement array
 * @param env - Current lexical/loop variable bindings
 * @param functions - Declared helper functions map
 * @param diag - Per-file diagnostic collector
 * @param cases - Output IR case list
 */
function executeStatements(statements, env, functions, diag, cases) {
  for (const stmt of statements) {
    if (!stmt || typeof stmt !== 'object') {
      continue;
    }

    if (stmt.type === 'BlockStatement') {
      executeStatements(stmt.body ?? [], env, functions, diag, cases);
      continue;
    }

    if (stmt.type === 'IfStatement') {
      const testRes = evalStaticNode(stmt.test, env);
      if (!testRes.ok) {
        diag.unresolved.push({
          kind: 'IfStatement',
          reason: testRes.reason,
          line: stmt.loc?.start?.line ?? null
        });
        continue;
      }
      if (testRes.value) {
        executeStatements([stmt.consequent], env, functions, diag, cases);
      } else if (stmt.alternate) {
        executeStatements([stmt.alternate], env, functions, diag, cases);
      }
      continue;
    }

    if (stmt.type === 'VariableDeclaration') {
      for (const decl of stmt.declarations ?? []) {
        if (decl.id?.type === 'Identifier' && decl.init) {
          const valRes = evalStaticNode(decl.init, env);
          if (valRes.ok) {
            env.set(decl.id.name, valRes.value);
          }
        }
      }
      continue;
    }

    if (stmt.type === 'ExpressionStatement') {
      const expr = stmt.expression;
      if (
        expr?.type === 'AssignmentExpression' &&
        expr.left?.type === 'Identifier' &&
        expr.operator === '='
      ) {
        const valRes = evalStaticNode(expr.right, env);
        if (valRes.ok) {
          env.set(expr.left.name, valRes.value);
        } else {
          diag.unresolved.push({
            kind: 'AssignmentExpression',
            reason: valRes.reason,
            line: expr.loc?.start?.line ?? null
          });
        }
        continue;
      }

      if (
        expr?.type === 'CallExpression' &&
        expr.callee?.type === 'Identifier'
      ) {
        const fnName = expr.callee.name;
        if (TARGET_CALLS.has(fnName)) {
          const mapped = mapHelperCall(expr, diag, env);
          if (mapped) {
            cases.push(mapped);
          }
          continue;
        }
        const fn = functions.get(fnName);
        if (fn) {
          inlineFunctionCall(fn, expr, env, functions, diag, cases);
        }
      }
    }
  }
}

/**
 * Walk ESTree AST to extract IR cases and record unresolved nodes.
 * @param program - ESTree Program root node
 * @param diag - Per-file diagnostic collector
 * @returns Extracted IR test cases
 */
function extractIrFromAst(program, diag) {
  const cases = [];
  const functions = new Map();

  const collectFunctions = node => {
    if (!node || typeof node !== 'object') {
      return;
    }
    if (node.type === 'FunctionDeclaration' && node.id?.type === 'Identifier') {
      functions.set(node.id.name, {
        params: node.params ?? [],
        body: node.body
      });
    }
    for (const key of Object.keys(node)) {
      if (key === 'parent') {
        continue;
      }
      const value = node[key];
      if (Array.isArray(value)) {
        for (const child of value) {
          collectFunctions(child);
        }
      } else if (value && typeof value.type === 'string') {
        collectFunctions(value);
      }
    }
  };

  collectFunctions(program);

  const visit = (node, env) => {
    if (!node || typeof node !== 'object') {
      return;
    }

    if (node.type === 'FunctionDeclaration') {
      return;
    }

    if (
      node.type === 'VariableDeclarator' &&
      node.id?.type === 'Identifier' &&
      node.init
    ) {
      const evaluated = evalStaticNode(node.init, env);
      if (evaluated.ok) {
        env.set(node.id.name, evaluated.value);
      }
    }

    if (node.type === 'AssignmentExpression') {
      if (node.left?.type === 'Identifier' && node.operator === '=') {
        const evaluated = evalStaticNode(node.right, env);
        if (evaluated.ok) {
          env.set(node.left.name, evaluated.value);
          if (node.left.name === 'tests' && !Array.isArray(evaluated.value)) {
            diag.unresolved.push({
              kind: 'tests-array',
              reason: 'non-array-tests',
              line: node.loc?.start?.line ?? null
            });
          }
        } else if (node.left.name === 'tests') {
          diag.unresolved.push({
            kind: 'tests-array',
            reason: evaluated.reason,
            line: node.loc?.start?.line ?? null
          });
        }
      }
      visit(node.right, env);
      return;
    }

    if (node.type === 'ForOfStatement') {
      const loopVar = getForOfBindingName(node.left);
      const iterable = evalStaticNode(node.right, env);
      if (!loopVar || !iterable.ok || !Array.isArray(iterable.value)) {
        diag.unresolved.push({
          kind: 'ForOfStatement',
          reason: !loopVar
            ? 'unsupported:ForOfBinding'
            : iterable.ok
              ? 'for-of:non-array'
              : iterable.reason,
          line: node.loc?.start?.line ?? null
        });
        return;
      }

      for (const item of iterable.value) {
        const nextEnv = new Map(env);
        nextEnv.set(loopVar, item);
        visit(node.body, nextEnv);
      }
      return;
    }

    // WPT helper CallExpressions & inlined user helper calls
    if (node.type === 'CallExpression' && node.callee?.type === 'Identifier') {
      const fnName = node.callee.name;
      if (TARGET_CALLS.has(fnName)) {
        const mapped = mapHelperCall(node, diag, env);
        if (mapped) {
          cases.push(mapped);
        }
        return;
      }
      const fn = functions.get(fnName);
      if (fn) {
        inlineFunctionCall(fn, node, env, functions, diag, cases);
        return;
      }
    }

    for (const key of Object.keys(node)) {
      if (key === 'parent') {
        continue;
      }
      const value = node[key];
      if (Array.isArray(value)) {
        for (const child of value) {
          visit(child, env);
        }
      } else if (value && typeof value.type === 'string') {
        visit(value, env);
      }
    }
  };

  visit(program, new Map());
  return cases;
}

/**
 * Expand loop/template placeholders on IR (e.g., colorSpace, resultColorSpace).
 * @param irCases - Raw IR cases extracted from AST
 * @returns Expanded IR cases
 */
function expandIrTemplates(irCases) {
  return irCases.map(testCase => {
    const override = getFuzzyEpsilonOverride(testCase);
    if (typeof override !== 'number') {
      return testCase;
    }
    const current = typeof testCase.epsilon === 'number' ? testCase.epsilon : 0;
    return {
      ...testCase,
      epsilon: Math.max(current, override)
    };
  });
}

/**
 * Render Vitest module text from expanded cases.
 * @param target - Target configuration entry
 * @param fileName - Source WPT HTML file name
 * @param cases - Expanded test cases
 * @returns Generated Vitest source code
 */
function renderVitestModule(target, fileName, cases) {
  const hasFuzzy = cases.some(c => c.fuzzy);
  const resolveFn = target.resolveFn ?? 'resolve';
  const header = [
    '/**',
    ` * Auto-generated from WPT ${target.targetPrefix}`,
    ' */',
    "import { assert, describe, it } from 'vitest';",
    `import { ${resolveFn} } from '../../../../src/index.js';`,
    ...(hasFuzzy
      ? [
          "import { assertFuzzyColor, FUZZY_EPSILON } from '../../../resource/helper.mjs';"
        ]
      : []),
    '',
    `describe('WPT (${target.name}): ${fileName}', () => {`
  ];

  const specifiedOpts = JSON.stringify(CONFIG.resolveOptions);

  const body = cases.map(c => {
    const label = JSON.stringify(`[${c.kind}] ${c.input}`);
    const input = JSON.stringify(c.input);

    if (c.kind === 'test_invalid_value') {
      return `  it(${label}, () => {\n    assert.strictEqual(${resolveFn}(${input}, ${specifiedOpts}), '');\n  });`;
    }

    const callExpr =
      c.format === 'specifiedValue'
        ? `${resolveFn}(${input}, ${specifiedOpts})`
        : `${resolveFn}(${input})`;
    const fnName = shouldSkipCase(c) ? 'it.skip' : 'it';

    if (c.fuzzy) {
      const expected = JSON.stringify(
        Array.isArray(c.expected) ? (c.expected[0] ?? '') : c.expected
      );
      const epsArg =
        typeof c.epsilon === 'number'
          ? `, ${JSON.stringify(c.epsilon)}`
          : `, FUZZY_EPSILON`;
      return `  ${fnName}(${label}, () => {\n    assertFuzzyColor(assert, ${callExpr}, ${expected}${epsArg});\n  });`;
    }

    if (Array.isArray(c.expected)) {
      const expectedList = JSON.stringify(c.expected);
      return `  ${fnName}(${label}, () => {\n    assert.oneOf(${callExpr}, ${expectedList});\n  });`;
    }

    const expected = JSON.stringify(c.expected);
    return `  ${fnName}(${label}, () => {\n    assert.strictEqual(${callExpr}, ${expected});\n  });`;
  });

  return [...header, ...body, '});', ''].join('\n');
}

/**
 * Run WPT synchronization and generate Vitest files.
 */
async function main() {
  const targetEntries = await fetchTargetEntries();

  const report = {
    generatedAt: new Date().toISOString(),
    targets: CONFIG.targets.map(t => ({
      name: t.name,
      targetPrefix: t.targetPrefix,
      htmlDir: t.htmlDir,
      jsDir: t.jsDir
    })),
    files: []
  };

  for (const { target, relPath } of targetEntries) {
    const fileName = path.basename(relPath);
    const diag = {
      target: target.name,
      file: relPath,
      fetchOk: false,
      scriptSrcs: [],
      parseErrors: [],
      unresolved: [],
      droppedItems: 0,
      extractedCount: 0
    };

    const res = await fetch(`${WPT_RAW_BASE}${relPath}`, {
      headers: { 'User-Agent': CONFIG.userAgent }
    });
    if (!res.ok) {
      diag.parseErrors.push(`fetch-failed:${res.status}`);
      report.files.push(diag);
      continue;
    }
    diag.fetchOk = true;

    const html = await res.text();
    await fs.writeFile(path.join(target.htmlDir, fileName), html, 'utf8');

    const doc = parseHtml(html);
    const { inline, srcs } = extractScriptsFromHtml(doc);
    diag.scriptSrcs = srcs;

    const rawIr = [];
    for (const code of inline) {
      try {
        const ast = parseScript(code, { loc: true, next: true });
        rawIr.push(...extractIrFromAst(ast, diag));
      } catch (err) {
        diag.parseErrors.push(
          `js-parse:${err instanceof Error ? err.message : String(err)}`
        );
      }
    }

    const expanded = expandIrTemplates(rawIr);
    diag.extractedCount = expanded.length;
    report.files.push(diag);

    if (expanded.length > 0) {
      const outPath = path.join(target.jsDir, `${fileName}.test.js`);
      await fs.writeFile(
        outPath,
        renderVitestModule(target, fileName, expanded),
        'utf8'
      );
    }
  }

  await fs.writeFile(
    CONFIG.reportPath,
    JSON.stringify(report, null, 2),
    'utf8'
  );
  console.log(
    `Processed ${targetEntries.length} files. Report: ${CONFIG.reportPath}`
  );
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
