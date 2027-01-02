def maximum_sum(nums: list[int]) -> int:
    top, best = {}, -1
    for x in nums:
        key = sum(map(int, str(x)))
        if key in top:
            best = max(best, top[key] + x)
        top[key] = max(x, top.get(key, 0))
    return best
