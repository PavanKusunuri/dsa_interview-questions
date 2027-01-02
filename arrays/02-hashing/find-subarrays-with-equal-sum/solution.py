from itertools import pairwise

def find_subarrays(nums: list[int]) -> bool:
    sums = [a + b for a, b in pairwise(nums)]
    return len(set(sums)) < len(sums)
