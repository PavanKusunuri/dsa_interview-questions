from math import inf

def min_operations(nums: list[int], k: int) -> int:
    n = len(nums)
    if k > n // 2:
        return -1
    if not k:
        return 0
    cost = [max(0, max(nums[i - 1], nums[(i + 1) % n]) + 1 - nums[i]) for i in range(n)]

    def line(values):
        two = [0] + [inf] * k
        one = two[:]
        for c in values:
            two, one = one, [0, *map(min, one[1:], [x + c for x in two[:-1]])]
        return one[k]

    without = line(cost[1:])
    inner = cost[2:-1]
    if k == 1:
        return min(without, cost[0])
    two = [0] + [inf] * k
    one = two[:]
    for c in inner:
        two, one = one, [0, *map(min, one[1:], [x + c for x in two[:-1]])]
    return min(without, cost[0] + one[k - 1])
