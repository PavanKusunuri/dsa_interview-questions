def count_quadruplets(nums: list[int]) -> int:
    patterns = [0] * len(nums)
    total = 0
    for l, last in enumerate(nums):
        smaller = 0
        for j in range(l):
            if nums[j] < last:
                total += patterns[j]
                smaller += 1
            else:
                patterns[j] += smaller
    return total
