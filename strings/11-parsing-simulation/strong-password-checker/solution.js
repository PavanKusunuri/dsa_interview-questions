function strongPasswordChecker(password) {
  const n = password.length;
  const missing = [/[a-z]/, /[A-Z]/, /\d/].filter((p) => !p.test(password)).length;
  const runs = (password.match(/(.)\1{2,}/g) ?? []).map((run) => run.length);
  if (n < 6) return Math.max(missing, 6 - n);
  let replacements = runs.reduce((sum, length) => sum + Math.floor(length / 3), 0);
  if (n <= 20) return Math.max(missing, replacements);

  const remove = n - 20;
  let left = remove;
  for (const remainder of [0, 1]) {
    for (let k = 0; k < runs.length; k++) {
      if (left >= remainder + 1 && runs[k] >= 3 && runs[k] % 3 === remainder) {
        runs[k] -= remainder + 1;
        replacements--;
        left -= remainder + 1;
      }
    }
  }
  replacements -= Math.min(replacements, Math.floor(left / 3));
  return remove + Math.max(missing, replacements);
}

module.exports = { strongPasswordChecker };
