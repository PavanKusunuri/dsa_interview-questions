function maxSizeSlices(slices) {
  const picks = slices.length / 3;
  const line = (values) => {
    let twoBack = new Array(picks + 1).fill(-Infinity);
    twoBack[0] = 0;
    let oneBack = [...twoBack];
    for (const v of values) {
      const current = oneBack.map((skip, k) => (k ? Math.max(skip, twoBack[k - 1] + v) : 0));
      [twoBack, oneBack] = [oneBack, current];
    }
    return oneBack[picks];
  };
  return Math.max(line(slices.slice(1)), line(slices.slice(0, -1)));
}

module.exports = { maxSizeSlices };
