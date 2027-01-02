from collections import Counter

def count_trapezoids(points: list[list[int]]) -> int:
    total = earlier = 0
    for count in Counter(y for _, y in points).values():
        segments = count * (count - 1) // 2
        total += segments * earlier
        earlier += segments
    return total % (10**9 + 7)
