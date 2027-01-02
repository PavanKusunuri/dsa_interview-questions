def min_mirror_pair_distance(nums: list[int]) -> int:
    waiting = {}
    best = -1
    for i, x in enumerate(nums):
        if x in waiting and (best < 0 or i - waiting[x] < best):
            best = i - waiting[x]
        waiting[int(str(x)[::-1])] = i
    return best
