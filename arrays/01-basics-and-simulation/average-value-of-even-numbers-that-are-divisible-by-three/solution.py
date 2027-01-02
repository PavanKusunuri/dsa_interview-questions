def average_value(nums: list[int]) -> int:
    chosen = [x for x in nums if x % 6 == 0]
    return sum(chosen) // len(chosen) if chosen else 0
