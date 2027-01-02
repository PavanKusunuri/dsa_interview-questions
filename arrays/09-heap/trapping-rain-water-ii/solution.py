from heapq import heappush, heappop, heapify

def trap_rain_water(height_map: list[list[int]]) -> int:
    rows, cols = len(height_map), len(height_map[0])
    heap = [(height_map[r][c], r, c) for r in range(rows) for c in range(cols)
            if r in (0, rows - 1) or c in (0, cols - 1)]
    heapify(heap)
    seen = {(r, c) for _, r, c in heap}
    water = 0
    while heap:
        level, r, c = heappop(heap)
        for i, j in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= i < rows and 0 <= j < cols and (i, j) not in seen:
                seen.add((i, j))
                water += max(0, level - height_map[i][j])
                heappush(heap, (max(level, height_map[i][j]), i, j))
    return water
