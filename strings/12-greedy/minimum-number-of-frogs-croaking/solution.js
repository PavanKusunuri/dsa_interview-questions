function minNumberOfFrogs(croakOfFrogs) {
  const counts = [0, 0, 0, 0, 0];
  let active = 0;
  let best = 0;
  for (const c of croakOfFrogs) {
    const stage = 'croak'.indexOf(c);
    counts[stage]++;
    if (stage === 0) best = Math.max(best, ++active);
    else if (counts[stage] > counts[stage - 1]) return -1;
    else if (stage === 4) active--;
  }
  return active === 0 ? best : -1;
}

module.exports = { minNumberOfFrogs };
