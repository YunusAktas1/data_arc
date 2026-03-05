/**
 * @module @data-architect/shared/utils
 * Shared utility functions used across packages.
 */

/** Generate a random prefixed ID (e.g., "node_abc12345"). */
export function generateId(prefix = 'id') {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
}

/** Deep clone via structured clone (falls back to JSON roundtrip). */
export function deepClone(value) {
  if (typeof structuredClone === 'function') return structuredClone(value);
  return JSON.parse(JSON.stringify(value));
}

/** Clamp a number between min and max. */
export function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

/** Escape HTML entities. */
export function escapeHtml(val) {
  return String(val)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Convert string to UPPER_SNAKE_CASE. */
export function toSnakeUpper(val) {
  return String(val || '')
    .trim()
    .replace(/[\s-]+/g, '_')
    .toUpperCase();
}

/** Normalize a name string (trim whitespace). */
export function normalizeName(val) {
  return String(val || '').trim();
}

/** Convert to PascalCase. */
export function toPascalCase(str) {
  return String(str || '')
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join('');
}

/** Parse a single CSV line respecting quoted fields. */
export function parseCSVLine(line) {
  const result = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

/** Infer SQL column type from a sample string value. */
export function inferType(value) {
  const v = String(value || '').trim();
  if (!v) return 'varchar(255)';
  if (/^-?\d+$/.test(v)) return v.length > 9 ? 'bigint' : 'integer';
  if (/^-?\d+\.\d+$/.test(v)) return 'decimal(18,4)';
  if (/^\d{4}-\d{2}-\d{2}(T|\s)/.test(v)) return 'timestamp';
  if (/^\d{4}-\d{2}-\d{2}$/.test(v)) return 'date';
  if (/^(true|false)$/i.test(v)) return 'boolean';
  return v.length > 255 ? 'text' : `varchar(${Math.max(50, v.length * 2)})`;
}
