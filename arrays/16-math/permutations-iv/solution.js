function permute(n, k) {
  const factorial = [1n];
  for (let i = 1; i <= n; i++) factorial.push(factorial[i - 1] * BigInt(i));
  const left = Array.from({ length: n }, (_, i) => i + 1);
  const result = [];
  let rank = BigInt(k);
  for (let position = 0; position < n; position++) {
    let placed = false;
    const odds = left.filter((v) => v % 2).length;
    for (let i = 0; i < left.length && !placed; i++) {
      const x = left[i];
      if (result.length && x % 2 === result[result.length - 1] % 2) continue;
      const odd = odds - (x % 2);
      const even = n - position - 1 - odd;
      const difference = x % 2 ? even - odd : odd - even;
      const ways = difference === 0 || difference === 1 ? factorial[odd] * factorial[even] : 0n;
      if (rank <= ways) {
        result.push(x);
        left.splice(i, 1);
        placed = true;
      } else rank -= ways;
    }
    if (!placed) return [];
  }
  return result;
}

module.exports = { permute };
