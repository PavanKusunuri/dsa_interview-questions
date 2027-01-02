function maxActiveSectionsAfterTrade(s, queries) {
  const starts = [];
  const ends = [];
  const size = [];
  for (const m of s.matchAll(/0+/g)) {
    starts.push(m.index);
    ends.push(m.index + m[0].length - 1);
    size.push(m[0].length);
  }
  const table = [size.slice(1).map((v, i) => v + size[i])];
  for (let width = 1; 2 * width <= table[0].length; width *= 2) {
    const row = table[table.length - 1];
    table.push(Array.from({ length: row.length - width }, (_, i) => Math.max(row[i], row[i + width])));
  }
  const bestPair = (i, j) => {
    const level = 31 - Math.clz32(j - i + 1);
    return Math.max(table[level][i], table[level][j - (1 << level) + 1]);
  };
  const lowerBound = (list, x) => {
    let low = 0;
    let high = list.length;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (list[mid] < x) low = mid + 1;
      else high = mid;
    }
    return low;
  };
  const ones = s.split('1').length - 1;
  return queries.map(([l, r]) => {
    const a = lowerBound(ends, l);
    const b = lowerBound(starts, r + 1) - 1;
    let gain = 0;
    if (b > a) {
      const first = ends[a] - Math.max(starts[a], l) + 1;
      const final = Math.min(ends[b], r) - starts[b] + 1;
      if (b === a + 1) gain = first + final;
      else {
        gain = Math.max(first + size[a + 1], size[b - 1] + final);
        if (b - a >= 3) gain = Math.max(gain, bestPair(a + 1, b - 2));
      }
    }
    return ones + gain;
  });
}

module.exports = { maxActiveSectionsAfterTrade };
