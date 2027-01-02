def find_middle_index(nums: list[int]) -> int:
    left, total = 0, sum(nums)
    for i, x in enumerate(nums):
        if left == total - left - x:
            return i
        left += x
    return -1
