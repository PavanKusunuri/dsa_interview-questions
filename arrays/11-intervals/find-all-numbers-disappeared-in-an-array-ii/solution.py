def find_disappeared_numbers(nums: list[int], lower: int, upper: int) -> list[list[int]]:
    result = []
    expected = lower
    for x in sorted(set(nums)):
        if lower <= x <= upper:
            if x > expected:
                result.append([expected, x - 1])
            expected = x + 1
    if expected <= upper:
        result.append([expected, upper])
    return result
