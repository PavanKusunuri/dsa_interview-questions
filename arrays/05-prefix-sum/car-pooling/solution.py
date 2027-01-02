from itertools import accumulate

def car_pooling(trips: list[list[int]], capacity: int) -> bool:
    change = [0] * 1001
    for people, start, end in trips:
        change[start] += people
        change[end] -= people
    return max(accumulate(change)) <= capacity
