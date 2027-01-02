def rotate_elements(nums: list[int], k: int) -> list[int]:
    values = [x for x in nums if x >= 0]
    if values:
        k %= len(values)
        values = values[k:] + values[:k]
    it = iter(values)
    return [next(it) if x >= 0 else x for x in nums]
