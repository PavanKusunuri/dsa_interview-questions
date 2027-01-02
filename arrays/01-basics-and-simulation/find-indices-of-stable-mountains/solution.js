function stableMountains(height, threshold) {
  return [...height.keys()].filter((i) => i && height[i - 1] > threshold);
}

module.exports = { stableMountains };
