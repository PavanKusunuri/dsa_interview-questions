function maximumANDSum(nums, numSlots) {
  const memo = new Map();
  const best = (i, state) => {
    if (i === nums.length) return 0;
    if (memo.has(state)) return memo.get(state);
    let top = 0;
    for (let slot = 1, place = 1; slot <= numSlots; slot++, place *= 3) {
      if (Math.floor(state / place) % 3) top = Math.max(top, (nums[i] & slot) + best(i + 1, state - place));
    }
    memo.set(state, top);
    return top;
  };
  return best(0, 3 ** numSlots - 1);
}

module.exports = { maximumANDSum };
