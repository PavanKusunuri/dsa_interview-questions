function bestTeamScore(scores, ages) {
  const players = scores.map((s, i) => [ages[i], s]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const best = [];
  players.forEach(([, score], i) => {
    let previous = 0;
    for (let j = 0; j < i; j++) if (players[j][1] <= score) previous = Math.max(previous, best[j]);
    best.push(previous + score);
  });
  return Math.max(...best);
}

module.exports = { bestTeamScore };
