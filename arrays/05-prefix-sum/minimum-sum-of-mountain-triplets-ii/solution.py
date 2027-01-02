from itertools import accumulate
from math import inf

def minimum_sum(nums: list[int]) -> int:
    after = list(accumulate(reversed(nums), min))[::-1]
    before, best = nums[0], inf
    for j in range(1, len(nums) - 1):
        if before < nums[j] > after[j + 1]:
            best = min(best, before + nums[j] + after[j + 1])
        before = min(before, nums[j])
    return -1 if best == inf else best
