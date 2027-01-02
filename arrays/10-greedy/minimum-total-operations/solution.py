from itertools import pairwise

def min_operations(nums):
    return sum(a != b for a, b in pairwise(nums))
