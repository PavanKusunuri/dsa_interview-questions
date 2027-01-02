from itertools import pairwise

def reduction_operations(nums: list[int]) -> int:
    s = sorted(nums)
    levels = total = 0
    for a, b in pairwise(s):
        levels += a != b
        total += levels
    return total
