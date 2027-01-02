function findRotation(mat, target) {
  const key = JSON.stringify(target);
  for (let turn = 0; turn < 4; turn++) {
    if (JSON.stringify(mat) === key) return true;
    const bottomUp = [...mat].reverse();
    mat = mat[0].map((_, c) => bottomUp.map((row) => row[c]));
  }
  return false;
}

module.exports = { findRotation };
