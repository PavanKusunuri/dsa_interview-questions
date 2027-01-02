from math import inf

def min_cost_to_equalize_array(nums: list[int], cost1: int, cost2: int) -> int:
    n, low, high, total = len(nums), min(nums), max(nums), sum(nums)
    MOD = 10**9 + 7
    if n <= 2 or 2 * cost1 <= cost2:
        return (high * n - total) * cost1 % MOD
    best = inf
    for target in range(high, 2 * high + 1):
        need = target * n - total
        biggest = target - low
        if biggest > need - biggest:
            pairs = need - biggest
            cost = pairs * cost2 + (biggest - pairs) * cost1
        else:
            cost = need // 2 * cost2 + need % 2 * cost1
        best = min(best, cost)
    return best % MOD
