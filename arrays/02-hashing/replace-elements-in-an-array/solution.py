def array_change(nums: list[int], operations: list[list[int]]) -> list[int]:
    result = nums[:]
    where = {x: i for i, x in enumerate(result)}
    for old, new in operations:
        i = where.pop(old)
        result[i] = new
        where[new] = i
    return result
