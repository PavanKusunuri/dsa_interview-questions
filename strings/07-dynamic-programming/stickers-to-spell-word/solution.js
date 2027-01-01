function minStickers(stickers, target) {
  const memo = new Map([['', 0]]);
  const solve = (need) => {
    if (memo.has(need)) return memo.get(need);
    let best = Infinity;
    for (const sticker of stickers) {
      if (!sticker.includes(need[0])) continue;
      let rest = need;
      for (const c of sticker) rest = rest.replace(c, '');
      best = Math.min(best, 1 + solve(rest));
    }
    memo.set(need, best);
    return best;
  };
  const answer = solve([...target].sort().join(''));
  return answer === Infinity ? -1 : answer;
}

module.exports = { minStickers };
