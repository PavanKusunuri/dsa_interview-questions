function minTime(skill, mana) {
  const prefix = [0];
  for (const s of skill) prefix.push(prefix[prefix.length - 1] + s);
  let start = 0;
  for (let j = 1; j < mana.length; j++) {
    let delay = 0;
    for (let i = 0; i < skill.length; i++) delay = Math.max(delay, mana[j - 1] * prefix[i + 1] - mana[j] * prefix[i]);
    start += delay;
  }
  return start + mana[mana.length - 1] * prefix[skill.length];
}

module.exports = { minTime };
