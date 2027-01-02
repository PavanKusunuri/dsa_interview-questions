function zeroFilledSubarray(nums) {
  let total = 0;
  let run = 0;
  for (const x of nums) {
    run = x === 0 ? run + 1 : 0;
    total += run;
  }
  return total;
}

module.exports = { zeroFilledSubarray };
