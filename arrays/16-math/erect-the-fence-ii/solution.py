from math import dist
from random import shuffle

def outer_trees(trees):
    def contains(circle, p):
        return dist(circle[:2], p) <= circle[2] + 1e-7

    def from_two(a, b):
        return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, dist(a, b) / 2]

    def from_three(a, b, c):
        ax, ay = b[0] - a[0], b[1] - a[1]
        bx, by = c[0] - a[0], c[1] - a[1]
        cross = 2 * (ax * by - ay * bx)
        if not cross:
            return max((from_two(a, b), from_two(a, c), from_two(b, c)), key=lambda circle: circle[2])
        x = (by * (ax * ax + ay * ay) - ay * (bx * bx + by * by)) / cross
        y = (ax * (bx * bx + by * by) - bx * (ax * ax + ay * ay)) / cross
        return [a[0] + x, a[1] + y, dist((0, 0), (x, y))]

    points = trees[:]
    shuffle(points)
    circle = [points[0][0], points[0][1], 0]
    for i, p in enumerate(points):
        if contains(circle, p):
            continue
        circle = [p[0], p[1], 0]
        for j, q in enumerate(points[:i]):
            if contains(circle, q):
                continue
            circle = from_two(p, q)
            for r in points[:j]:
                if not contains(circle, r):
                    circle = from_three(p, q, r)
    return circle
