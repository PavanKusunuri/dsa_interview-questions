from itertools import accumulate
from math import inf

def minimum_cost(nums: list[int], cost: list[int], k: int) -> int:
    values = [0, *accumulate(nums)]
    weights = [0, *accumulate(cost)]
    best = [0] + [inf] * len(nums)
    for r in range(1, len(nums) + 1):
        best[r] = min(
            best[l] + values[r] * (weights[r] - weights[l]) + k * (weights[-1] - weights[l])
            for l in range(r)
        )
    return best[-1]
