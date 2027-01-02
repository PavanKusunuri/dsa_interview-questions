def number_of_pairs(nums1: list[int], nums2: list[int], k: int) -> int:
    return sum(a % (b * k) == 0 for a in nums1 for b in nums2)
