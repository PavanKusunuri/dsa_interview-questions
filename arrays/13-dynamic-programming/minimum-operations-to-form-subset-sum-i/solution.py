from math import inf

def min_operations(nums: list[int], sum: int) -> int:
    best = [0] + [inf] * sum
    for x in nums:
        options = {}
        value, cost = x, 0
        while value <= sum:
            options[value] = cost
            value, cost = 2 * value, cost + 1
        value, cost = x // 2, 1
        while value:
            if value <= sum and cost < options.get(value, inf):
                options[value] = cost
            value, cost = value // 2, cost + 1
        grown = best[:]
        for value, cost in options.items():
            grown[value:] = map(min, grown[value:], [b + cost for b in best[:-value]])
        best = grown
    return best[sum] if best[sum] < inf else -1
