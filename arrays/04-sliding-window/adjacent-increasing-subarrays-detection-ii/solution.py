def max_increasing_subarrays(nums: list[int]) -> int:
    best = previous = run = 0
    for i, x in enumerate(nums):
        if i and x > nums[i - 1]:
            run += 1
        else:
            previous, run = run, 1
        best = max(best, run // 2, min(previous, run))
    return best
