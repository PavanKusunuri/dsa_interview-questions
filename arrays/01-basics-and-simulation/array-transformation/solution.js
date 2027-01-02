function transformArray(arr) {
  for (;;) {
    let changed = false;
    const following = arr.map((b, i) => {
      if (!i || i === arr.length - 1) return b;
      const a = arr[i - 1];
      const c = arr[i + 1];
      const step = b < a && b < c ? 1 : b > a && b > c ? -1 : 0;
      if (step) changed = true;
      return b + step;
    });
    if (!changed) return arr;
    arr = following;
  }
}

module.exports = { transformArray };
