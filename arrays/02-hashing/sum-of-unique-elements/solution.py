from collections import Counter

def sum_of_unique(nums: list[int]) -> int:
    return sum(x for x, c in Counter(nums).items() if c == 1)
