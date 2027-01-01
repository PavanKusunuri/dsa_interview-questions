function minTimeToType(word) {
  let position = 0;
  let total = 0;
  for (const c of word) {
    const target = c.charCodeAt(0) - 97;
    const step = Math.abs(target - position);
    total += Math.min(step, 26 - step) + 1;
    position = target;
  }
  return total;
}

module.exports = { minTimeToType };
