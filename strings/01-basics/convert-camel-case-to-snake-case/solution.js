function toSnakeCase(s) {
  return s.replace(/[A-Z]/g, (c, i) => (i ? '_' : '') + c.toLowerCase());
}

module.exports = { toSnakeCase };
