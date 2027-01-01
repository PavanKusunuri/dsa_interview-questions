function splitString(s) {
  const check = (start, previous) => {
    if (start === s.length) return true;
    for (let end = start + 1; end <= s.length; end++) {
      if (BigInt(s.slice(start, end)) === previous - 1n && check(end, previous - 1n)) return true;
    }
    return false;
  };
  for (let i = 1; i < s.length; i++) {
    if (check(i, BigInt(s.slice(0, i)))) return true;
  }
  return false;
}

module.exports = { splitString };
