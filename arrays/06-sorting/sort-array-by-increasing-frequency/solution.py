from collections import Counter

def frequency_sort(nums: list[int]) -> list[int]:
    count = Counter(nums)
    return sorted(nums, key=lambda x: (count[x], -x))
