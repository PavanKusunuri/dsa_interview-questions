function countHomogenous(s) {
  let total = 0;
  let run = 0;
  for (let i = 0; i < s.length; i++) {
    run = s[i] === s[i - 1] ? run + 1 : 1;
    total = (total + run) % 1000000007;
  }
  return total;
}

module.exports = { countHomogenous };
