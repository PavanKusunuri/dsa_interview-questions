function smallestUniqueSubarray(nums) {
  const n = nums.length;
  const suffixes = [...nums.keys()].sort((a, b) => nums[a] - nums[b]);
  let rank = [...nums];
  for (let step = 1; ; step *= 2) {
    const key = rank.map((r, i) => r * 200001 + (i + step < n ? rank[i + step] + 1 : 0));
    suffixes.sort((a, b) => key[a] - key[b]);
    rank = new Array(n).fill(0);
    for (let i = 1; i < n; i++) {
      rank[suffixes[i]] = rank[suffixes[i - 1]] + (key[suffixes[i]] !== key[suffixes[i - 1]] ? 1 : 0);
    }
    if (rank[suffixes[n - 1]] === n - 1) break;
  }
  const common = new Array(n + 1).fill(0);
  for (let i = 0, length = 0; i < n; i++) {
    if (!rank[i]) {
      length = 0;
      continue;
    }
    const j = suffixes[rank[i] - 1];
    while (i + length < n && j + length < n && nums[i + length] === nums[j + length]) length++;
    common[rank[i]] = length;
    length = Math.max(0, length - 1);
  }
  let best = n;
  for (let i = 0; i < n; i++) {
    const need = Math.max(common[rank[i]], common[rank[i] + 1]) + 1;
    if (need <= n - i) best = Math.min(best, need);
  }
  return best;
}

module.exports = { smallestUniqueSubarray };
