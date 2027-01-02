def minimum_distance(nums: list[int]) -> int:
    last = {}
    best = -1
    for i, x in enumerate(nums):
        before, previous = last.get(x, (-1, -1))
        if before >= 0 and (best < 0 or 2 * (i - before) < best):
            best = 2 * (i - before)
        last[x] = (previous, i)
    return best
