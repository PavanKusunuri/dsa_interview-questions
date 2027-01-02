function findContestMatch(n) {
  let teams = Array.from({ length: n }, (_, i) => String(i + 1));
  while (teams.length > 1) {
    teams = teams.slice(0, teams.length / 2).map((t, i) => `(${t},${teams[teams.length - 1 - i]})`);
  }
  return teams[0];
}

module.exports = { findContestMatch };
