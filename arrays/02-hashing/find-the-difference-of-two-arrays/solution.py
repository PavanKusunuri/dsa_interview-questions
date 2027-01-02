def find_difference(nums1: list[int], nums2: list[int]) -> list[list[int]]:
    a, b = dict.fromkeys(nums1), dict.fromkeys(nums2)
    return [[x for x in a if x not in b], [x for x in b if x not in a]]
