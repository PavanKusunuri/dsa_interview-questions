def longest_nice_subarray(nums: list[int]) -> int:
    left = used = best = 0
    for right, x in enumerate(nums):
        while used & x:
            used ^= nums[left]
            left += 1
        used |= x
        best = max(best, right - left + 1)
    return best
