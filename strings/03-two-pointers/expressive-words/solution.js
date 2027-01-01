function expressiveWords(s, words) {
  const runs = (text) => text.match(/(.)\1*/g) ?? [];
  const target = runs(s);
  return words.filter((word) => {
    const source = runs(word);
    return (
      source.length === target.length &&
      source.every((run, i) => {
        const goal = target[i];
        if (run[0] !== goal[0]) return false;
        return run.length === goal.length || (goal.length >= 3 && goal.length > run.length);
      })
    );
  }).length;
}

module.exports = { expressiveWords };
