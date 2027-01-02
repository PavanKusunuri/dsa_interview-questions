def find_missing_elements(nums: list[int]) -> list[int]:
    present = set(nums)
    return [x for x in range(min(nums), max(nums)) if x not in present]
