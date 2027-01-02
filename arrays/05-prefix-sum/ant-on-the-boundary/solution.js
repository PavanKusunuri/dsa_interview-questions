function returnToBoundaryCount(nums) {
  let at = 0;
  let total = 0;
  for (const x of nums) {
    at += x;
    if (at === 0) total++;
  }
  return total;
}

module.exports = { returnToBoundaryCount };
