from collections import Counter

def first_unique_even(nums: list[int]) -> int:
    count = Counter(nums)
    return next((x for x in nums if x % 2 == 0 and count[x] == 1), -1)
