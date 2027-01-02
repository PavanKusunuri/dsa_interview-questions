function beautifulArray(n) {
  let result = [1];
  while (result.length < n) {
    const odd = result.map((x) => 2 * x - 1).filter((x) => x <= n);
    const even = result.map((x) => 2 * x).filter((x) => x <= n);
    result = odd.concat(even);
  }
  return result;
}

module.exports = { beautifulArray };
