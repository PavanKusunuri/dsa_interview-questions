def subsets(nums: list[int]) -> list[list[int]]:
    result = [[]]
    for x in nums:
        result += [s + [x] for s in result]
    return result
