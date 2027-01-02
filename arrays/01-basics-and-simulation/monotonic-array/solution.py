from itertools import pairwise

def is_monotonic(nums: list[int]) -> bool:
    return all(a <= b for a, b in pairwise(nums)) or all(a >= b for a, b in pairwise(nums))
