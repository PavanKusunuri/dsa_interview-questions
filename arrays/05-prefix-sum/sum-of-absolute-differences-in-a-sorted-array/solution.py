def get_sum_absolute_differences(nums: list[int]) -> list[int]:
    total, left, n = sum(nums), 0, len(nums)
    result = []
    for i, x in enumerate(nums):
        result.append(x * i - left + (total - left - x) - x * (n - i - 1))
        left += x
    return result
