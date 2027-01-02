def is_convex(points):
    n = len(points)
    positive = negative = False
    for i in range(n):
        (ax, ay), (bx, by), (cx, cy) = points[i], points[(i + 1) % n], points[(i + 2) % n]
        turn = (bx - ax) * (cy - by) - (by - ay) * (cx - bx)
        positive |= turn > 0
        negative |= turn < 0
    return not (positive and negative)
