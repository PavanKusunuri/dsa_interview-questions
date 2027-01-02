def minimum_added_coins(coins: list[int], target: int) -> int:
    ordered = sorted(coins)
    reach = added = i = 0
    while reach < target:
        if i < len(ordered) and ordered[i] <= reach + 1:
            reach += ordered[i]
            i += 1
        else:
            reach += reach + 1
            added += 1
    return added
