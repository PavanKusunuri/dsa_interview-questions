function digArtifacts(n, artifacts, dig) {
  const dug = new Set(dig.map(([r, c]) => r * n + c));
  return artifacts.filter(([r1, c1, r2, c2]) => {
    for (let r = r1; r <= r2; r++) {
      for (let c = c1; c <= c2; c++) if (!dug.has(r * n + c)) return false;
    }
    return true;
  }).length;
}

module.exports = { digArtifacts };
