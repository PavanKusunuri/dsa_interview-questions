def has_increasing_subarrays(nums: list[int], k: int) -> bool:
    previous = run = 0
    for i, x in enumerate(nums):
        if i and x > nums[i - 1]:
            run += 1
        else:
            previous, run = run, 1
        if run >= 2 * k or min(previous, run) >= k:
            return True
    return False
