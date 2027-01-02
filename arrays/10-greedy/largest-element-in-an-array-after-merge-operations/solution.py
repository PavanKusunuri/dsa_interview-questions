def max_array_value(nums: list[int]) -> int:
    total = 0
    for x in reversed(nums):
        total = x + total if x <= total else x
    return total
