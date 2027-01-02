from math import inf

def max_subarray_sum(nums: list[int], k: int) -> int:
    lowest = [inf] * k
    lowest[k - 1] = 0
    best, total = -inf, 0
    for i, x in enumerate(nums):
        total += x
        r = i % k
        best = max(best, total - lowest[r])
        lowest[r] = min(lowest[r], total)
    return best
