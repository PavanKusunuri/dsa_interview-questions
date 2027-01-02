def min_operations(nums: list[int]) -> int:
    a = nums[:]
    flips = 0
    for i in range(len(a) - 2):
        if not a[i]:
            a[i + 1] ^= 1
            a[i + 2] ^= 1
            flips += 1
    return flips if a[-1] and a[-2] else -1
