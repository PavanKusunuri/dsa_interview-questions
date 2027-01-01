function wordSquares(words) {
  const size = words[0].length;
  const prefixes = new Map();
  for (const word of words) {
    for (let i = 0; i < size; i++) {
      const prefix = word.slice(0, i);
      if (!prefixes.has(prefix)) prefixes.set(prefix, []);
      prefixes.get(prefix).push(word);
    }
  }
  const result = [];
  const square = [];
  const backtrack = () => {
    const row = square.length;
    if (row === size) {
      result.push([...square]);
      return;
    }
    for (const word of prefixes.get(square.map((w) => w[row]).join('')) ?? []) {
      square.push(word);
      backtrack();
      square.pop();
    }
  };
  backtrack();
  return result;
}

module.exports = { wordSquares };
