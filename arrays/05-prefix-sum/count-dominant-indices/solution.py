def dominant_indices(nums: list[int]) -> int:
    total = found = 0
    for count, x in enumerate(reversed(nums)):
        found += count > 0 and x * count > total
        total += x
    return found
