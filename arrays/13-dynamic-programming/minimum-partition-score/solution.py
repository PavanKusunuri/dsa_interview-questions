from itertools import accumulate
from math import inf

def min_partition_score(nums: list[int], k: int) -> int:
    n = len(nums)
    prefix = [0, *accumulate(nums)]
    best = [s * (s + 1) // 2 for s in prefix]
    cut = [0] * (n + 1)
    for parts in range(2, k + 1):
        grown, chosen = [inf] * (n + 1), [0] * (n + 1)
        upper = n - 1
        for i in range(n, parts - 1, -1):
            total = prefix[i]
            for j in range(max(parts - 1, cut[i]), min(i - 1, upper) + 1):
                s = total - prefix[j]
                cost = best[j] + s * (s + 1) // 2
                if cost < grown[i]:
                    grown[i], chosen[i] = cost, j
            upper = chosen[i]
        best, cut = grown, chosen
    return best[n]
