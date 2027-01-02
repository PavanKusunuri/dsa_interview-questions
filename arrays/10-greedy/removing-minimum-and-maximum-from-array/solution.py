def minimum_deletions(nums: list[int]) -> int:
    n = len(nums)
    i, j = sorted((nums.index(min(nums)), nums.index(max(nums))))
    return min(j + 1, n - i, i + 1 + n - j)
