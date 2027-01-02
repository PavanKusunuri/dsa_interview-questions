from math import inf

def min_operations(nums1: list[int], nums2: list[int]) -> int:
    extra = nums2[-1]
    total, nearest = 0, inf
    for a, b in zip(nums1, nums2):
        low, high = min(a, b), max(a, b)
        total += high - low
        nearest = min(nearest, max(low - extra, extra - high, 0))
    return total + nearest + 1
