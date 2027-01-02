from itertools import pairwise

def maximum_subarray_xor(nums: list[int], queries: list[list[int]]) -> list[int]:
    score = nums[:]
    best = [nums[:]]
    for length in range(1, len(nums)):
        score = [a ^ b for a, b in pairwise(score)]
        previous = best[-1]
        best.append([max(s, previous[i], previous[i + 1]) for i, s in enumerate(score)])
    return [best[r - l][l] for l, r in queries]
