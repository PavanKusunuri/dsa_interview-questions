from itertools import accumulate

def minimum_sum_subarray(nums: list[int], l: int, r: int) -> int:
    prefix = [0, *accumulate(nums)]
    sums = [
        prefix[i + size] - prefix[i]
        for size in range(l, r + 1)
        for i in range(len(nums) - size + 1)
    ]
    return min((s for s in sums if s > 0), default=-1)
