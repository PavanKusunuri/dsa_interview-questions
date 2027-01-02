def left_right_difference(nums: list[int]) -> list[int]:
    total, left, result = sum(nums), 0, []
    for x in nums:
        result.append(abs(left - (total - left - x)))
        left += x
    return result
