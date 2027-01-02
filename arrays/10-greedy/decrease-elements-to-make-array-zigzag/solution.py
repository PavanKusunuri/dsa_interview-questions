from math import inf

def moves_to_make_zigzag(nums: list[int]) -> int:
    padded = [inf, *nums, inf]
    cost = [0, 0]
    for i in range(1, len(padded) - 1):
        cost[i % 2] += max(0, padded[i] - min(padded[i - 1], padded[i + 1]) + 1)
    return min(cost)
