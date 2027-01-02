from bisect import bisect_left, insort
from math import inf

def min_absolute_difference(nums: list[int], x: int) -> int:
    seen, best = [], inf
    for i in range(x, len(nums)):
        insort(seen, nums[i - x])
        j = bisect_left(seen, nums[i])
        for other in seen[max(0, j - 1):j + 1]:
            best = min(best, abs(other - nums[i]))
    return best
