function findLatestTime(s) {
  for (let total = 12 * 60 - 1; total >= 0; total--) {
    const time = `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
    if ([...s].every((p, i) => p === '?' || p === time[i])) return time;
  }
  return '';
}

module.exports = { findLatestTime };
