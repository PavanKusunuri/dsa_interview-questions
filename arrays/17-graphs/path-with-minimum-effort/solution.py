from heapq import heappush, heappop
from math import inf

def minimum_effort_path(heights: list[list[int]]) -> int:
    rows, cols = len(heights), len(heights[0])
    best = {(0, 0): 0}
    heap = [(0, 0, 0)]
    while heap:
        effort, r, c = heappop(heap)
        if r == rows - 1 and c == cols - 1:
            return effort
        for i, j in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= i < rows and 0 <= j < cols:
                cost = max(effort, abs(heights[i][j] - heights[r][c]))
                if cost < best.get((i, j), inf):
                    best[i, j] = cost
                    heappush(heap, (cost, i, j))
