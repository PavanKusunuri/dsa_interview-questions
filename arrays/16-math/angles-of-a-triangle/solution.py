import math

def internal_angles(sides: list[int]) -> list[float]:
    a, b, c = sorted(sides)
    if a + b <= c:
        return []
    first = math.degrees(math.acos((b * b + c * c - a * a) / (2 * b * c)))
    second = math.degrees(math.acos((a * a + c * c - b * b) / (2 * a * c)))
    return [first, second, 180 - first - second]
