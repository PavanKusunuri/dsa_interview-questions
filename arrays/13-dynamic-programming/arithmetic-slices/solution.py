def number_of_arithmetic_slices(nums: list[int]) -> int:
    total = run = 0
    for a, b, c in zip(nums, nums[1:], nums[2:]):
        run = run + 1 if b - a == c - b else 0
        total += run
    return total
