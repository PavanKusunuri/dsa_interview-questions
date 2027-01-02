def min_operations(nums, x, y):
    low, high = 0, (max(nums) + y - 1) // y
    while low < high:
        t = (low + high) // 2
        boosts = sum(max(0, (v - t * y + x - y - 1) // (x - y)) for v in nums)
        if boosts <= t:
            high = t
        else:
            low = t + 1
    return low
