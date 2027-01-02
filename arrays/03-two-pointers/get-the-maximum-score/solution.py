from math import inf

def max_sum(nums1: list[int], nums2: list[int]) -> int:
    a = b = i = j = 0
    while i < len(nums1) or j < len(nums2):
        x = nums1[i] if i < len(nums1) else inf
        y = nums2[j] if j < len(nums2) else inf
        if x < y:
            a, i = a + x, i + 1
        elif y < x:
            b, j = b + y, j + 1
        else:
            a = b = max(a, b) + x
            i, j = i + 1, j + 1
    return max(a, b) % (10**9 + 7)
