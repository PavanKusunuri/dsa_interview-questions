function minimumRounds(tasks) {
  const counts = new Map();
  for (const t of tasks) counts.set(t, (counts.get(t) ?? 0) + 1);
  let rounds = 0;
  for (const c of counts.values()) {
    if (c === 1) return -1;
    rounds += Math.ceil(c / 3);
  }
  return rounds;
}

module.exports = { minimumRounds };
