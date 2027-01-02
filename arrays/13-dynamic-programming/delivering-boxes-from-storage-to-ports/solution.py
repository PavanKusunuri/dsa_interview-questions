from collections import deque
from itertools import accumulate

def box_delivering(boxes: list[list[int]], ports_count: int, max_boxes: int, max_weight: int) -> int:
    n = len(boxes)
    weight = [0, *accumulate(w for _, w in boxes)]
    changes = [0, 0]
    for i in range(1, n):
        changes.append(changes[-1] + (boxes[i][0] != boxes[i - 1][0]))
    changes.append(changes[-1])
    window = deque([(0, -changes[1])])  # (start, best[start] - changes[start + 1])
    best = [0] * (n + 1)
    for i in range(1, n + 1):
        while i - window[0][0] > max_boxes or weight[i] - weight[window[0][0]] > max_weight:
            window.popleft()
        best[i] = window[0][1] + changes[i] + 2
        value = best[i] - changes[i + 1]
        while window and window[-1][1] >= value:
            window.pop()
        window.append((i, value))
    return best[n]
