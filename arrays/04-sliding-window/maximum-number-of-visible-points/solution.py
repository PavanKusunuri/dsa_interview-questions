def visible_points(points: list[list[int]], angle: int, location: list[int]) -> int:
    from math import atan2, degrees
    x0, y0 = location
    angles, here = [], 0
    for x, y in points:
        if x == x0 and y == y0:
            here += 1
        else:
            angles.append(degrees(atan2(y - y0, x - x0)))
    angles.sort()
    angles += [a + 360 for a in angles]
    best = left = 0
    for right, a in enumerate(angles):
        while a - angles[left] > angle + 1e-9:
            left += 1
        best = max(best, right - left + 1)
    return best + here
