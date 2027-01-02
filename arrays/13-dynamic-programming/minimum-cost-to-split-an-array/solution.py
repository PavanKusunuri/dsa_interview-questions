from math import inf

def min_cost(nums: list[int], k: int) -> int:
    n = len(nums)
    best = [0] + [inf] * n
    for i in range(n):
        count = [0] * n
        repeated = 0
        for j in range(i, n):
            c = count[nums[j]] = count[nums[j]] + 1
            if c > 1:
                repeated += 2 if c == 2 else 1
            best[j + 1] = min(best[j + 1], best[i] + k + repeated)
    return best[n]
