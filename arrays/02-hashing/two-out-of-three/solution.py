from collections import Counter

def two_out_of_three(nums1: list[int], nums2: list[int], nums3: list[int]) -> list[int]:
    count = Counter([*set(nums1), *set(nums2), *set(nums3)])
    return [v for v, c in count.items() if c >= 2]
