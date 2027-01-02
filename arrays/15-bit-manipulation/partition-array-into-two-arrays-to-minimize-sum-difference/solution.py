from bisect import bisect_left
from math import inf

def minimum_difference(nums: list[int]) -> int:
    n = len(nums) // 2
    total = sum(nums)

    def by_size(values):
        groups = [[0]] + [[] for _ in values]
        for i, v in enumerate(values):
            for k in range(i + 1, 0, -1):
                groups[k].extend(s + v for s in groups[k - 1])
        return groups

    left, right = by_size(nums[:n]), by_size(nums[n:])
    best = inf
    for k in range(n + 1):
        others = sorted(right[n - k])
        for a in left[k]:
            i = bisect_left(others, total / 2 - a)
            for b in others[max(0, i - 1):i + 1]:
                best = min(best, abs(total - 2 * (a + b)))
    return best
