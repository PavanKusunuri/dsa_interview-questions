from functools import reduce

def xor_all_nums(nums1: list[int], nums2: list[int]) -> int:
    result = 0
    if len(nums2) % 2:
        result ^= reduce(lambda a, b: a ^ b, nums1)
    if len(nums1) % 2:
        result ^= reduce(lambda a, b: a ^ b, nums2)
    return result
