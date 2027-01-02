from itertools import pairwise

def min_difference(nums: list[int], queries: list[list[int]]) -> list[int]:
    counts = [[0] * 101]
    for x in nums:
        row = counts[-1][:]
        row[x] += 1
        counts.append(row)
    result = []
    for l, r in queries:
        present = [v for v in range(1, 101) if counts[r + 1][v] > counts[l][v]]
        result.append(min((b - a for a, b in pairwise(present)), default=-1))
    return result
