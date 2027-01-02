function calculateTime(keyboard, word) {
  let total = 0;
  let at = 0;
  for (const c of word) {
    const next = keyboard.indexOf(c);
    total += Math.abs(next - at);
    at = next;
  }
  return total;
}

module.exports = { calculateTime };
