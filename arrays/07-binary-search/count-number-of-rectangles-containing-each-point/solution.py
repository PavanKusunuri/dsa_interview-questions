from bisect import bisect_left

def count_rectangles(rectangles: list[list[int]], points: list[list[int]]) -> list[int]:
    lengths = [[] for _ in range(101)]
    for length, height in rectangles:
        lengths[height].append(length)
    for row in lengths:
        row.sort()
    return [sum(len(row) - bisect_left(row, x) for row in lengths[y:]) for x, y in points]
