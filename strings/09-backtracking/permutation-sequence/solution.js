function getPermutation(n, k) {
  const digits = Array.from({ length: n }, (_, i) => String(i + 1));
  let factorial = 1;
  for (let i = 2; i < n; i++) factorial *= i;
  let rest = k - 1;
  let result = '';
  for (let size = n - 1; size >= 0; size--) {
    const index = Math.floor(rest / factorial);
    rest %= factorial;
    result += digits.splice(index, 1)[0];
    if (size) factorial /= size;
  }
  return result;
}

module.exports = { getPermutation };
