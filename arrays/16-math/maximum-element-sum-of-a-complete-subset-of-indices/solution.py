from math import isqrt

def maximum_sum(nums: list[int]) -> int:
    n = len(nums)
    return max(sum(nums[k * j * j - 1] for j in range(1, isqrt(n // k) + 1)) for k in range(1, n + 1))
