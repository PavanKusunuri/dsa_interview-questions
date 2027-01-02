function rotateTheBox(boxGrid) {
  for (const row of boxGrid) {
    let free = row.length - 1;
    for (let c = row.length - 1; c >= 0; c--) {
      if (row[c] === '*') free = c - 1;
      else if (row[c] === '#') {
        row[c] = '.';
        row[free--] = '#';
      }
    }
  }
  const bottomUp = [...boxGrid].reverse();
  return boxGrid[0].map((_, c) => bottomUp.map((row) => row[c]));
}

module.exports = { rotateTheBox };
