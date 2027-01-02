function divideArray(nums, k) {
  const s = [...nums].sort((a, b) => a - b);
  const groups = [];
  for (let i = 0; i < s.length; i += 3) {
    if (s[i + 2] - s[i] > k) return [];
    groups.push(s.slice(i, i + 3));
  }
  return groups;
}

module.exports = { divideArray };
