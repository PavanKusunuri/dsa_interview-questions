def possible_to_stamp(grid: list[list[int]], stamp_height: int, stamp_width: int) -> bool:
    rows, cols = len(grid), len(grid[0])
    filled = [[0] * (cols + 1) for _ in range(rows + 1)]
    for r in range(rows):
        for c in range(cols):
            filled[r + 1][c + 1] = filled[r][c + 1] + filled[r + 1][c] - filled[r][c] + grid[r][c]
    change = [[0] * (cols + 1) for _ in range(rows + 1)]
    for r in range(rows - stamp_height + 1):
        for c in range(cols - stamp_width + 1):
            r2, c2 = r + stamp_height, c + stamp_width
            if filled[r2][c2] - filled[r][c2] - filled[r2][c] + filled[r][c] == 0:
                change[r][c] += 1
                change[r2][c] -= 1
                change[r][c2] -= 1
                change[r2][c2] += 1
    above = [0] * cols
    for r in range(rows):
        running = 0
        for c in range(cols):
            running += change[r][c]
            above[c] += running
            if not grid[r][c] and not above[c]:
                return False
    return True
