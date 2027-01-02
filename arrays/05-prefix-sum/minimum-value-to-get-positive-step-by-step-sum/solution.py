from itertools import accumulate

def min_start_value(nums: list[int]) -> int:
    return 1 - min(0, min(accumulate(nums)))
