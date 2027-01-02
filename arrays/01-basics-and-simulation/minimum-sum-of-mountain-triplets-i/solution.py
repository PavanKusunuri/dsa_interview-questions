from itertools import combinations

def minimum_sum(nums: list[int]) -> int:
    return min((a + b + c for a, b, c in combinations(nums, 3) if a < b > c), default=-1)
