def find_length(nums1: list[int], nums2: list[int]) -> int:
    row = [0] * (len(nums2) + 1)
    best = 0
    for a in nums1:
        for j in range(len(nums2), 0, -1):
            row[j] = row[j - 1] + 1 if nums2[j - 1] == a else 0
            best = max(best, row[j])
    return best
