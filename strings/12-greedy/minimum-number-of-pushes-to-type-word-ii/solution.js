function minimumPushes(word) {
  const count = new Array(26).fill(0);
  for (const c of word) count[c.charCodeAt(0) - 97]++;
  return count.sort((a, b) => b - a).reduce((t, f, i) => t + f * (Math.floor(i / 8) + 1), 0);
}

module.exports = { minimumPushes };
