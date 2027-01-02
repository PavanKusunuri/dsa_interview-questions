from math import isqrt, inf

def min_operations(nums: list[int]) -> int:
    top = max(nums)
    factor = list(range(top + 1))
    for p in range(isqrt(top), 1, -1):
        factor[p * p::p] = [p] * len(range(p * p, top + 1, p))
    operations, limit = 0, inf
    for x in reversed(nums):
        if x > limit:
            x = factor[x]
            if x > limit:
                return -1
            operations += 1
        limit = x
    return operations
