def max_height(cuboids: list[list[int]]) -> int:
    boxes = sorted(sorted(c) for c in cuboids)
    best = []
    for i, box in enumerate(boxes):
        below = max((best[j] for j in range(i) if all(a <= b for a, b in zip(boxes[j], box))), default=0)
        best.append(below + box[2])
    return max(best)
