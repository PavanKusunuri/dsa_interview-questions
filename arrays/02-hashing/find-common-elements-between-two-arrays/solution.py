def find_intersection_values(nums1: list[int], nums2: list[int]) -> list[int]:
    a, b = set(nums1), set(nums2)
    return [sum(x in b for x in nums1), sum(x in a for x in nums2)]
