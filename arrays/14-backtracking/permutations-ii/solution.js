function permuteUnique(nums) {
  const count = new Map();
  for (const x of nums) count.set(x, (count.get(x) ?? 0) + 1);
  const result = [];
  const path = [];
  const go = () => {
    if (path.length === nums.length) result.push([...path]);
    for (const [x, left] of count) {
      if (!left) continue;
      count.set(x, left - 1);
      path.push(x);
      go();
      path.pop();
      count.set(x, left);
    }
  };
  go();
  return result;
}

module.exports = { permuteUnique };
