def circular_array_loop(nums: list[int]) -> bool:
    n = len(nums)
    mark = [0] * n
    for start in range(n):
        i = start
        forward = nums[start] > 0
        while not mark[i] and (nums[i] > 0) == forward and nums[i] % n:
            mark[i] = start + 1
            i = (i + nums[i]) % n
        if mark[i] == start + 1:
            return True
    return False
