def min_impossible_or(nums: list[int]) -> int:
    have = set(nums)
    x = 1
    while x in have:
        x *= 2
    return x
