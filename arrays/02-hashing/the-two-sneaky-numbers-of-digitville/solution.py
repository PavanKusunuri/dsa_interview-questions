from collections import Counter

def get_sneaky_numbers(nums: list[int]) -> list[int]:
    return sorted(x for x, c in Counter(nums).items() if c == 2)
