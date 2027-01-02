from heapq import heappush, heappop

def max_points(grid: list[list[int]], queries: list[int]) -> list[int]:
    rows, cols = len(grid), len(grid[0])
    heap, seen = [(grid[0][0], 0, 0)], {(0, 0)}
    result = [0] * len(queries)
    count = 0
    for q, i in sorted((q, i) for i, q in enumerate(queries)):
        while heap and heap[0][0] < q:
            _, r, c = heappop(heap)
            count += 1
            for x, y in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if 0 <= x < rows and 0 <= y < cols and (x, y) not in seen:
                    seen.add((x, y))
                    heappush(heap, (grid[x][y], x, y))
        result[i] = count
    return result
