function maxSubstringLength(s, k) {
  const first = new Map();
  const last = new Map();
  [...s].forEach((c, i) => {
    if (!first.has(c)) first.set(c, i);
    last.set(c, i);
  });
  const intervals = [];
  for (const [c, start] of first) {
    let end = last.get(c);
    let i = start;
    for (; i <= end && first.get(s[i]) >= start; i++) end = Math.max(end, last.get(s[i]));
    if (i > end && end - start + 1 < s.length) intervals.push([start, end]);
  }
  intervals.sort((a, b) => a[1] - b[1]);
  let count = 0;
  let edge = -1;
  for (const [start, end] of intervals) {
    if (start > edge) {
      count++;
      edge = end;
    }
  }
  return count >= k;
}

module.exports = { maxSubstringLength };
