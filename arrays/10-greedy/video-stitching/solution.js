function videoStitching(clips, time) {
  const reach = new Array(time).fill(0);
  for (const [start, end] of clips) if (start < time) reach[start] = Math.max(reach[start], end);
  let count = 0;
  let end = 0;
  let farthest = 0;
  for (let i = 0; i < time; i++) {
    farthest = Math.max(farthest, reach[i]);
    if (i === end) {
      if (farthest <= i) return -1;
      count++;
      end = farthest;
    }
  }
  return count;
}

module.exports = { videoStitching };
