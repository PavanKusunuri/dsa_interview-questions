def max_valid_pair_sum(nums: list[int], k: int) -> int:
    top = best = 0
    for j in range(k, len(nums)):
        top = max(top, nums[j - k])
        best = max(best, top + nums[j])
    return best
