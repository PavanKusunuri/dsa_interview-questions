function countOfSubstringsSmall(word, k) {
  let total = 0;
  for (let i = 0; i < word.length; i++) {
    const vowels = new Set();
    let consonants = 0;
    for (let j = i; j < word.length && consonants <= k; j++) {
      if ('aeiou'.includes(word[j])) vowels.add(word[j]);
      else consonants++;
      if (consonants === k && vowels.size === 5) total++;
    }
  }
  return total;
}

module.exports = { countOfSubstringsSmall };
