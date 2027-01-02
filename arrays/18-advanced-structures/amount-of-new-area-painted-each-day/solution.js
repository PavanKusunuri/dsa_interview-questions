function amountPainted(paint) {
  const jump = new Map();
  return paint.map(([start, end]) => {
    let x = start;
    let fresh = 0;
    while (x < end) {
      let following = jump.get(x);
      if (following === undefined) {
        following = x + 1;
        jump.set(x, end);
        fresh++;
      } else jump.set(x, Math.max(following, end));
      x = following;
    }
    return fresh;
  });
}

module.exports = { amountPainted };
