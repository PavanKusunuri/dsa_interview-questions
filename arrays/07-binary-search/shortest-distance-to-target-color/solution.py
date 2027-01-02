from bisect import bisect_left
from collections import defaultdict

def shortest_distance_color(colors, queries):
    where = defaultdict(list)
    for i, colour in enumerate(colors):
        where[colour].append(i)
    result = []
    for index, colour in queries:
        positions = where.get(colour, [])
        j = bisect_left(positions, index)
        near = positions[max(j - 1, 0):j + 1]
        result.append(min((abs(p - index) for p in near), default=-1))
    return result
