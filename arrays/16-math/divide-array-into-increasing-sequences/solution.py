from collections import Counter

def can_divide_into_subsequences(nums, k):
    return max(Counter(nums).values()) * k <= len(nums)
