def min_operations_boxes(boxes: str) -> list[int]:
    n = len(boxes)
    result = [0] * n
    for order in (range(n), range(n - 1, -1, -1)):
        balls = cost = 0
        for i in order:
            cost += balls
            result[i] += cost
            balls += boxes[i] == "1"
    return result
