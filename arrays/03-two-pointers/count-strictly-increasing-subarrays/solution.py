def count_subarrays(nums):
    total = run = 0
    for i, x in enumerate(nums):
        run = run + 1 if i and nums[i - 1] < x else 1
        total += run
    return total
