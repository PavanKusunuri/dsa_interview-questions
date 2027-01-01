function secondsToRemoveOccurrences(s) {
  let zeros = 0;
  let seconds = 0;
  for (const c of s) {
    if (c === '0') zeros++;
    else if (zeros) seconds = Math.max(seconds + 1, zeros);
  }
  return seconds;
}

module.exports = { secondsToRemoveOccurrences };
