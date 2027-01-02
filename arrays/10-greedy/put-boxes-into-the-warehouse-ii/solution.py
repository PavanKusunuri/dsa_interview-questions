from itertools import accumulate

def max_boxes_in_warehouse(boxes, warehouse):
    left = list(accumulate(warehouse, min))
    right = list(accumulate(reversed(warehouse), min))[::-1]
    boxes = sorted(boxes)
    placed = 0
    for height in sorted(map(max, left, right)):
        if placed < len(boxes) and boxes[placed] <= height:
            placed += 1
    return placed
