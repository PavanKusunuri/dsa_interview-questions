function rankTeams(votes) {
  const size = votes[0].length;
  const tally = new Map([...votes[0]].map((t) => [t, new Array(size).fill(0)]));
  for (const vote of votes) [...vote].forEach((team, i) => tally.get(team)[i]++);
  return [...tally.keys()]
    .sort((a, b) => {
      for (let i = 0; i < size; i++) {
        const diff = tally.get(b)[i] - tally.get(a)[i];
        if (diff) return diff;
      }
      return a < b ? -1 : 1;
    })
    .join('');
}

module.exports = { rankTeams };
