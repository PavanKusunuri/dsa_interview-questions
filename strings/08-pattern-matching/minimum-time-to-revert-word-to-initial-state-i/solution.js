function minimumTimeToInitialState(word, k) {
  let t = 1;
  while (!word.startsWith(word.slice(t * k))) t++;
  return t;
}

module.exports = { minimumTimeToInitialState };
