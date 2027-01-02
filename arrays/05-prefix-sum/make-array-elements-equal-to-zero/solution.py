def count_valid_selections(nums: list[int]) -> int:
    total = sum(nums)
    left = result = 0
    for x in nums:
        left += x
        if x == 0:
            result += max(0, 2 - abs(total - 2 * left))
    return result
