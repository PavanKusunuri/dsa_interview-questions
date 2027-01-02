from math import inf

def max_score(nums: list[int], x: int) -> int:
    best = [-inf, -inf]
    best[nums[0] % 2] = nums[0]
    for v in nums[1:]:
        p = v % 2
        best[p] = max(best[p], best[1 - p] - x) + v
    return max(best)
