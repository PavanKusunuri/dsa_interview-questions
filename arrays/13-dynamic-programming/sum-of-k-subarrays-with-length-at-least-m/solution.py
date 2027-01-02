from itertools import accumulate
from math import inf

def max_sum(nums: list[int], k: int, m: int) -> int:
    n = len(nums)
    prefix = [0, *accumulate(nums)]
    best = [0] * (n + 1)
    for used in range(1, k + 1):
        grown = [-inf] * (n + 1)
        start = open_end = -inf
        for i in range(used * m, n + 1):
            start = max(start, best[i - m] - prefix[i - m])
            open_end = max(prefix[i] + start, open_end + nums[i - 1])
            grown[i] = max(grown[i - 1], open_end)
        best = grown
    return best[n]
