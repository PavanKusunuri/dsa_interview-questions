def split_array(nums: list[int]) -> int:
    n = len(nums)
    up = 0
    while up + 1 < n and nums[up + 1] > nums[up]:
        up += 1
    down = n - 1
    while down and nums[down - 1] > nums[down]:
        down -= 1
    total = sum(nums)
    best, left = -1, 0
    for i in range(min(up + 1, n - 1)):
        left += nums[i]
        if i + 1 >= down:
            gap = abs(2 * left - total)
            best = gap if best < 0 else min(best, gap)
    return best
