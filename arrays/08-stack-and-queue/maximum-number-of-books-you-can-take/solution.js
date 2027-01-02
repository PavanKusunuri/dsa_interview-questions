function maximumBooks(books) {
  const staircase = (top, length) => {
    const steps = Math.min(length, top);
    return ((2 * top - steps + 1) * steps) / 2;
  };
  const stack = [];
  const best = new Array(books.length);
  books.forEach((x, i) => {
    while (stack.length && books[stack[stack.length - 1]] - stack[stack.length - 1] >= x - i) stack.pop();
    const j = stack.length ? stack[stack.length - 1] : -1;
    best[i] = (j < 0 ? 0 : best[j]) + staircase(x, i - j);
    stack.push(i);
  });
  return best.reduce((a, b) => Math.max(a, b));
}

module.exports = { maximumBooks };
