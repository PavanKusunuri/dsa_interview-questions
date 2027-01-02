function maxNumOfMarkedIndices(nums) {
  const s = [...nums].sort((a, b) => a - b);
  let i = 0;
  for (let j = Math.ceil(s.length / 2); j < s.length; j++) if (2 * s[i] <= s[j]) i++;
  return 2 * i;
}

module.exports = { maxNumOfMarkedIndices };
