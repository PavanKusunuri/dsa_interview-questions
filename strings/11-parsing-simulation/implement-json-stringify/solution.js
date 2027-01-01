function stringify(value) {
  const escapes = { '"': '\\"', '\\': '\\\\', '\n': '\\n', '\r': '\\r', '\t': '\\t', '\b': '\\b', '\f': '\\f' };
  const quote = (text) =>
    '"' +
    text.replace(/["\\\u0000-\u001f]/g, (c) =>
      escapes[c] ?? '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0')
    ) +
    '"';
  if (value === null) return 'null';
  if (typeof value === 'string') return quote(value);
  if (typeof value !== 'object') return String(value);
  if (Array.isArray(value)) return `[${value.map(stringify).join(',')}]`;
  return `{${Object.entries(value).map(([k, v]) => `${quote(k)}:${stringify(v)}`).join(',')}}`;
}

module.exports = { stringify };
