function canAliceWin(a, b) {
  const lists = [a, b];
  const at = [1, 0];
  let current = a[0];
  for (let turn = 1; ; turn = 1 - turn) {
    const words = lists[turn];
    while (at[turn] < words.length && words[at[turn]] <= current) at[turn]++;
    if (at[turn] === words.length || words[at[turn]].charCodeAt(0) - current.charCodeAt(0) > 1) return turn === 1;
    current = words[at[turn]];
  }
}

module.exports = { canAliceWin };
