function minJumps(arr) {
  const groups = new Map();
  arr.forEach((x, i) => {
    if (!groups.has(x)) groups.set(x, []);
    groups.get(x).push(i);
  });
  let frontier = [0];
  const seen = new Set([0]);
  for (let steps = 0; frontier.length; steps++) {
    const following = [];
    for (const i of frontier) {
      if (i === arr.length - 1) return steps;
      const next = [i - 1, i + 1, ...(groups.get(arr[i]) ?? [])];
      groups.delete(arr[i]);
      for (const j of next) {
        if (j >= 0 && j < arr.length && !seen.has(j)) {
          seen.add(j);
          following.push(j);
        }
      }
    }
    frontier = following;
  }
  return -1;
}

module.exports = { minJumps };
