def longest_arithmetic(nums: list[int]) -> int:
    n = len(nums)
    left = [1] * n
    right = [1] * n
    for i in range(1, n):
        left[i] = left[i - 1] + 1 if i > 1 and nums[i] - nums[i - 1] == nums[i - 1] - nums[i - 2] else 2
    for i in range(n - 2, -1, -1):
        right[i] = right[i + 1] + 1 if i < n - 2 and nums[i + 1] - nums[i] == nums[i + 2] - nums[i + 1] else 2
    best = max(left)
    for i in range(n):
        if i:
            best = max(best, left[i - 1] + 1)
        if i < n - 1:
            best = max(best, right[i + 1] + 1)
        if 0 < i < n - 1:
            span = nums[i + 1] - nums[i - 1]
            if span % 2:
                continue
            d = span // 2
            before = left[i - 1] if i > 1 and nums[i - 1] - nums[i - 2] == d else 1
            after = right[i + 1] if i < n - 2 and nums[i + 2] - nums[i + 1] == d else 1
            best = max(best, before + 1 + after)
    return min(best, n)
