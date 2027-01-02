function minMoves(balance) {
  if (balance.reduce((a, b) => a + b, 0) < 0) return -1;
  const n = balance.length;
  let low = 0;
  for (let i = 1; i < n; i++) if (balance[i] < balance[low]) low = i;
  let need = Math.max(0, -balance[low]);
  let moves = 0;
  for (let distance = 1; need; distance++) {
    const a = (((low - distance) % n) + n) % n;
    const b = (low + distance) % n;
    const take = Math.min(need, balance[a] + (b !== a ? balance[b] : 0));
    need -= take;
    moves += take * distance;
  }
  return moves;
}

module.exports = { minMoves };
