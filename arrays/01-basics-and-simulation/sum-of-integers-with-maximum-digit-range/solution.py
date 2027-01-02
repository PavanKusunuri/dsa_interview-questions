def max_digit_range(nums: list[int]) -> int:
    spread = [int(max(str(x))) - int(min(str(x))) for x in nums]
    widest = max(spread)
    return sum(x for x, s in zip(nums, spread) if s == widest)
