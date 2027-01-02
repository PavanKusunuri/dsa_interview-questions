def compare_bitonic_sums(nums: list[int]) -> int:
    peak = nums.index(max(nums))
    up, down = sum(nums[:peak + 1]), sum(nums[peak:])
    return -1 if up == down else int(down > up)
