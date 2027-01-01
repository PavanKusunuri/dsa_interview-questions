function myAtoi(s) {
  let i = 0;
  while (s[i] === ' ') i++;
  let sign = 1;
  if (s[i] === '+' || s[i] === '-') sign = s[i++] === '-' ? -1 : 1;
  let value = 0;
  while (s[i] >= '0' && s[i] <= '9') value = value * 10 + Number(s[i++]);
  return Math.max(-(2 ** 31), Math.min(2 ** 31 - 1, sign * value));
}

module.exports = { myAtoi };
