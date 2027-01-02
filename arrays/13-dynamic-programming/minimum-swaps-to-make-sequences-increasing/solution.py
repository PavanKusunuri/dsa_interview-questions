from math import inf

def min_swap(nums1: list[int], nums2: list[int]) -> int:
    keep, swap = 0, 1
    for i in range(1, len(nums1)):
        a, b, c, d = nums1[i - 1], nums2[i - 1], nums1[i], nums2[i]
        next_keep = next_swap = inf
        if c > a and d > b:
            next_keep, next_swap = keep, swap + 1
        if c > b and d > a:
            next_keep, next_swap = min(next_keep, swap), min(next_swap, keep + 1)
        keep, swap = next_keep, next_swap
    return min(keep, swap)
