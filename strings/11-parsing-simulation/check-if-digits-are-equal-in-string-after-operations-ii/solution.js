function hasSameDigits(s) {
  const small = [[1, 0, 0, 0, 0], [1, 1, 0, 0, 0], [1, 2, 1, 0, 0], [1, 3, 3, 1, 0], [1, 4, 1, 4, 1]];
  const binomial = (n, k) => {
    const mod2 = (n & k) === k ? 1 : 0;
    let mod5 = 1;
    while (n && mod5) {
      mod5 = (mod5 * small[n % 5][k % 5]) % 5;
      n = Math.floor(n / 5);
      k = Math.floor(k / 5);
    }
    return (5 * mod2 + 6 * mod5) % 10;
  };
  const n = s.length - 2;
  let difference = 0;
  for (let i = 0; i <= n; i++) {
    difference = (difference + binomial(n, i) * (Number(s[i]) - Number(s[i + 1]))) % 10;
  }
  return difference === 0;
}

module.exports = { hasSameDigits };
