def ways_to_split_array(nums: list[int]) -> int:
    total, left, ways = sum(nums), 0, 0
    for x in nums[:-1]:
        left += x
        ways += left >= total - left
    return ways
