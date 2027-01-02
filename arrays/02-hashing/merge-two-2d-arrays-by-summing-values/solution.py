from collections import Counter

def merge_arrays(nums1: list[list[int]], nums2: list[list[int]]) -> list[list[int]]:
    total = Counter()
    for key, value in nums1 + nums2:
        total[key] += value
    return [[key, total[key]] for key in sorted(total)]
