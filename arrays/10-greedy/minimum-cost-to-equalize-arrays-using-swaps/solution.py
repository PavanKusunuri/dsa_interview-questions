from collections import Counter

def min_cost(nums1: list[int], nums2: list[int]) -> int:
    difference = Counter(nums1)
    difference.subtract(nums2)
    if any(d % 2 for d in difference.values()):
        return -1
    return sum(d // 2 for d in difference.values() if d > 0)
