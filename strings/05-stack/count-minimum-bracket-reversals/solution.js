function minReversals(s) {
  if (s.length % 2) return -1;
  let opens = 0;
  let closes = 0;
  for (const c of s) {
    if (c === '{') opens++;
    else if (opens) opens--;
    else closes++;
  }
  return Math.ceil(opens / 2) + Math.ceil(closes / 2);
}

module.exports = { minReversals };
