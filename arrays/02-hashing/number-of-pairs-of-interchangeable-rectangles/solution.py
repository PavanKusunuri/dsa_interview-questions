from collections import Counter
from math import gcd

def interchangeable_rectangles(rectangles: list[list[int]]) -> int:
    seen = Counter()
    total = 0
    for w, h in rectangles:
        g = gcd(w, h)
        key = (w // g, h // g)
        total += seen[key]
        seen[key] += 1
    return total
