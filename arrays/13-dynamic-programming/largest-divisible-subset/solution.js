function largestDivisibleSubset(nums) {
  const chains = [];
  for (const x of [...nums].sort((a, b) => a - b)) {
    let longest = [];
    for (const c of chains) if (x % c[c.length - 1] === 0 && c.length > longest.length) longest = c;
    chains.push([...longest, x]);
  }
  return chains.reduce((a, b) => (b.length > a.length ? b : a));
}

module.exports = { largestDivisibleSubset };
