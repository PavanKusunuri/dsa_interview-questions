function superpalindromesInRange(left, right) {
  const low = BigInt(left);
  const high = BigInt(right);
  let count = 0;
  for (let half = 1; half < 100000; half++) {
    const s = String(half);
    const back = [...s].reverse().join('');
    for (const root of [s + back.slice(1), s + back]) {
      const square = BigInt(root) ** 2n;
      if (square < low || square > high) continue;
      const text = String(square);
      if (text === [...text].reverse().join('')) count++;
    }
  }
  return count;
}

module.exports = { superpalindromesInRange };
