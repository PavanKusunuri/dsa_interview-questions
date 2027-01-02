from itertools import pairwise

def find_value_of_partition(nums: list[int]) -> int:
    return min(b - a for a, b in pairwise(sorted(nums)))
