def best_closing_time(customers: str) -> int:
    penalty = best = hour = 0
    for i, c in enumerate(customers, 1):
        penalty += -1 if c == "Y" else 1
        if penalty < best:
            best, hour = penalty, i
    return hour
