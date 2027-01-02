from collections import Counter

def unequal_triplets(nums: list[int]) -> int:
    before = total = 0
    for c in Counter(nums).values():
        total += before * c * (len(nums) - before - c)
        before += c
    return total
