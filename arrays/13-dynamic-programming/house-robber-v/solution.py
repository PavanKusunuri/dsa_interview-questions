def rob(nums: list[int], colors: list[int]) -> int:
    take = skip = 0
    previous = None
    for x, colour in zip(nums, colors):
        take, skip = x + (skip if colour == previous else max(take, skip)), max(take, skip)
        previous = colour
    return max(take, skip)
