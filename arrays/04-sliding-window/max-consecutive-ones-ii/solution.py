def find_max_consecutive_ones(nums):
    best = start = 0
    last_zero = -1
    for i, x in enumerate(nums):
        if not x:
            start, last_zero = last_zero + 1, i
        best = max(best, i - start + 1)
    return best
