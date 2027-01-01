function sortVowels(s) {
  const isVowel = (c) => 'aeiouAEIOU'.includes(c);
  const vowels = [...s].filter(isVowel).sort();
  let i = 0;
  return [...s].map((c) => (isVowel(c) ? vowels[i++] : c)).join('');
}

module.exports = { sortVowels };
