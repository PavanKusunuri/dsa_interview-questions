def min_increments(n: int, cost: list[int]) -> int:
    path = cost[:]
    total = 0
    for i in range(n // 2 - 1, -1, -1):
        left, right = path[2 * i + 1], path[2 * i + 2]
        total += abs(left - right)
        path[i] += max(left, right)
    return total
