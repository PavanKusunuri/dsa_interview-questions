function minAddToMakeValid(s) {
  let opens = 0;
  let closes = 0;
  for (const c of s) {
    if (c === '(') opens++;
    else if (opens) opens--;
    else closes++;
  }
  return opens + closes;
}

module.exports = { minAddToMakeValid };
