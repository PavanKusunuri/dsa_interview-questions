def min_number(nums1: list[int], nums2: list[int]) -> int:
    shared = set(nums1) & set(nums2)
    if shared:
        return min(shared)
    a, b = sorted((min(nums1), min(nums2)))
    return 10 * a + b
