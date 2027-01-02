def longest_square_streak(nums: list[int]) -> int:
    have = set(nums)
    best = 1
    for x in have:
        length = 1
        while x * x in have:
            x *= x
            length += 1
        best = max(best, length)
    return best if best > 1 else -1
