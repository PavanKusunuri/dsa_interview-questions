def count_pairs(nums1, nums2):
    d = sorted(a - b for a, b in zip(nums1, nums2))
    left, right = 0, len(d) - 1
    total = 0
    while left < right:
        if d[left] + d[right] > 0:
            total += right - left
            right -= 1
        else:
            left += 1
    return total
