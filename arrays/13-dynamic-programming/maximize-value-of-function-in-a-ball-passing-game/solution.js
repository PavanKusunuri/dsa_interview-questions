function getMaxFunctionValue(receiver, k) {
  let jump = [...receiver];
  let gained = [...receiver];
  let at = [...receiver.keys()];
  let score = [...receiver.keys()];
  while (k > 0) {
    if (k % 2) {
      score = score.map((s, i) => s + gained[at[i]]);
      at = at.map((a) => jump[a]);
    }
    gained = gained.map((g, i) => g + gained[jump[i]]);
    jump = jump.map((j) => jump[j]);
    k = Math.floor(k / 2);
  }
  return score.reduce((a, b) => Math.max(a, b));
}

module.exports = { getMaxFunctionValue };
