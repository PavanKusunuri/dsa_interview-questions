from collections import Counter

def num_identical_pairs(nums: list[int]) -> int:
    return sum(c * (c - 1) // 2 for c in Counter(nums).values())
