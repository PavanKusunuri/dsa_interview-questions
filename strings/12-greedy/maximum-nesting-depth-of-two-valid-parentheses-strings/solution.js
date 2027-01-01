function maxDepthAfterSplit(seq) {
  let depth = 0;
  return [...seq].map((c) => (c === '(' ? ++depth % 2 : depth-- % 2));
}

module.exports = { maxDepthAfterSplit };
