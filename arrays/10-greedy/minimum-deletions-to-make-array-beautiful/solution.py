def min_deletion(nums: list[int]) -> int:
    removed, first = 0, None
    for x in nums:
        if first is None:
            first = x
        elif x != first:
            first = None
        else:
            removed += 1
    return removed + (first is not None)
