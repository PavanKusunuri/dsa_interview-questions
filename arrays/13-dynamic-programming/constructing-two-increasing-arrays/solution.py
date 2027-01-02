def min_largest(nums1, nums2):
    def following(value, parity):
        return value + 1 if (value + 1) % 2 == parity else value + 2

    row = [0]
    for parity in nums2:
        row.append(following(row[-1], parity))
    for a in nums1:
        row[0] = following(row[0], a)
        for j, b in enumerate(nums2, 1):
            row[j] = min(following(row[j], a), following(row[j - 1], b))
    return row[-1]
