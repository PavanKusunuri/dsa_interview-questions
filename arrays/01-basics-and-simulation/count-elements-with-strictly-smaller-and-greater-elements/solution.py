def count_elements(nums: list[int]) -> int:
    low, high = min(nums), max(nums)
    return sum(low < x < high for x in nums)
