def min_operations(nums: list[int]) -> int:
    s = sorted(set(nums))
    n = len(nums)
    left = keep = 0
    for right, x in enumerate(s):
        while x - s[left] >= n:
            left += 1
        keep = max(keep, right - left + 1)
    return n - keep
