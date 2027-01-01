function beautifulSubstringsSmall(s, k) {
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    let vowels = 0;
    let consonants = 0;
    for (let j = i; j < s.length; j++) {
      if ('aeiou'.includes(s[j])) vowels++;
      else consonants++;
      if (vowels === consonants && (vowels * consonants) % k === 0) total++;
    }
  }
  return total;
}

module.exports = { beautifulSubstringsSmall };
