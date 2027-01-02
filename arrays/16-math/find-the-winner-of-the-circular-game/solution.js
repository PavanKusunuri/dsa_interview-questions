function findTheWinner(n, k) {
  let winner = 0;
  for (let size = 2; size <= n; size++) winner = (winner + k) % size;
  return winner + 1;
}

module.exports = { findTheWinner };
