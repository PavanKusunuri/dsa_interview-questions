function distributeCookies(cookies, k) {
  const bags = [...cookies].sort((a, b) => b - a);
  const totals = new Array(k).fill(0);
  let best = Infinity;
  const place = (i) => {
    if (i === bags.length) {
      best = Math.max(...totals);
      return;
    }
    const tried = new Set();
    for (let child = 0; child < k; child++) {
      if (tried.has(totals[child]) || totals[child] + bags[i] >= best) continue;
      tried.add(totals[child]);
      totals[child] += bags[i];
      place(i + 1);
      totals[child] -= bags[i];
    }
  };
  place(0);
  return best;
}

module.exports = { distributeCookies };
