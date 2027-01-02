from itertools import accumulate, pairwise

def path_existence_queries(n: int, nums: list[int], maxDiff: int, queries: list[list[int]]) -> list[bool]:
    group = [0, *accumulate(b - a > maxDiff for a, b in pairwise(nums))]
    return [group[u] == group[v] for u, v in queries]
