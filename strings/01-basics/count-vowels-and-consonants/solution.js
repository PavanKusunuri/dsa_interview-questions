function countVowelsConsonants(s) {
  const letters = (s.match(/[a-z]/gi) ?? []).length;
  const vowels = (s.match(/[aeiou]/gi) ?? []).length;
  return [vowels, letters - vowels];
}

module.exports = { countVowelsConsonants };
