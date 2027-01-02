from itertools import pairwise

def count_matching_subarrays(nums: list[int], pattern: list[int]) -> int:
    signs = [(b > a) - (b < a) for a, b in pairwise(nums)]
    m = len(pattern)
    return sum(signs[i:i + m] == pattern for i in range(len(signs) - m + 1))
