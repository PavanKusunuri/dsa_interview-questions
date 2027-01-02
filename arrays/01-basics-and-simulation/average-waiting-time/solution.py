def average_waiting_time(customers: list[list[int]]) -> float:
    free = total = 0
    for arrival, time in customers:
        free = max(free, arrival) + time
        total += free - arrival
    return total / len(customers)
