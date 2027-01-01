function partitionString(s) {
  const seen = new Set();
  const result = [];
  let current = '';
  for (const c of s) {
    current += c;
    if (!seen.has(current)) {
      seen.add(current);
      result.push(current);
      current = '';
    }
  }
  return result;
}

module.exports = { partitionString };
