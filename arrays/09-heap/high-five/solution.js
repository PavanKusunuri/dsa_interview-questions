function highFive(items) {
  const scores = new Map();
  for (const [student, score] of items) {
    if (!scores.has(student)) scores.set(student, []);
    scores.get(student).push(score);
  }
  return [...scores.keys()]
    .sort((a, b) => a - b)
    .map((student) => {
      const top = scores.get(student).sort((a, b) => b - a).slice(0, 5);
      return [student, Math.floor(top.reduce((a, b) => a + b, 0) / 5)];
    });
}

module.exports = { highFive };
