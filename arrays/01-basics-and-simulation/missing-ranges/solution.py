def find_missing_ranges(nums, lower, upper):
    result = []
    expected = lower
    for x in nums:
        if x > expected:
            result.append([expected, x - 1])
        expected = x + 1
    if expected <= upper:
        result.append([expected, upper])
    return result
