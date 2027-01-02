from collections import deque
from math import inf

def find_max_value_of_equation(points: list[list[int]], k: int) -> int:
    window = deque()  # (x, y - x), second value decreasing
    best = -inf
    for x, y in points:
        while window and x - window[0][0] > k:
            window.popleft()
        if window:
            best = max(best, x + y + window[0][1])
        while window and window[-1][1] <= y - x:
            window.pop()
        window.append((x, y - x))
    return best
