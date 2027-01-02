def count_sub_islands(grid1: list[list[int]], grid2: list[list[int]]) -> int:
    rows, cols = len(grid2), len(grid2[0])
    seen = set()
    count = 0
    for r in range(rows):
        for c in range(cols):
            if not grid2[r][c] or (r, c) in seen:
                continue
            seen.add((r, c))
            stack, inside = [(r, c)], True
            while stack:
                i, j = stack.pop()
                inside = inside and grid1[i][j] == 1
                for x, y in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):
                    if 0 <= x < rows and 0 <= y < cols and grid2[x][y] and (x, y) not in seen:
                        seen.add((x, y))
                        stack.append((x, y))
            count += inside
    return count
