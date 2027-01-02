function addRungs(rungs, dist) {
  return rungs.reduce((total, x, i) => total + Math.floor((x - (i ? rungs[i - 1] : 0) - 1) / dist), 0);
}

module.exports = { addRungs };
