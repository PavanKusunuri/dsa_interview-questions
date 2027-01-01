function longestBalancedAbc(s) {
  let best = 0;
  let run = 0;
  for (let i = 0; i < s.length; i++) {
    run = s[i] === s[i - 1] ? run + 1 : 1;
    best = Math.max(best, run);
  }
  for (const [x, y] of ['ab', 'ac', 'bc']) {
    let seen = new Map([[0, -1]]);
    let balance = 0;
    for (let i = 0; i < s.length; i++) {
      if (s[i] !== x && s[i] !== y) {
        seen = new Map([[0, i]]);
        balance = 0;
        continue;
      }
      balance += s[i] === x ? 1 : -1;
      if (seen.has(balance)) best = Math.max(best, i - seen.get(balance));
      else seen.set(balance, i);
    }
  }
  const first = new Map([['0,0', -1]]);
  const count = { a: 0, b: 0, c: 0 };
  for (let i = 0; i < s.length; i++) {
    count[s[i]]++;
    const key = `${count.a - count.b},${count.a - count.c}`;
    if (first.has(key)) best = Math.max(best, i - first.get(key));
    else first.set(key, i);
  }
  return best;
}

module.exports = { longestBalancedAbc };
