def target_indices(nums: list[int], target: int) -> list[int]:
    less = sum(x < target for x in nums)
    return list(range(less, less + nums.count(target)))
