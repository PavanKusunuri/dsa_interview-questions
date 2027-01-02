def number_of_points(nums: list[list[int]]) -> int:
    return len({x for start, end in nums for x in range(start, end + 1)})
