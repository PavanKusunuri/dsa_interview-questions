from collections import Counter

def number_of_pairs(nums: list[int]) -> list[int]:
    pairs = sum(c // 2 for c in Counter(nums).values())
    return [pairs, len(nums) - 2 * pairs]
