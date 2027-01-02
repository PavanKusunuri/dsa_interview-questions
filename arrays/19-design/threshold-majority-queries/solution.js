function subarrayMajority(nums, queries) {
  const size = Math.max(1, Math.floor(nums.length / (Math.floor(Math.sqrt(queries.length)) + 1)));
  const order = [...queries.keys()].sort(
    (a, b) => Math.floor(queries[a][0] / size) - Math.floor(queries[b][0] / size) || queries[a][1] - queries[b][1],
  );
  const result = new Array(queries.length).fill(-1);
  let block = -1;
  let edge = 0;
  let at = 0;
  let count = new Map();
  let bestCount = 0;
  let bestValue = 0;
  for (const i of order) {
    const [left, right, threshold] = queries[i];
    if (Math.floor(left / size) !== block) {
      block = Math.floor(left / size);
      edge = (block + 1) * size - 1;
      at = edge;
      count = new Map();
      bestCount = 0;
    }
    while (at < right) {
      const v = nums[++at];
      const c = (count.get(v) ?? 0) + 1;
      count.set(v, c);
      if (c > bestCount || (c === bestCount && v < bestValue)) [bestCount, bestValue] = [c, v];
    }
    const extra = new Map();
    let top = bestCount;
    let value = bestValue;
    for (let j = left; j <= Math.min(right, edge); j++) {
      const v = nums[j];
      extra.set(v, (extra.get(v) ?? 0) + 1);
      const c = (count.get(v) ?? 0) + extra.get(v);
      if (c > top || (c === top && v < value)) [top, value] = [c, v];
    }
    if (top >= threshold) result[i] = value;
  }
  return result;
}

module.exports = { subarrayMajority };
