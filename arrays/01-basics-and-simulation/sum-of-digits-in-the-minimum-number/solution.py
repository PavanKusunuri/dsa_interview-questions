def sum_of_digits(nums):
    return 1 - sum(map(int, str(min(nums)))) % 2
