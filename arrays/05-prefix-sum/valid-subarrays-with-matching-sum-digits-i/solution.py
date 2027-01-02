from itertools import accumulate

def count_valid_subarrays(nums: list[int], x: int) -> int:
    digit = str(x)
    count = 0
    for i in range(len(nums)):
        for total in accumulate(nums[i:]):
            count += total % 10 == x and str(total)[0] == digit
    return count
