def min_absolute_difference(nums: list[int]) -> int:
    last = {}
    best = -1
    for i, x in enumerate(nums):
        if not x:
            continue
        last[x] = i
        other = last.get(3 - x)
        if other is not None and (best < 0 or i - other < best):
            best = i - other
    return best
