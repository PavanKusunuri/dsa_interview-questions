function catchMaximumAmountOfPeople(team, dist) {
  const catchers = [];
  const targets = [];
  team.forEach((v, i) => (v ? catchers : targets).push(i));
  let i = 0;
  let j = 0;
  let caught = 0;
  while (i < catchers.length && j < targets.length) {
    if (Math.abs(catchers[i] - targets[j]) <= dist) {
      caught++;
      i++;
      j++;
    } else if (targets[j] < catchers[i]) j++;
    else i++;
  }
  return caught;
}

module.exports = { catchMaximumAmountOfPeople };
