function maximumRequests(n, requests) {
  const balance = new Array(n).fill(0);
  let best = 0;
  const visit = (i, taken) => {
    if (taken + requests.length - i <= best) return;
    if (i === requests.length) {
      if (balance.every((b) => b === 0)) best = taken;
      return;
    }
    const [a, b] = requests[i];
    balance[a]--;
    balance[b]++;
    visit(i + 1, taken + 1);
    balance[a]++;
    balance[b]--;
    visit(i + 1, taken);
  };
  visit(0, 0);
  return best;
}

module.exports = { maximumRequests };
