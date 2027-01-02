def is_consecutive(nums):
    return len(set(nums)) == len(nums) == max(nums) - min(nums) + 1
