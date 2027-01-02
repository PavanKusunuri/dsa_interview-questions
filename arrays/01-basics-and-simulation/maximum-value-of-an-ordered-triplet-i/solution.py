from itertools import combinations

def maximum_triplet_value(nums: list[int]) -> int:
    return max(0, max((a - b) * c for a, b, c in combinations(nums, 3)))
