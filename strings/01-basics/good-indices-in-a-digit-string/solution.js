function goodIndices(s) {
  const result = [];
  for (let i = 0; i < s.length; i++) if (s.slice(0, i + 1).endsWith(String(i))) result.push(i);
  return result;
}

module.exports = { goodIndices };
