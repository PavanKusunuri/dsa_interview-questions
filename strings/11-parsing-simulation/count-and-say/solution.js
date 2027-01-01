function countAndSay(n) {
  let term = '1';
  for (let i = 1; i < n; i++) {
    term = term.replace(/(\d)\1*/g, (run, digit) => `${run.length}${digit}`);
  }
  return term;
}

module.exports = { countAndSay };
