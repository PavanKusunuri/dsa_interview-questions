from itertools import permutations

def permute(nums: list[int]) -> list[list[int]]:
    return [list(p) for p in permutations(nums)]
