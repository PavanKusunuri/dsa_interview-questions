from math import inf

def max_subarray_sum_circular(nums: list[int]) -> int:
    high = low = 0
    best, worst = -inf, inf
    for x in nums:
        high = max(high + x, x)
        best = max(best, high)
        low = min(low + x, x)
        worst = min(worst, low)
    return max(best, sum(nums) - worst) if best > 0 else best
