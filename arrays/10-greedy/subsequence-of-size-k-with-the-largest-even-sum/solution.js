function largestEvenSum(nums, k) {
  const a = [...nums].sort((x, y) => y - x);
  const chosen = a.slice(0, k);
  const rest = a.slice(k);
  const total = chosen.reduce((x, y) => x + y, 0);
  if (total % 2 === 0) return total;
  let best = -1;
  for (const parity of [0, 1]) {
    const out = [...chosen].reverse().find((x) => x % 2 === parity);
    const incoming = rest.find((x) => x % 2 !== parity);
    if (out !== undefined && incoming !== undefined) best = Math.max(best, total - out + incoming);
  }
  return best;
}

module.exports = { largestEvenSum };
