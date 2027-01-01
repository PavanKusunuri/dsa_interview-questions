function minInsertionsBalance(s) {
  let inserted = 0;
  let need = 0;
  for (const c of s) {
    if (c === '(') {
      if (need % 2) {
        inserted++;
        need--;
      }
      need += 2;
    } else if (--need < 0) {
      inserted++;
      need = 1;
    }
  }
  return inserted + need;
}

module.exports = { minInsertionsBalance };
