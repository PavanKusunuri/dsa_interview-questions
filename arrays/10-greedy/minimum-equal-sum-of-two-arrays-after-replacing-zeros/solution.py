def min_sum(nums1: list[int], nums2: list[int]) -> int:
    zeros1, zeros2 = nums1.count(0), nums2.count(0)
    a, b = sum(nums1) + zeros1, sum(nums2) + zeros2
    if (a < b and not zeros1) or (b < a and not zeros2):
        return -1
    return max(a, b)
