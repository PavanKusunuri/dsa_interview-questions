function maxNumOfSubstrings(s) {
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
    if (i > end) intervals.push([start, end]);
  }
  intervals.sort((a, b) => a[1] - b[1]);
  const result = [];
  let edge = -1;
  for (const [start, end] of intervals) {
    if (start > edge) {
      result.push(s.slice(start, end + 1));
      edge = end;
    }
  }
  return result;
}

module.exports = { maxNumOfSubstrings };
