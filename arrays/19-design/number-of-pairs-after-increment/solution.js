function numberOfPairs(nums1, nums2, queries) {
  const values = [...nums2];
  const size = 2 * Math.floor(Math.sqrt(values.length)) + 1;
  const counts = [];
  const add = (count, x, step) => count.set(x, (count.get(x) ?? 0) + step);
  for (let s = 0; s < values.length; s += size) {
    const count = new Map();
    for (const x of values.slice(s, s + size)) add(count, x, 1);
    counts.push(count);
  }
  const lazy = counts.map(() => 0);
  const result = [];
  for (const [type, x, y, val] of queries) {
    if (type === 1) {
      for (let b = Math.floor(x / size); b <= Math.floor(y / size); b++) {
        const start = b * size;
        const end = Math.min(start + size, values.length) - 1;
        if (x <= start && end <= y) {
          lazy[b] += val;
          continue;
        }
        for (let i = Math.max(x, start); i <= Math.min(y, end); i++) {
          add(counts[b], values[i], -1);
          values[i] += val;
          add(counts[b], values[i], 1);
        }
      }
    } else {
      let total = 0;
      counts.forEach((count, b) => {
        for (const a of nums1) total += count.get(x - lazy[b] - a) ?? 0;
      });
      result.push(total);
    }
  }
  return result;
}

module.exports = { numberOfPairs };
