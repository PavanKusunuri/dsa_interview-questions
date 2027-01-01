function minOperationsToA(s) {
  let most = 0;
  for (const c of s) if (c !== 'a') most = Math.max(most, 26 - (c.charCodeAt(0) - 97));
  return most;
}

module.exports = { minOperationsToA };
