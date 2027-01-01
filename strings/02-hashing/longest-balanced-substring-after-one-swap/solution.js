function longestBalancedWithSwap(s) {
  const ones = s.split('1').length - 1;
  const zeros = s.length - ones;
  const positions = new Map([[0, [0]]]);
  let balance = 0;
  let best = 0;
  for (let j = 1; j <= s.length; j++) {
    balance += s[j - 1] === '1' ? 1 : -1;
    if (positions.has(balance)) best = Math.max(best, j - positions.get(balance)[0]);
    for (const [difference, spare] of [[2, zeros], [-2, ones]]) {
      const earlier = positions.get(balance - difference);
      if (!earlier) continue;
      let low = 0;
      let high = earlier.length;
      while (low < high) {
        const mid = (low + high) >> 1;
        if (earlier[mid] < j - 2 * spare) low = mid + 1;
        else high = mid;
      }
      if (low < earlier.length) best = Math.max(best, j - earlier[low]);
    }
    if (!positions.has(balance)) positions.set(balance, []);
    positions.get(balance).push(j);
  }
  return best;
}

module.exports = { longestBalancedWithSwap };
