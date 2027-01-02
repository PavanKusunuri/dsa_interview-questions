function chalkReplacer(chalk, k) {
  k %= chalk.reduce((a, b) => a + b, 0);
  for (let i = 0; i < chalk.length; i++) {
    if (k < chalk[i]) return i;
    k -= chalk[i];
  }
  return -1;
}

module.exports = { chalkReplacer };
