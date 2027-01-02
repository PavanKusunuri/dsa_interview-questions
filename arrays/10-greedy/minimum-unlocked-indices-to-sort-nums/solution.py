def min_unlocked_indices(nums, locked):
    n = len(nums)
    first = {2: n, 3: n}
    last = {1: -1, 2: -1}
    for i, x in enumerate(nums):
        if x > 1:
            first[x] = min(first[x], i)
        if x < 3:
            last[x] = i
    if first[3] < last[1]:
        return -1
    return sum(locked[i] for i in range(n) if first[2] <= i < last[1] or first[3] <= i < last[2])
