function findSmallestRegion(regions, region1, region2) {
  const parent = new Map();
  for (const [outer, ...inner] of regions) for (const child of inner) parent.set(child, outer);
  const chain = new Set([region1]);
  while (parent.has(region1)) {
    region1 = parent.get(region1);
    chain.add(region1);
  }
  while (!chain.has(region2)) region2 = parent.get(region2);
  return region2;
}

module.exports = { findSmallestRegion };
