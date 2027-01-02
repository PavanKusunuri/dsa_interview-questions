from itertools import groupby

def count_hill_valley(nums: list[int]) -> int:
    s = [x for x, _ in groupby(nums)]
    return sum((b > a) == (b > c) for a, b, c in zip(s, s[1:], s[2:]))
