function countBadPairs(nums) {
  const seen = new Map();
  let bad = 0;
  nums.forEach((x, i) => {
    const same = seen.get(x - i) ?? 0;
    bad += i - same;
    seen.set(x - i, same + 1);
  });
  return bad;
}

module.exports = { countBadPairs };
