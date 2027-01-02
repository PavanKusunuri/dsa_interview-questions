def min_operations(nums: list[int]) -> int:
    n = len(nums)
    options = []
    if all((nums[(i + 1) % n] - x) % n == 1 % n for i, x in enumerate(nums)):
        p = nums.index(0)
        options += [p, n - p + 2]
    if all((x - nums[(i + 1) % n]) % n == 1 % n for i, x in enumerate(nums)):
        q = nums.index(n - 1)
        options += [q + 1, (n - q) % n + 1]
    return min(options, default=-1)
