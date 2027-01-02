def min_operations(nums: list[int]) -> int:
    total = previous = 0
    for x in nums:
        previous = max(x, previous + 1)
        total += previous - x
    return total
