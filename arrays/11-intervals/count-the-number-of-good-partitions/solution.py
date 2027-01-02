def number_of_good_partitions(nums: list[int]) -> int:
    last = {x: i for i, x in enumerate(nums)}
    reach, ways = 0, 1
    for i, x in enumerate(nums[:-1]):
        reach = max(reach, last[x])
        if reach == i:
            ways = ways * 2 % (10**9 + 7)
    return ways
