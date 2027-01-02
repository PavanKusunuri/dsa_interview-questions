function averageHeightOfBuildings(buildings) {
  const events = new Map();
  const add = (x, height, step) => {
    const [h, c] = events.get(x) ?? [0, 0];
    events.set(x, [h + height, c + step]);
  };
  for (const [start, end, height] of buildings) {
    add(start, height, 1);
    add(end, -height, -1);
  }
  const result = [];
  let total = 0;
  let count = 0;
  let previous = 0;
  for (const x of [...events.keys()].sort((a, b) => a - b)) {
    if (count) {
      const average = Math.floor(total / count);
      const last = result[result.length - 1];
      if (last && last[1] === previous && last[2] === average) last[1] = x;
      else result.push([previous, x, average]);
    }
    total += events.get(x)[0];
    count += events.get(x)[1];
    previous = x;
  }
  return result;
}

module.exports = { averageHeightOfBuildings };
