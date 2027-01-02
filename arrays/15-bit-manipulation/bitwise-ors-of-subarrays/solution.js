function subarrayBitwiseORs(arr) {
  const seen = new Set();
  let ending = new Set();
  for (const x of arr) {
    const next = new Set([x]);
    for (const v of ending) next.add(v | x);
    for (const v of next) seen.add(v);
    ending = next;
  }
  return seen.size;
}

module.exports = { subarrayBitwiseORs };
