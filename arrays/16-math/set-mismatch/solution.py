def find_error_nums(nums: list[int]) -> list[int]:
    distinct = sum(set(nums))
    n = len(nums)
    return [sum(nums) - distinct, n * (n + 1) // 2 - distinct]
