function appealSum(s) {
  const last = new Map();
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    total += (i - (last.get(s[i]) ?? -1)) * (s.length - i);
    last.set(s[i], i);
  }
  return total;
}

module.exports = { appealSum };
