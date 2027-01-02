function assignElements(groups, elements) {
  const top = groups.reduce((a, b) => Math.max(a, b));
  const owner = new Array(top + 1).fill(-1);
  const done = new Set();
  elements.forEach((e, i) => {
    if (done.has(e) || e > top) return;
    done.add(e);
    for (let m = e; m <= top; m += e) if (owner[m] < 0) owner[m] = i;
  });
  return groups.map((g) => owner[g]);
}

module.exports = { assignElements };
