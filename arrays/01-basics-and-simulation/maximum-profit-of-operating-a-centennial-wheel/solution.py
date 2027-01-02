def min_operations_max_profit(customers: list[int], boarding_cost: int, running_cost: int) -> int:
    waiting = profit = best = turns = 0
    answer = -1
    for arriving in customers + [0] * (len(customers) * 13):
        if turns >= len(customers) and not waiting:
            break
        waiting += arriving
        boarded = min(4, waiting)
        waiting -= boarded
        turns += 1
        profit += boarded * boarding_cost - running_cost
        if profit > best:
            best, answer = profit, turns
    return answer
