function vowelConsonantScore(s) {
  const vowels = (s.match(/[aeiou]/g) ?? []).length;
  const consonants = (s.match(/[a-z]/g) ?? []).length - vowels;
  return consonants ? Math.floor(vowels / consonants) : 0;
}

module.exports = { vowelConsonantScore };
