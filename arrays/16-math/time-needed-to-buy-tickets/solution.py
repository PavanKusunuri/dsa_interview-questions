def time_required_to_buy(tickets: list[int], k: int) -> int:
    return sum(min(t, tickets[k] - (i > k)) for i, t in enumerate(tickets))
