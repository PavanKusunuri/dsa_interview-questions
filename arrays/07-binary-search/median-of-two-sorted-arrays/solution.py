from math import inf

def find_median_sorted_arrays(nums1: list[int], nums2: list[int]) -> float:
    a, b = sorted((nums1, nums2), key=len)
    m, n = len(a), len(b)
    half = (m + n + 1) // 2
    low, high = 0, m
    while True:
        i = (low + high) // 2
        j = half - i
        a_left = a[i - 1] if i else -inf
        a_right = a[i] if i < m else inf
        b_left = b[j - 1] if j else -inf
        b_right = b[j] if j < n else inf
        if a_left > b_right:
            high = i - 1
        elif b_left > a_right:
            low = i + 1
        elif (m + n) % 2:
            return max(a_left, b_left)
        else:
            return (max(a_left, b_left) + min(a_right, b_right)) / 2
