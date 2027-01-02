function lastVisitedIntegers(nums) {
  const seen = [];
  const result = [];
  let run = 0;
  for (const x of nums) {
    if (x === -1) {
      run++;
      result.push(run <= seen.length ? seen[seen.length - run] : -1);
    } else {
      run = 0;
      seen.push(x);
    }
  }
  return result;
}

module.exports = { lastVisitedIntegers };
