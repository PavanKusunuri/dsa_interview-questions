function numberOfPairs(nums) {
  const odd = new Set();
  let pairs = 0;
  for (const x of nums) {
    if (odd.delete(x)) pairs++;
    else odd.add(x);
  }
  return [pairs, odd.size];
}

module.exports = { numberOfPairs };
