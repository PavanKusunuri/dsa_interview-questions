from math import inf

def max_dot_product(nums1: list[int], nums2: list[int]) -> int:
    row = [-inf] * (len(nums2) + 1)
    for a in nums1:
        diagonal = -inf
        for j, b in enumerate(nums2, 1):
            above = row[j]
            row[j] = max(a * b + max(0, diagonal), above, row[j - 1])
            diagonal = above
    return row[-1]
