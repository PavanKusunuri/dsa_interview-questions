def maximum_possible_size(nums: list[int]) -> int:
    count = last = 0
    for x in nums:
        if x >= last:
            count += 1
            last = x
    return count
