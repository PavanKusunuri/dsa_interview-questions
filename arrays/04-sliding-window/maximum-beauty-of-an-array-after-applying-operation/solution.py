def maximum_beauty(nums: list[int], k: int) -> int:
    s = sorted(nums)
    left = best = 0
    for right, x in enumerate(s):
        while x - s[left] > 2 * k:
            left += 1
        best = max(best, right - left + 1)
    return best
