def find_duplicates(nums: list[int]) -> list[int]:
    result = []
    for x in nums:
        i = abs(x) - 1
        if nums[i] < 0:
            result.append(i + 1)
        nums[i] = -nums[i]
    return result
