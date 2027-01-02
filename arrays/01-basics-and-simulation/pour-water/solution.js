function pourWater(heights, volume, k) {
  for (let unit = 0; unit < volume; unit++) {
    let spot = k;
    for (const step of [-1, 1]) {
      let i = k;
      let best = k;
      while (heights[i + step] !== undefined && heights[i + step] <= heights[i]) {
        i += step;
        if (heights[i] < heights[best]) best = i;
      }
      if (best !== k) {
        spot = best;
        break;
      }
    }
    heights[spot]++;
  }
  return heights;
}

module.exports = { pourWater };
