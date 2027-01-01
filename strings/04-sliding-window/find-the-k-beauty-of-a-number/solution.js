function divisorSubstrings(num, k) {
  const s = String(num);
  let total = 0;
  for (let i = 0; i + k <= s.length; i++) {
    const part = Number(s.slice(i, i + k));
    if (part && num % part === 0) total++;
  }
  return total;
}

module.exports = { divisorSubstrings };
