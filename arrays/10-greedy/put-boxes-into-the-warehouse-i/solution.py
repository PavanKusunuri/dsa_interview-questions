from itertools import accumulate

def max_boxes_in_warehouse(boxes, warehouse):
    heights = list(accumulate(warehouse, min))
    placed = 0
    boxes = sorted(boxes)
    for height in reversed(heights):
        if placed < len(boxes) and boxes[placed] <= height:
            placed += 1
    return placed
