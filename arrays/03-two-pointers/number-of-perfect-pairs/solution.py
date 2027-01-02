def perfect_pairs(nums: list[int]) -> int:
    s = sorted(map(abs, nums))
    total = left = 0
    for right, y in enumerate(s):
        while y > 2 * s[left]:
            left += 1
        total += right - left
    return total
