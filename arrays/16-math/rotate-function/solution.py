def max_rotate_function(nums: list[int]) -> int:
    n, total = len(nums), sum(nums)
    current = best = sum(i * x for i, x in enumerate(nums))
    for i in range(n - 1, 0, -1):
        current += total - n * nums[i]
        best = max(best, current)
    return best
