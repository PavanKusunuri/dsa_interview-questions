def max_sum(nums: list[int]) -> int:
    positive = {x for x in nums if x > 0}
    return sum(positive) if positive else max(nums)
