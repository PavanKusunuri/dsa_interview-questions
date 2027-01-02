from itertools import pairwise

def is_array_special(nums: list[int]) -> bool:
    return all((a + b) % 2 for a, b in pairwise(nums))
