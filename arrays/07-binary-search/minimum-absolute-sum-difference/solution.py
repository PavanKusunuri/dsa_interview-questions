from bisect import bisect_left

def min_absolute_sum_diff(nums1: list[int], nums2: list[int]) -> int:
    s = sorted(nums1)
    total = saving = 0
    for a, b in zip(nums1, nums2):
        d = abs(a - b)
        total += d
        i = bisect_left(s, b)
        for x in s[max(0, i - 1):i + 1]:
            saving = max(saving, d - abs(x - b))
    return (total - saving) % (10**9 + 7)
