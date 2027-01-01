function minimizeStringValue(s) {
  const count = new Array(26).fill(0);
  let marks = 0;
  for (const c of s) {
    if (c === '?') marks++;
    else count[c.charCodeAt(0) - 97]++;
  }
  const picks = [];
  for (let m = 0; m < marks; m++) {
    const i = count.indexOf(Math.min(...count));
    count[i]++;
    picks.push(String.fromCharCode(97 + i));
  }
  picks.sort();
  let next = 0;
  return [...s].map((c) => (c === '?' ? picks[next++] : c)).join('');
}

module.exports = { minimizeStringValue };
