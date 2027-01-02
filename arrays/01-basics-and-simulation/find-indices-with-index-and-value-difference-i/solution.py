def find_indices(nums: list[int], indexDifference: int, valueDifference: int) -> list[int]:
    for i in range(len(nums)):
        for j in range(i + indexDifference, len(nums)):
            if abs(nums[i] - nums[j]) >= valueDifference:
                return [i, j]
    return [-1, -1]
