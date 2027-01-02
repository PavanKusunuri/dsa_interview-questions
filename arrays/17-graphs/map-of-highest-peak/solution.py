from collections import deque

def highest_peak(is_water: list[list[int]]) -> list[list[int]]:
    rows, cols = len(is_water), len(is_water[0])
    height = [[0 if v else -1 for v in row] for row in is_water]
    queue = deque((r, c) for r in range(rows) for c in range(cols) if is_water[r][c])
    while queue:
        r, c = queue.popleft()
        for i, j in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= i < rows and 0 <= j < cols and height[i][j] < 0:
                height[i][j] = height[r][c] + 1
                queue.append((i, j))
    return height
