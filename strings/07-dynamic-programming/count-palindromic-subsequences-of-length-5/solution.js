function countPalindromesOfLengthFive(s) {
  const mod = 1000000007;
  const digits = [...s].map(Number);
  const rightOne = new Array(10).fill(0);
  const rightTwo = Array.from({ length: 10 }, () => new Array(10).fill(0));
  for (let i = digits.length - 1; i >= 0; i--) {
    const d = digits[i];
    for (let y = 0; y < 10; y++) rightTwo[d][y] += rightOne[y];
    rightOne[d]++;
  }
  const leftOne = new Array(10).fill(0);
  const leftTwo = Array.from({ length: 10 }, () => new Array(10).fill(0));
  let total = 0;
  for (const d of digits) {
    rightOne[d]--;
    for (let y = 0; y < 10; y++) rightTwo[d][y] -= rightOne[y];
    let here = 0;
    for (let a = 0; a < 10; a++) {
      for (let b = 0; b < 10; b++) here += leftTwo[a][b] * rightTwo[b][a];
    }
    total = (total + here) % mod;
    for (let a = 0; a < 10; a++) leftTwo[a][d] += leftOne[a];
    leftOne[d]++;
  }
  return total;
}

module.exports = { countPalindromesOfLengthFive };
