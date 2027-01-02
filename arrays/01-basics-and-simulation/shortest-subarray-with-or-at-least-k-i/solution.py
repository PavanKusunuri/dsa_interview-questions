from math import inf

def minimum_subarray_length(nums: list[int], k: int) -> int:
    best = inf
    for i in range(len(nums)):
        value = 0
        for j in range(i, len(nums)):
            value |= nums[j]
            if value >= k:
                best = min(best, j - i + 1)
                break
    return -1 if best == inf else best
