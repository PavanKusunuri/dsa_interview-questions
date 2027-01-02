from math import inf

def maximum_product(nums: list[int], m: int) -> int:
    low, high = inf, -inf
    best = -inf
    for i in range(m - 1, len(nums)):
        first = nums[i - m + 1]
        low, high = min(low, first), max(high, first)
        best = max(best, nums[i] * low, nums[i] * high)
    return best
