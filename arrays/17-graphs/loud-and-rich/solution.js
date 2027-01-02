function loudAndRich(richer, quiet) {
  const above = quiet.map(() => []);
  for (const [a, b] of richer) above[b].push(a);
  const answer = new Array(quiet.length).fill(-1);
  const best = (x) => {
    if (answer[x] >= 0) return answer[x];
    let pick = x;
    for (const y of above[x]) {
      const other = best(y);
      if (quiet[other] < quiet[pick]) pick = other;
    }
    return (answer[x] = pick);
  };
  return quiet.map((_, x) => best(x));
}

module.exports = { loudAndRich };
