from heapq import nlargest

def kth_largest_value(matrix: list[list[int]], k: int) -> int:
    values = []
    above = [0] * len(matrix[0])
    for row in matrix:
        running = 0
        for c, v in enumerate(row):
            running ^= v
            above[c] ^= running
            values.append(above[c])
    return nlargest(k, values)[-1]
