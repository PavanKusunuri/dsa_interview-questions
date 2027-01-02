from itertools import accumulate

def max_absolute_sum(nums: list[int]) -> int:
    prefix = [0, *accumulate(nums)]
    return max(prefix) - min(prefix)
