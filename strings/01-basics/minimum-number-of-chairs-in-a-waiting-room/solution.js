function minimumChairs(s) {
  let present = 0;
  let most = 0;
  for (const c of s) {
    present += c === 'E' ? 1 : -1;
    most = Math.max(most, present);
  }
  return most;
}

module.exports = { minimumChairs };
