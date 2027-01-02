from bisect import bisect_left, insort
from math import inf

def maximum_triplet_value(nums):
    n = len(nums)
    after = [0] * (n + 1)
    for i in range(n - 1, -1, -1):
        after[i] = max(after[i + 1], nums[i])
    seen = []
    best = -inf
    for j, x in enumerate(nums):
        i = bisect_left(seen, x)
        if i and after[j + 1] > x:
            best = max(best, seen[i - 1] - x + after[j + 1])
        insort(seen, x)
    return best
