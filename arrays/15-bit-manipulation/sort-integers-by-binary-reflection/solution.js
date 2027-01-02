function sortByReflection(nums) {
  const mirror = (x) => parseInt([...x.toString(2)].reverse().join(''), 2);
  return [...nums].sort((a, b) => mirror(a) - mirror(b) || a - b);
}

module.exports = { sortByReflection };
