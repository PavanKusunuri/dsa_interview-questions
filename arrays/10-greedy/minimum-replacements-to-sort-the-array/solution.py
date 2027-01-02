def minimum_replacement(nums: list[int]) -> int:
    limit, operations = nums[-1], 0
    for x in reversed(nums[:-1]):
        parts = (x + limit - 1) // limit
        operations += parts - 1
        limit = x // parts
    return operations
