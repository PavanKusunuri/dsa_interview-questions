function maximumTripletValue(nums) {
  let best = 0;
  let high = 0;
  let difference = 0;
  for (const x of nums) {
    best = Math.max(best, difference * x);
    difference = Math.max(difference, high - x);
    high = Math.max(high, x);
  }
  return best;
}

module.exports = { maximumTripletValue };
