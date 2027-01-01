function minLengthAfterRemovals(s) {
  let balance = 0;
  for (const c of s) balance += c === 'a' ? 1 : -1;
  return Math.abs(balance);
}

module.exports = { minLengthAfterRemovals };
