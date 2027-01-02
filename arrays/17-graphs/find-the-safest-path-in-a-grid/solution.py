from heapq import heappush, heappop

def maximum_safeness_factor(grid: list[list[int]]) -> int:
    n = len(grid)
    far = [[-1] * n for _ in range(n)]
    queue = []
    for r in range(n):
        for c in range(n):
            if grid[r][c]:
                far[r][c] = 0
                queue.append((r, c))
    for r, c in queue:
        for x, y in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= x < n and 0 <= y < n and far[x][y] < 0:
                far[x][y] = far[r][c] + 1
                queue.append((x, y))
    heap, seen = [(-far[0][0], 0, 0)], {(0, 0)}
    while heap:
        safe, r, c = heappop(heap)
        if r == n - 1 and c == n - 1:
            return -safe
        for x, y in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= x < n and 0 <= y < n and (x, y) not in seen:
                seen.add((x, y))
                heappush(heap, (max(safe, -far[x][y]), x, y))
