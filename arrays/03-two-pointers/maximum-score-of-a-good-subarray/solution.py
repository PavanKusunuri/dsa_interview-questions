def maximum_score(nums: list[int], k: int) -> int:
    i = j = k
    low = best = nums[k]
    while i > 0 or j < len(nums) - 1:
        if i == 0 or (j < len(nums) - 1 and nums[j + 1] > nums[i - 1]):
            j += 1
            low = min(low, nums[j])
        else:
            i -= 1
            low = min(low, nums[i])
        best = max(best, low * (j - i + 1))
    return best
