from heapq import heappush, heappop

def get_number_of_backlog_orders(orders: list[list[int]]) -> int:
    buys, sells = [], []  # [sort key, amount]
    for price, amount, kind in orders:
        # buy prices are stored negated, so one comparison serves both sides
        other, limit = (buys, -price) if kind else (sells, price)
        while amount and other and other[0][0] <= limit:
            used = min(amount, other[0][1])
            amount -= used
            other[0][1] -= used
            if not other[0][1]:
                heappop(other)
        if amount:
            if kind:
                heappush(sells, [price, amount])
            else:
                heappush(buys, [-price, amount])
    return sum(a for _, a in buys + sells) % (10**9 + 7)
