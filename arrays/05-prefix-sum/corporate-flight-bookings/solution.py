from itertools import accumulate

def corp_flight_bookings(bookings: list[list[int]], n: int) -> list[int]:
    change = [0] * (n + 1)
    for first, last, seats in bookings:
        change[first - 1] += seats
        change[last] -= seats
    return list(accumulate(change[:n]))
