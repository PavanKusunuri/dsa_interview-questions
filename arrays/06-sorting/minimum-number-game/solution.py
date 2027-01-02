def number_game(nums: list[int]) -> list[int]:
    s = sorted(nums)
    s[::2], s[1::2] = s[1::2], s[::2]
    return s
