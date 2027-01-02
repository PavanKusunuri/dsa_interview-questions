def element_in_nums(nums, queries):
    n = len(nums)
    result = []
    for time, index in queries:
        t = time % (2 * n)
        if t < n:
            result.append(nums[t + index] if t + index < n else -1)
        else:
            result.append(nums[index] if index < t - n else -1)
    return result
