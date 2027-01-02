from math import inf

def maximum_sum_score(nums):
    total = sum(nums)
    prefix = 0
    best = -inf
    for x in nums:
        suffix = total - prefix
        prefix += x
        best = max(best, prefix, suffix)
    return best
