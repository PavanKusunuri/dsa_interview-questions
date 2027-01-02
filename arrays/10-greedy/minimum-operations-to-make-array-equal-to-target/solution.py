def minimum_operations(nums: list[int], target: list[int]) -> int:
    total = previous = 0
    for a, b in zip(nums, target):
        d = b - a
        if d > 0:
            total += max(0, d - max(previous, 0))
        else:
            total += max(0, min(previous, 0) - d)
        previous = d
    return total
