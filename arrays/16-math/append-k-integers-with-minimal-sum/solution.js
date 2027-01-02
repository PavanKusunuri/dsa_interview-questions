function minimalKSum(nums, k) {
  // halve the even factor first so no intermediate product loses precision
  const series = (after, count) => {
    const ends = 2 * after + count + 1;
    return count % 2 ? count * (ends / 2) : (count / 2) * ends;
  };
  let total = 0;
  let previous = 0;
  for (const x of [...new Set(nums)].sort((a, b) => a - b)) {
    const take = Math.min(k, x - previous - 1);
    total += series(previous, take);
    k -= take;
    previous = x;
    if (!k) return total;
  }
  return total + series(previous, k);
}

module.exports = { minimalKSum };
