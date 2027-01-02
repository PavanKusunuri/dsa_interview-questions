def min_operations(nums: list[int]) -> int:
    flips = 0
    for x in nums:
        if x == flips % 2:
            flips += 1
    return flips
