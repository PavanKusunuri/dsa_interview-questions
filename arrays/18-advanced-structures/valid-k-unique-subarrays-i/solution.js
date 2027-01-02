function validSubarrays(nums, k, queries) {
  const codes = new Map();
  const random = () => [(Math.random() * 2 ** 30) | 0, (Math.random() * 2 ** 30) | 0];
  const first = [0];
  const second = [0];
  for (const x of nums) {
    if (!codes.has(x)) codes.set(x, random());
    const [a, b] = codes.get(x);
    first.push(first[first.length - 1] ^ a);
    second.push(second[second.length - 1] ^ b);
  }
  const n = nums.length;
  const tree = new Array(n + 1).fill(0);
  const add = (i, change) => {
    for (i++; i <= n; i += i & -i) tree[i] += change;
  };
  const prefix = (i) => {
    let total = 0;
    for (; i > 0; i &= i - 1) total += tree[i];
    return total;
  };
  const result = new Array(queries.length).fill(false);
  const last = new Map();
  let done = 0;
  for (const i of [...queries.keys()].sort((a, b) => queries[a][1] - queries[b][1])) {
    const [left, right] = queries[i];
    for (; done <= right; done++) {
      const x = nums[done];
      if (last.has(x)) add(last.get(x), -1);
      last.set(x, done);
      add(done, 1);
    }
    result[i] =
      first[right + 1] === first[left] && second[right + 1] === second[left] && prefix(right + 1) - prefix(left) === k;
  }
  return result;
}

module.exports = { validSubarrays };
