function matchPlayersAndTrainers(players, trainers) {
  const p = [...players].sort((a, b) => a - b);
  let matched = 0;
  for (const capacity of [...trainers].sort((a, b) => a - b)) {
    if (matched < p.length && p[matched] <= capacity) matched++;
  }
  return matched;
}

module.exports = { matchPlayersAndTrainers };
