function kidsWithCandies(candies, extraCandies) {
  const top = Math.max(...candies);
  return candies.map((c) => c + extraCandies >= top);
}

module.exports = { kidsWithCandies };
