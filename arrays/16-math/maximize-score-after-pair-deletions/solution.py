from itertools import pairwise

def max_score(nums):
    total = sum(nums)
    if len(nums) % 2:
        return total - min(nums)
    return total - min(a + b for a, b in pairwise(nums))
