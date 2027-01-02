def max_number_of_alloys(n: int, k: int, budget: int, composition: list[list[int]], stock: list[int], cost: list[int]) -> int:
    best = 0
    for machine in composition:
        low, high = best, 3 * 10**8
        while low < high:
            mid = (low + high + 1) // 2
            spend = sum(max(0, need * mid - have) * price for need, have, price in zip(machine, stock, cost))
            if spend <= budget:
                low = mid
            else:
                high = mid - 1
        best = low
    return best
