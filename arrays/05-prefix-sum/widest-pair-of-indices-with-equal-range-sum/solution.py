def widest_pair_of_indices(nums1, nums2):
    first = {0: -1}
    total = best = 0
    for i, (a, b) in enumerate(zip(nums1, nums2)):
        total += a - b
        best = max(best, i - first.setdefault(total, i))
    return best
