def min_element(nums: list[int]) -> int:
    return min(sum(map(int, str(x))) for x in nums)
