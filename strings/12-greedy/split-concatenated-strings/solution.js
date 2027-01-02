function splitLoopedString(strs) {
  const reverse = (s) => [...s].reverse().join('');
  const bestWay = strs.map((s) => (s > reverse(s) ? s : reverse(s)));
  let answer = '';
  strs.forEach((s, i) => {
    const rest = [...bestWay.slice(i + 1), ...bestWay.slice(0, i)].join('');
    for (const t of [s, reverse(s)]) {
      for (let k = 0; k < t.length; k++) {
        const candidate = t.slice(k) + rest + t.slice(0, k);
        if (candidate > answer) answer = candidate;
      }
    }
  });
  return answer;
}

module.exports = { splitLoopedString };
