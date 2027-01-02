function numFriendRequests(ages) {
  const count = new Array(121).fill(0);
  for (const age of ages) count[age]++;
  const prefix = [0];
  for (const c of count) prefix.push(prefix[prefix.length - 1] + c);
  let total = 0;
  for (let x = 15; x <= 120; x++) {
    const low = Math.floor(x / 2) + 8;
    total += count[x] * (prefix[x + 1] - prefix[low] - 1);
  }
  return total;
}

module.exports = { numFriendRequests };
