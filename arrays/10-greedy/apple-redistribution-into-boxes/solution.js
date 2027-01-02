function minimumBoxes(apple, capacity) {
  let left = apple.reduce((a, b) => a + b, 0);
  const sizes = [...capacity].sort((a, b) => b - a);
  for (let i = 0; i < sizes.length; i++) {
    left -= sizes[i];
    if (left <= 0) return i + 1;
  }
}

module.exports = { minimumBoxes };
