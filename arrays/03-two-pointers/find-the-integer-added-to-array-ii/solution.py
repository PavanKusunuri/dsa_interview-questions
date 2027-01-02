def minimum_added_integer(nums1: list[int], nums2: list[int]) -> int:
    a, b = sorted(nums1), sorted(nums2)
    for start in (2, 1, 0):
        x = b[0] - a[start]
        j = 0
        for v in a:
            if j < len(b) and v + x == b[j]:
                j += 1
        if j == len(b):
            return x
