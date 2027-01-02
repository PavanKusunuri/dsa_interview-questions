from itertools import pairwise

def smallest_unique_subarray(nums: list[int]) -> int:
    n = len(nums)
    suffixes = sorted(range(n), key=nums.__getitem__)
    rank = nums[:]
    step = 1
    while True:
        key = [rank[i] * 200001 + (rank[i + step] + 1 if i + step < n else 0) for i in range(n)]
        suffixes.sort(key=key.__getitem__)
        rank = [0] * n
        for a, b in pairwise(suffixes):
            rank[b] = rank[a] + (key[a] != key[b])
        if rank[suffixes[-1]] == n - 1:
            break
        step *= 2
    common = [0] * (n + 1)
    length = 0
    for i in range(n):
        if not rank[i]:
            length = 0
            continue
        j = suffixes[rank[i] - 1]
        while i + length < n and j + length < n and nums[i + length] == nums[j + length]:
            length += 1
        common[rank[i]] = length
        length = max(0, length - 1)
    best = n
    for i in range(n):
        need = max(common[rank[i]], common[rank[i] + 1]) + 1
        if need <= n - i:
            best = min(best, need)
    return best
