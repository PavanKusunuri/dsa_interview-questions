def min_removal(nums: list[int], k: int) -> int:
    s = sorted(nums)
    best = left = 0
    for right, x in enumerate(s):
        while x > s[left] * k:
            left += 1
        best = max(best, right - left + 1)
    return len(s) - best
