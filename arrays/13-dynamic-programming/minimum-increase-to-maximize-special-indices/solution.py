def min_increase(nums: list[int]) -> int:
    n = len(nums)

    def cost(i):
        return max(0, max(nums[i - 1], nums[i + 1]) + 1 - nums[i])

    if n % 2:
        return sum(cost(i) for i in range(1, n - 1, 2))
    current = sum(cost(i) for i in range(1, n - 2, 2))
    best = current
    for i in range(n - 3, 0, -2):
        current += cost(i + 1) - cost(i)
        best = min(best, current)
    return best
