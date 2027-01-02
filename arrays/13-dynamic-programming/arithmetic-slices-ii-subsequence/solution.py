from collections import defaultdict

def number_of_arithmetic_slices(nums: list[int]) -> int:
    ending = [defaultdict(int) for _ in nums]
    total = 0
    for i, x in enumerate(nums):
        for j in range(i):
            d = x - nums[j]
            longer = ending[j].get(d, 0)
            total += longer
            ending[i][d] += longer + 1
    return total
