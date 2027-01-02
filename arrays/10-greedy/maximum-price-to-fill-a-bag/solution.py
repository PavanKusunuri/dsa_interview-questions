def max_price(items, capacity):
    total = 0.0
    for price, weight in sorted(items, key=lambda item: item[0] / item[1], reverse=True):
        take = min(weight, capacity)
        total += price * take / weight
        capacity -= take
        if not capacity:
            return total
    return -1
