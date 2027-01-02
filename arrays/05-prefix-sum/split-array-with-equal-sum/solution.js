function splitArray(nums) {
  const prefix = [];
  let total = 0;
  for (const x of nums) prefix.push((total += x));
  const n = nums.length;
  for (let j = 3; j < n - 3; j++) {
    const left = new Set();
    for (let i = 1; i < j - 1; i++) if (prefix[i - 1] === prefix[j - 1] - prefix[i]) left.add(prefix[i - 1]);
    for (let k = j + 2; k < n - 1; k++) {
      const third = prefix[k - 1] - prefix[j];
      if (third === total - prefix[k] && left.has(third)) return true;
    }
  }
  return false;
}

module.exports = { splitArray };
