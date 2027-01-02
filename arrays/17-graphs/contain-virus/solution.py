def contain_virus(is_infected: list[list[int]]) -> int:
    grid = is_infected
    rows, cols = len(grid), len(grid[0])
    total = 0
    while True:
        seen, regions = set(), []
        for r in range(rows):
            for c in range(cols):
                if grid[r][c] != 1 or (r, c) in seen:
                    continue
                cells, threatened, walls = [(r, c)], set(), 0
                seen.add((r, c))
                for x, y in cells:
                    for i, j in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                        if not (0 <= i < rows and 0 <= j < cols):
                            continue
                        if grid[i][j] == 0:
                            threatened.add((i, j))
                            walls += 1
                        elif grid[i][j] == 1 and (i, j) not in seen:
                            seen.add((i, j))
                            cells.append((i, j))
                regions.append((len(threatened), walls, cells, threatened))
        if not regions:
            return total
        regions.sort(key=lambda region: region[0], reverse=True)
        worst = regions[0]
        if not worst[0]:
            return total
        total += worst[1]
        for x, y in worst[2]:
            grid[x][y] = -1
        for _, _, _, threatened in regions[1:]:
            for i, j in threatened:
                grid[i][j] = 1
