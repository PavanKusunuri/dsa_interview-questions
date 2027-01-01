function removeAllRuns(s) {
  let previous;
  do {
    previous = s;
    s = s.replace(/(.)\1+/g, '');
  } while (s !== previous);
  return s;
}

module.exports = { removeAllRuns };
