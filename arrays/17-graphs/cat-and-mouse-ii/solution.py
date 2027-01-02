def can_mouse_win(grid: list[str], cat_jump: int, mouse_jump: int) -> bool:
    rows, cols = len(grid), len(grid[0])
    at = {ch: r * cols + c for r, row in enumerate(grid) for c, ch in enumerate(row)}
    food = at["F"]

    def reach(cell, jump):
        r, c = divmod(cell, cols)
        result = [cell]
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            for k in range(1, jump + 1):
                i, j = r + dr * k, c + dc * k
                if not (0 <= i < rows and 0 <= j < cols) or grid[i][j] == "#":
                    break
                result.append(i * cols + j)
        return result

    open_cells = [r * cols + c for r in range(rows) for c in range(cols) if grid[r][c] != "#"]
    moves = [{x: reach(x, mouse_jump) for x in open_cells}, {x: reach(x, cat_jump) for x in open_cells}]
    winner, degree, queue = {}, {}, []
    for m in open_cells:
        for c in open_cells:
            for turn in (0, 1):
                state = (m, c, turn)
                degree[state] = len(moves[turn][c if turn else m])
                if m == c or c == food:
                    winner[state] = 1
                    queue.append(state)
                elif m == food:
                    winner[state] = 0
                    queue.append(state)
    for m, c, turn in queue:
        result = winner[m, c, turn]
        mover = turn ^ 1  # who moved to get here: 0 mouse, 1 cat
        for x in moves[mover][c if mover else m]:
            before = (m, x, 1) if mover else (x, c, 0)
            if before in winner:
                continue
            degree[before] -= 1
            if result == mover or not degree[before]:
                winner[before] = result
                queue.append(before)
    return winner.get((at["M"], at["C"], 0), 1) == 0
