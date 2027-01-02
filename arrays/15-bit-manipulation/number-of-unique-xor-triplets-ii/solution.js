function uniqueXorTriplets(nums) {
  const values = [...new Set(nums)];
  const pairs = new Set();
  for (const a of values) for (const b of values) pairs.add(a ^ b);
  const triples = new Set();
  for (const p of pairs) for (const c of values) triples.add(p ^ c);
  return triples.size;
}

module.exports = { uniqueXorTriplets };
