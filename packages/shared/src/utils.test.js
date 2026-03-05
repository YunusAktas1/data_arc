import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  generateId, deepClone, clamp, escapeHtml,
  toSnakeUpper, normalizeName, toPascalCase,
  parseCSVLine, inferType
} from './utils.js';

describe('@data-architect/shared/utils', () => {
  it('generateId produces prefixed random IDs', () => {
    const id = generateId('node');
    assert.ok(id.startsWith('node_'));
    assert.ok(id.length > 6);
    assert.notEqual(generateId('x'), generateId('x'));
  });

  it('deepClone produces independent copy', () => {
    const obj = { a: [1, 2], b: { c: 3 } };
    const clone = deepClone(obj);
    assert.deepEqual(clone, obj);
    clone.a.push(3);
    assert.equal(obj.a.length, 2);
  });

  it('clamp constrains values', () => {
    assert.equal(clamp(5, 0, 10), 5);
    assert.equal(clamp(-1, 0, 10), 0);
    assert.equal(clamp(15, 0, 10), 10);
  });

  it('escapeHtml encodes entities', () => {
    assert.equal(escapeHtml('<b>"a&b"</b>'), '&lt;b&gt;&quot;a&amp;b&quot;&lt;/b&gt;');
  });

  it('toSnakeUpper converts correctly', () => {
    assert.equal(toSnakeUpper('My Field Name'), 'MY_FIELD_NAME');
    assert.equal(toSnakeUpper('hello-world'), 'HELLO_WORLD');
  });

  it('normalizeName trims whitespace', () => {
    assert.equal(normalizeName('  hello  '), 'hello');
    assert.equal(normalizeName(null), '');
  });

  it('toPascalCase converts correctly', () => {
    assert.equal(toPascalCase('hello world'), 'HelloWorld');
    assert.equal(toPascalCase('my-test_case'), 'My Test Case'.split(' ').map(w => w[0].toUpperCase() + w.slice(1).toLowerCase()).join(''));
  });

  it('parseCSVLine handles quoted fields', () => {
    assert.deepEqual(parseCSVLine('a,"b,c",d'), ['a', 'b,c', 'd']);
    assert.deepEqual(parseCSVLine('x,y,z'), ['x', 'y', 'z']);
  });

  it('inferType guesses SQL types', () => {
    assert.equal(inferType('42'), 'integer');
    assert.equal(inferType('9999999999'), 'bigint');
    assert.equal(inferType('3.14'), 'decimal(18,4)');
    assert.equal(inferType('2026-03-05'), 'date');
    assert.equal(inferType('2026-03-05T10:30:00'), 'timestamp');
    assert.equal(inferType('true'), 'boolean');
    assert.equal(inferType('hello'), 'varchar(50)');
  });
});
