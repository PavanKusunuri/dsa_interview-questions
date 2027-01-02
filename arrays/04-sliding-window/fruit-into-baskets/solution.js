function totalFruit(fruits) {
  const count = new Map();
  let left = 0;
  let best = 0;
  for (let right = 0; right < fruits.length; right++) {
    count.set(fruits[right], (count.get(fruits[right]) ?? 0) + 1);
    while (count.size > 2) {
      const out = fruits[left++];
      count.set(out, count.get(out) - 1);
      if (!count.get(out)) count.delete(out);
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}

module.exports = { totalFruit };
