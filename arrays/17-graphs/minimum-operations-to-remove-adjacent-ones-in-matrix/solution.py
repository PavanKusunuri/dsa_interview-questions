def minimum_operations(grid):
    m, n = len(grid), len(grid[0])
    partner = {}

    def augment(cell, visited):
        r, c = cell
        for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= a < m and 0 <= b < n and grid[a][b] and (a, b) not in visited:
                visited.add((a, b))
                if (a, b) not in partner or augment(partner[a, b], visited):
                    partner[a, b] = cell
                    return True
        return False

    return sum(augment((r, c), set()) for r in range(m) for c in range(n) if grid[r][c] and (r + c) % 2 == 0)
