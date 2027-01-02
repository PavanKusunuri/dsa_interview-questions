def intersection(nums: list[list[int]]) -> list[int]:
    common = set(nums[0])
    for row in nums[1:]:
        common &= set(row)
    return sorted(common)
