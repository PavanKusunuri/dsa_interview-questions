function subsetsWithDup(nums) {
  const sorted = [...nums].sort((a, b) => a - b);
  let result = [[]];
  let start = 0;
  sorted.forEach((x, i) => {
    const base = i && x === sorted[i - 1] ? result.slice(start) : result;
    start = result.length;
    result = result.concat(base.map((s) => [...s, x]));
  });
  return result;
}

module.exports = { subsetsWithDup };
