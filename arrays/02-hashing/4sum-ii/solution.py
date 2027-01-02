from collections import Counter

def four_sum_count(nums1: list[int], nums2: list[int], nums3: list[int], nums4: list[int]) -> int:
    pairs = Counter(a + b for a in nums1 for b in nums2)
    return sum(pairs[-c - d] for c in nums3 for d in nums4)
