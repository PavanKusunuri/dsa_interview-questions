function destCity(paths) {
  const sources = new Set(paths.map(([a]) => a));
  return paths.find(([, b]) => !sources.has(b))[1];
}

module.exports = { destCity };
