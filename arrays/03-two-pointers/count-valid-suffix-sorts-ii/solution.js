function countSuffix(nums, target) {
  const n = nums.length;
  const joined = [...nums, 0, ...target];
  const z = new Array(joined.length).fill(0);
  for (let i = 1, left = 0, right = 0; i < joined.length; i++) {
    let length = i < right ? Math.min(right - i, z[i - left]) : 0;
    while (i + length < joined.length && joined[length] === joined[i + length]) length++;
    z[i] = length;
    if (i + length > right) {
      left = i;
      right = i + length;
    }
  }
  const difference = new Map();
  let wrong = 0;
  const change = (value, step) => {
    const before = difference.get(value) ?? 0;
    difference.set(value, before + step);
    wrong += (before + step !== 0) - (before !== 0);
  };
  for (const x of nums) change(x, -1);
  const result = [];
  let run = 0;
  target.forEach((x, e) => {
    change(x, 1);
    if (e && target[e - 1] < x) run = e;
    const k = e - n + 1;
    if (k < 0) return;
    if (k) change(target[k - 1], -1);
    if (wrong) result.push(0);
    else result.push(Math.max(0, Math.min(z[n + 1 + k], n - 1) - Math.max(0, run - k) + 1));
  });
  return result;
}

module.exports = { countSuffix };
