function sumCounts(nums) {
  const n = nums.length;
  const first = new Array(n + 2).fill(0);
  const second = new Array(n + 2).fill(0);
  const add = (tree, i, value) => {
    for (; i <= n; i += i & -i) tree[i] += value;
  };
  const prefix = (i) => {
    let a = 0;
    let b = 0;
    for (let j = i; j > 0; j &= j - 1) {
      a += first[j];
      b += second[j];
    }
    return a * i - b;
  };
  const last = new Map();
  let total = 0;
  let answer = 0;
  nums.forEach((x, index) => {
    const right = index + 1;
    const left = (last.get(x) ?? 0) + 1;
    total = (total + 2 * (prefix(right) - prefix(left - 1)) + right - left + 1) % 1000000007;
    add(first, left, 1);
    add(first, right + 1, -1);
    add(second, left, left - 1);
    add(second, right + 1, -right);
    last.set(x, right);
    answer = (answer + total) % 1000000007;
  });
  return answer;
}

module.exports = { sumCounts };
