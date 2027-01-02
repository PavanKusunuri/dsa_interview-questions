from itertools import pairwise

def missing_integer(nums: list[int]) -> int:
    total = nums[0]
    for a, b in pairwise(nums):
        if b != a + 1:
            break
        total += b
    have = set(nums)
    while total in have:
        total += 1
    return total
