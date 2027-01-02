function maximizeSquareHoleArea(n, m, hBars, vBars) {
  const span = (bars) => {
    let best = 0;
    let run = 0;
    let previous = 0;
    for (const bar of [...bars].sort((a, b) => a - b)) {
      run = bar === previous + 1 ? run + 1 : 1;
      previous = bar;
      best = Math.max(best, run);
    }
    return best + 1;
  };
  return Math.min(span(hBars), span(vBars)) ** 2;
}

module.exports = { maximizeSquareHoleArea };
