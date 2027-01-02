function shareCandies(candies, k) {
  const count = new Map();
  for (const x of candies.slice(k)) count.set(x, (count.get(x) ?? 0) + 1);
  let best = count.size;
  for (let i = k; i < candies.length; i++) {
    const back = candies[i - k];
    count.set(back, (count.get(back) ?? 0) + 1);
    count.set(candies[i], count.get(candies[i]) - 1);
    if (!count.get(candies[i])) count.delete(candies[i]);
    best = Math.max(best, count.size);
  }
  return best;
}

module.exports = { shareCandies };
