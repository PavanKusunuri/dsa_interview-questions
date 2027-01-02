from itertools import accumulate, pairwise

def is_array_special(nums: list[int], queries: list[list[int]]) -> list[bool]:
    bad = [0, *accumulate((a + b + 1) % 2 for a, b in pairwise(nums))]
    return [bad[start] == bad[end] for start, end in queries]
