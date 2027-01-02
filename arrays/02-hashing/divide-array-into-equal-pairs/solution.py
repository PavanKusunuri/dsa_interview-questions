from collections import Counter

def divide_array(nums: list[int]) -> bool:
    return all(c % 2 == 0 for c in Counter(nums).values())
