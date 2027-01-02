def minimum_operations(nums: list[int]) -> int:
    best = [0, 0, 0]
    for x in nums:
        best[x - 1] = max(best[:x]) + 1
    return len(nums) - max(best)
