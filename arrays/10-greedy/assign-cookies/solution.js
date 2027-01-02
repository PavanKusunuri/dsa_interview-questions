function findContentChildren(g, s) {
  const children = [...g].sort((a, b) => a - b);
  let fed = 0;
  for (const size of [...s].sort((a, b) => a - b)) {
    if (fed < children.length && size >= children[fed]) fed++;
  }
  return fed;
}

module.exports = { findContentChildren };
