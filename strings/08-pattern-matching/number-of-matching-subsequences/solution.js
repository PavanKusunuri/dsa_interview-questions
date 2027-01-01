function numMatchingSubseq(s, words) {
  const waiting = new Map();
  const add = (word, i) => {
    if (!waiting.has(word[i])) waiting.set(word[i], []);
    waiting.get(word[i]).push([word, i]);
  };
  for (const word of words) add(word, 0);
  let done = 0;
  for (const c of s) {
    const bucket = waiting.get(c) ?? [];
    waiting.delete(c);
    for (const [word, i] of bucket) {
      if (i + 1 === word.length) done++;
      else add(word, i + 1);
    }
  }
  return done;
}

module.exports = { numMatchingSubseq };
