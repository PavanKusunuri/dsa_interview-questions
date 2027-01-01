function numberOfUniqueGoodSubsequences(binary) {
  const mod = 1000000007;
  let ends0 = 0;
  let ends1 = 0;
  for (const c of binary) {
    if (c === '1') ends1 = (ends0 + ends1 + 1) % mod;
    else ends0 = (ends0 + ends1) % mod;
  }
  return (ends0 + ends1 + (binary.includes('0') ? 1 : 0)) % mod;
}

module.exports = { numberOfUniqueGoodSubsequences };
