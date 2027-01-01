function partitionLabels(s) {
  const last = {};
  [...s].forEach((c, i) => (last[c] = i));
  const result = [];
  let start = 0;
  let end = 0;
  for (let i = 0; i < s.length; i++) {
    end = Math.max(end, last[s[i]]);
    if (i === end) {
      result.push(end - start + 1);
      start = i + 1;
    }
  }
  return result;
}

module.exports = { partitionLabels };
