from itertools import accumulate

def subarray_sum(nums: list[int]) -> int:
    prefix = [0, *accumulate(nums)]
    return sum(prefix[i + 1] - prefix[max(0, i - x)] for i, x in enumerate(nums))
