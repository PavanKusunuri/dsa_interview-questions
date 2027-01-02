def maximum_matching_indices(nums1, nums2):
    n = len(nums1)
    return max(sum(nums1[(i - s) % n] == nums2[i] for i in range(n)) for s in range(n))
