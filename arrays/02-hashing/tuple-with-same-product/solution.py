from collections import Counter
from itertools import combinations

def tuple_same_product(nums: list[int]) -> int:
    count = Counter(a * b for a, b in combinations(nums, 2))
    return sum(4 * c * (c - 1) for c in count.values())
