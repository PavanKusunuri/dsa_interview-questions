def max_non_decreasing_length(nums1: list[int], nums2: list[int]) -> int:
    best = a = b = 1
    for i in range(1, len(nums1)):
        previous = ((nums1[i - 1], a), (nums2[i - 1], b))
        a = 1 + max((run for x, run in previous if x <= nums1[i]), default=0)
        b = 1 + max((run for x, run in previous if x <= nums2[i]), default=0)
        best = max(best, a, b)
    return best
