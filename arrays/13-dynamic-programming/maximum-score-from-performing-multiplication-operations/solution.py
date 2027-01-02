def maximum_score(nums: list[int], multipliers: list[int]) -> int:
    n, m = len(nums), len(multipliers)
    best = [0] * (m + 1)
    for i in range(m - 1, -1, -1):
        x = multipliers[i]
        best = [max(x * nums[left] + best[left + 1], x * nums[n - 1 - (i - left)] + best[left])
                for left in range(i + 1)]
    return best[0]
