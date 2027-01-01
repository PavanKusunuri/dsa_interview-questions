function checkRecordCount(n) {
  const mod = 1000000007;
  let state = [[1, 0, 0], [0, 0, 0]];
  for (let i = 0; i < n; i++) {
    const next = [[0, 0, 0], [0, 0, 0]];
    for (let a = 0; a < 2; a++) {
      for (let late = 0; late < 3; late++) {
        const ways = state[a][late];
        next[a][0] = (next[a][0] + ways) % mod;
        if (a === 0) next[1][0] = (next[1][0] + ways) % mod;
        if (late < 2) next[a][late + 1] = (next[a][late + 1] + ways) % mod;
      }
    }
    state = next;
  }
  return state.flat().reduce((a, b) => (a + b) % mod, 0);
}

module.exports = { checkRecordCount };
