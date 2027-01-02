def difference_of_sum(nums: list[int]) -> int:
    return abs(sum(nums) - sum(int(d) for x in nums for d in str(x)))
