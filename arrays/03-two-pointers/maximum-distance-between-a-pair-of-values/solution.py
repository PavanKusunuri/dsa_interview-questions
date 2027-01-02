def max_distance(nums1: list[int], nums2: list[int]) -> int:
    i = best = 0
    for j, x in enumerate(nums2):
        while i < len(nums1) and nums1[i] > x:
            i += 1
        if i < len(nums1):
            best = max(best, j - i)
    return best
