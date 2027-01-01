function entityParser(text) {
  const table = { quot: '"', apos: "'", amp: '&', gt: '>', lt: '<', frasl: '/' };
  return text.replace(/&(quot|apos|amp|gt|lt|frasl);/g, (_, name) => table[name]);
}

module.exports = { entityParser };
