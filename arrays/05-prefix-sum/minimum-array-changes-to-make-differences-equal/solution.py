from math import inf

def min_changes(nums: list[int], k: int) -> int:
    half = len(nums) // 2
    exact, reach = [0] * (k + 1), [0] * (k + 1)
    for i in range(half):
        a, b = sorted((nums[i], nums[-1 - i]))
        exact[b - a] += 1
        reach[max(b, k - a)] += 1
    best, short = inf, 0
    for x in range(k + 1):
        best = min(best, half + short - exact[x])
        short += reach[x]
    return best
