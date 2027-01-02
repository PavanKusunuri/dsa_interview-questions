def max_profit(inventory: list[int], orders: int) -> int:
    low, high = 0, max(inventory)
    while low < high:
        mid = (low + high) // 2
        if sum(x - mid for x in inventory if x > mid) <= orders:
            high = mid
        else:
            low = mid + 1
    total = 0
    for x in inventory:
        if x > low:
            total += (x + low + 1) * (x - low) // 2
            orders -= x - low
    return (total + orders * low) % (10**9 + 7)
