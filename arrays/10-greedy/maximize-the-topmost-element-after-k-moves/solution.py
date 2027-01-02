def maximum_top(nums: list[int], k: int) -> int:
    n = len(nums)
    if n == 1 and k % 2:
        return -1
    best = max(nums[:max(0, k - 1)], default=-1)
    if k < n:
        best = max(best, nums[k])
    return best
