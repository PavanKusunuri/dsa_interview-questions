function getHappyString(n, k) {
  let rest = k - 1;
  if (rest >= 3 * 2 ** (n - 1)) return '';
  let result = '';
  for (let i = 0; i < n; i++) {
    const block = 2 ** (n - i - 1);
    const choices = [...'abc'].filter((c) => c !== result[result.length - 1]);
    result += choices[Math.floor(rest / block)];
    rest %= block;
  }
  return result;
}

module.exports = { getHappyString };
