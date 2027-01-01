function longestStrChain(words) {
  const best = new Map();
  let longest = 0;
  for (const word of [...words].sort((a, b) => a.length - b.length)) {
    let chain = 1;
    for (let i = 0; i < word.length; i++) {
      chain = Math.max(chain, (best.get(word.slice(0, i) + word.slice(i + 1)) ?? 0) + 1);
    }
    best.set(word, chain);
    longest = Math.max(longest, chain);
  }
  return longest;
}

module.exports = { longestStrChain };
