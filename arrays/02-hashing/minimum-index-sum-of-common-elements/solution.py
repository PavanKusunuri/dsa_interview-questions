def minimum_sum(nums1, nums2):
    first = {}
    for i, x in enumerate(nums1):
        first.setdefault(x, i)
    return min((first[x] + j for j, x in enumerate(nums2) if x in first), default=-1)
