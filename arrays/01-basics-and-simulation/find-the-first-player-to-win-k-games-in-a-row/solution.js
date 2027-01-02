function findWinningPlayer(skills, k) {
  let winner = 0;
  let streak = 0;
  for (let i = 1; i < skills.length && streak < k; i++) {
    if (skills[i] > skills[winner]) {
      winner = i;
      streak = 1;
    } else streak++;
  }
  return winner;
}

module.exports = { findWinningPlayer };
