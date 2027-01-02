def max_frequency(nums: list[int], k: int) -> int:
    s = sorted(nums)
    left = total = best = 0
    for right, x in enumerate(s):
        total += x
        while x * (right - left + 1) - total > k:
            total -= s[left]
            left += 1
        best = max(best, right - left + 1)
    return best
