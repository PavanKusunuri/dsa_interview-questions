def alternating_subarray(nums: list[int]) -> int:
    best = -1
    for i in range(len(nums)):
        j = i + 1
        while j < len(nums) and nums[j] - nums[i] == (j - i) % 2:
            j += 1
        if j - i > 1:
            best = max(best, j - i)
    return best
