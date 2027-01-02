def min_moves2(nums: list[int]) -> int:
    median = sorted(nums)[len(nums) // 2]
    return sum(abs(x - median) for x in nums)
