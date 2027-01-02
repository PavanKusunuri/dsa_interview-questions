from collections import Counter

def first_unique_freq(nums: list[int]) -> int:
    count = Counter(nums)
    shared = Counter(count.values())
    return next((x for x in nums if shared[count[x]] == 1), -1)
