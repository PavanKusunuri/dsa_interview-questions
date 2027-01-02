function minimumGroups(words) {
  const smallestRotation = (s) => {
    const n = s.length;
    let i = 0;
    let j = 1;
    let k = 0;
    while (i < n && j < n && k < n) {
      const a = s[(i + k) % n];
      const b = s[(j + k) % n];
      if (a === b) {
        k++;
        continue;
      }
      if (a > b) i += k + 1;
      else j += k + 1;
      if (i === j) j++;
      k = 0;
    }
    const start = Math.min(i, j);
    return s.slice(start) + s.slice(0, start);
  };
  const keys = words.map((word) => {
    const halves = ['', ''];
    for (let i = 0; i < word.length; i++) halves[i % 2] += word[i];
    return `${smallestRotation(halves[0])} ${smallestRotation(halves[1])}`;
  });
  return new Set(keys).size;
}

module.exports = { minimumGroups };
