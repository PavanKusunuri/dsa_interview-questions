function maxVowels(s, k) {
  const isVowel = (c) => ('aeiou'.includes(c) ? 1 : 0);
  let count = 0;
  let best = 0;
  for (let i = 0; i < s.length; i++) {
    count += isVowel(s[i]);
    if (i >= k) count -= isVowel(s[i - k]);
    best = Math.max(best, count);
  }
  return best;
}

module.exports = { maxVowels };
