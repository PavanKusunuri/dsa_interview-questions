from itertools import accumulate

def largest_sum_of_averages(nums: list[int], k: int) -> float:
    prefix = [0, *accumulate(nums)]
    n = len(nums)
    best = [0] + [prefix[i] / i for i in range(1, n + 1)]
    for _ in range(k - 1):
        for i in range(n, 0, -1):
            for j in range(1, i):
                best[i] = max(best[i], best[j] + (prefix[i] - prefix[j]) / (i - j))
    return best[n]
