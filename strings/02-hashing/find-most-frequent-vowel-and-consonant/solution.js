function maxFreqSum(s) {
  const count = {};
  for (const c of s) count[c] = (count[c] ?? 0) + 1;
  let vowel = 0;
  let consonant = 0;
  for (const [c, v] of Object.entries(count)) {
    if ('aeiou'.includes(c)) vowel = Math.max(vowel, v);
    else consonant = Math.max(consonant, v);
  }
  return vowel + consonant;
}

module.exports = { maxFreqSum };
