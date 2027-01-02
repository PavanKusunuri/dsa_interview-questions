function maxAlternatingSum(nums) {
  let added = 0;
  let subtracted = 0;
  for (const x of nums) {
    [added, subtracted] = [Math.max(added, subtracted + x), Math.max(subtracted, added - x)];
  }
  return added;
}

module.exports = { maxAlternatingSum };
