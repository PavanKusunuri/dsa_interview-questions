function miceAndCheese(reward1, reward2, k) {
  const gains = reward1.map((a, i) => a - reward2[i]).sort((a, b) => b - a);
  let total = reward2.reduce((a, b) => a + b, 0);
  for (let i = 0; i < k; i++) total += gains[i];
  return total;
}

module.exports = { miceAndCheese };
