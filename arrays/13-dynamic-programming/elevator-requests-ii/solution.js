function elevatorRequests(n, start, requests) {
  const wanted = new Set(requests);
  const floors = [...new Set([...requests, start])].sort((a, b) => a - b);
  const m = floors.length;
  const total = wanted.size;
  const count = [0];
  for (const f of floors) count.push(count[count.length - 1] + (wanted.has(f) ? 1 : 0));
  const at = floors.indexOf(start);
  let left = new Array(m).fill(Infinity);
  let right = new Array(m).fill(Infinity);
  left[at] = right[at] = 0;
  for (let width = 1; width < m; width++) {
    const grownLeft = new Array(m).fill(Infinity);
    const grownRight = new Array(m).fill(Infinity);
    for (let i = Math.max(0, at - width); i <= Math.min(at, m - 1 - width); i++) {
      const j = i + width;
      let waiting = total - (count[j + 1] - count[i + 1]);
      grownLeft[i] = Math.min(
        left[i + 1] + (floors[i + 1] - floors[i]) * waiting,
        right[i + 1] + (floors[j] - floors[i]) * waiting,
      );
      waiting = total - (count[j] - count[i]);
      grownRight[i] = Math.min(
        right[i] + (floors[j] - floors[j - 1]) * waiting,
        left[i] + (floors[j] - floors[i]) * waiting,
      );
    }
    left = grownLeft;
    right = grownRight;
  }
  return Math.min(left[0], right[0]);
}

module.exports = { elevatorRequests };
