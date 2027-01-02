from itertools import combinations
from math import gcd

def max_pair_strength(nums: list[int]) -> int:
    return max(a * b // gcd(a, b) ** 2 for a, b in combinations(nums, 2))
