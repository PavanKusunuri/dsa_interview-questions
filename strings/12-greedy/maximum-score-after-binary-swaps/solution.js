function maximumScoreAfterSwaps(nums, s) {
  const heap = [];
  const swap = (i, j) => ([heap[i], heap[j]] = [heap[j], heap[i]]);
  const push = (x) => {
    heap.push(x);
    for (let i = heap.length - 1; i > 0 && heap[(i - 1) >> 1] < heap[i]; i = (i - 1) >> 1) swap(i, (i - 1) >> 1);
  };
  const pop = () => {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      for (let i = 0; ; ) {
        let big = i;
        for (const j of [2 * i + 1, 2 * i + 2]) if (j < heap.length && heap[j] > heap[big]) big = j;
        if (big === i) break;
        swap(i, big);
        i = big;
      }
    }
    return top;
  };
  let total = 0;
  for (let i = 0; i < nums.length; i++) {
    push(nums[i]);
    if (s[i] === '1') total += pop();
  }
  return total;
}

module.exports = { maximumScoreAfterSwaps };
