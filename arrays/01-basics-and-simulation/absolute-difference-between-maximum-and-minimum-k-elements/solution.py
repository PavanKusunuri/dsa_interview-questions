def abs_difference(nums: list[int], k: int) -> int:
    s = sorted(nums)
    return sum(s[-k:]) - sum(s[:k])
