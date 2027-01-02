def combination_sum4(nums: list[int], target: int) -> int:
    ways = [1] + [0] * target
    for value in range(1, target + 1):
        ways[value] = sum(ways[value - x] for x in nums if x <= value)
    return ways[target]
