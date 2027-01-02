def longest_subarray(nums: list[int]) -> int:
    n = len(nums)
    left, right = [1] * n, [1] * n
    for i in range(1, n):
        if nums[i] >= nums[i - 1]:
            left[i] = left[i - 1] + 1
    for i in range(n - 2, -1, -1):
        if nums[i] <= nums[i + 1]:
            right[i] = right[i + 1] + 1
    best = 1
    for i in range(n):
        before = left[i - 1] if i else 0
        after = right[i + 1] if i + 1 < n else 0
        best = max(best, before + 1, after + 1)
        if 0 < i < n - 1 and nums[i - 1] <= nums[i + 1]:
            best = max(best, before + 1 + after)
    return best
