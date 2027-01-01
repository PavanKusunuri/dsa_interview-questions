function predictPartyVictory(senate) {
  const n = senate.length;
  const radiant = [];
  const dire = [];
  [...senate].forEach((c, i) => (c === 'R' ? radiant : dire).push(i));
  let i = 0;
  let j = 0;
  while (i < radiant.length && j < dire.length) {
    const r = radiant[i++];
    const d = dire[j++];
    if (r < d) radiant.push(r + n);
    else dire.push(d + n);
  }
  return i < radiant.length ? 'Radiant' : 'Dire';
}

module.exports = { predictPartyVictory };
