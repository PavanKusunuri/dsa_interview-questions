def max_uncrossed_lines(nums1: list[int], nums2: list[int]) -> int:
    row = [0] * (len(nums2) + 1)
    for a in nums1:
        diagonal = 0
        for j, b in enumerate(nums2, 1):
            above = row[j]
            row[j] = diagonal + 1 if a == b else max(above, row[j - 1])
            diagonal = above
    return row[-1]
