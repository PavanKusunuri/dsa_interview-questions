from math import inf

def minimum_value_sum(nums: list[int], andValues: list[int]) -> int:
    m = len(andValues)
    states = {(0, -1): 0}
    for x in nums:
        after = {}
        for (j, current), cost in states.items():
            if j == m:
                continue
            value = current & x
            target = andValues[j]
            if value & target != target:
                continue
            if cost < after.get((j, value), inf):
                after[j, value] = cost
            if value == target and cost + x < after.get((j + 1, -1), inf):
                after[j + 1, -1] = cost + x
        states = after
    return states.get((m, -1), -1)
