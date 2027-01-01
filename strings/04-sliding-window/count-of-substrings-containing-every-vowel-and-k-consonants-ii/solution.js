function countOfSubstrings(word, k) {
  const atLeast = (needed) => {
    const count = { a: 0, e: 0, i: 0, o: 0, u: 0 };
    let present = 0;
    let consonants = 0;
    let left = 0;
    let total = 0;
    for (const c of word) {
      if (c in count) {
        if (count[c]++ === 0) present++;
      } else consonants++;
      while (present === 5 && consonants >= needed) {
        const out = word[left++];
        if (out in count) {
          if (--count[out] === 0) present--;
        } else consonants--;
      }
      total += left;
    }
    return total;
  };
  return atLeast(k) - atLeast(k + 1);
}

module.exports = { countOfSubstrings };
