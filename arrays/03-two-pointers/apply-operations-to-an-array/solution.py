def apply_operations(nums: list[int]) -> list[int]:
    values = nums[:]
    for i in range(len(values) - 1):
        if values[i] == values[i + 1]:
            values[i] *= 2
            values[i + 1] = 0
    kept = [x for x in values if x]
    return kept + [0] * (len(values) - len(kept))
