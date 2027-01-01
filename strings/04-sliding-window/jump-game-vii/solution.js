function canReach(s, minJump, maxJump) {
  const reach = new Array(s.length).fill(false);
  reach[0] = true;
  let window = 0;
  for (let i = 1; i < s.length; i++) {
    if (i >= minJump && reach[i - minJump]) window++;
    if (i > maxJump && reach[i - maxJump - 1]) window--;
    reach[i] = s[i] === '0' && window > 0;
  }
  return reach[s.length - 1];
}

module.exports = { canReach };
