def prefixes_div_by5(nums: list[int]) -> list[bool]:
    value, result = 0, []
    for bit in nums:
        value = (2 * value + bit) % 5
        result.append(value == 0)
    return result
