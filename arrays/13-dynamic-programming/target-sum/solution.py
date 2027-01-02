from collections import defaultdict

def find_target_sum_ways(nums: list[int], target: int) -> int:
    ways = {0: 1}
    for x in nums:
        after = defaultdict(int)
        for total, count in ways.items():
            after[total + x] += count
            after[total - x] += count
        ways = after
    return ways.get(target, 0)
