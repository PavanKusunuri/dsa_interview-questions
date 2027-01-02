from math import inf

def min_operations(nums: list[int], sum: int) -> int:
    limit = 2 * max(sum, 500)
    best = [0] + [inf] * sum
    for x in nums:
        cost = {x: 0}
        queue = [x]
        for value in queue:
            for after in (2 * value, value // 2):
                if 0 < after <= limit and after not in cost:
                    cost[after] = cost[value] + 1
                    queue.append(after)
        grown = best[:]
        for value, steps in cost.items():
            if value <= sum:
                grown[value:] = map(min, grown[value:], [b + steps for b in best[:-value]])
        best = grown
    return best[sum] if best[sum] < inf else -1
