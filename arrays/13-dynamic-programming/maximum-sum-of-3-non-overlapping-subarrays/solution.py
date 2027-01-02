from itertools import accumulate

def max_sum_of_three_subarrays(nums: list[int], k: int) -> list[int]:
    prefix = [0, *accumulate(nums)]
    sums = [prefix[i + k] - prefix[i] for i in range(len(nums) - k + 1)]
    n = len(sums)
    left, right = [0] * n, [n - 1] * n
    for i in range(1, n):
        left[i] = i if sums[i] > sums[left[i - 1]] else left[i - 1]
    for i in range(n - 2, -1, -1):
        right[i] = i if sums[i] >= sums[right[i + 1]] else right[i + 1]
    options = ([left[m - k], m, right[m + k]] for m in range(k, n - k))
    return max(options, key=lambda t: sum(sums[i] for i in t))
