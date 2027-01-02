from math import inf

def nearest_valid_point(x: int, y: int, points: list[list[int]]) -> int:
    best, answer = inf, -1
    for i, (a, b) in enumerate(points):
        if (a == x or b == y) and abs(a - x) + abs(b - y) < best:
            best, answer = abs(a - x) + abs(b - y), i
    return answer
