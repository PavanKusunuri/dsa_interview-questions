def subsets_with_dup(nums: list[int]) -> list[list[int]]:
    nums = sorted(nums)
    result, start = [[]], 0
    for i, x in enumerate(nums):
        base = result[start:] if i and x == nums[i - 1] else result
        start = len(result)
        result = result + [s + [x] for s in base]
    return result
