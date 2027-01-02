def minimum_operations(grid):
    m, n = len(grid), len(grid[0])
    partner = {}

    def neighbours(cell):
        r, c = cell
        for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= a < m and 0 <= b < n and grid[a][b]:
                yield a, b

    def augment(start):
        # depth-first search for an augmenting path, with an explicit stack so nothing overflows
        visited, path, taken = set(), [(start, neighbours(start))], []
        while path:
            other = next((x for x in path[-1][1] if x not in visited), None)
            if other is None:
                path.pop()
                if taken:
                    taken.pop()
                continue
            visited.add(other)
            taken.append(other)
            if other not in partner:
                for (cell, _), matched in zip(path, taken):
                    partner[matched] = cell
                return True
            path.append((partner[other], neighbours(partner[other])))
        return False

    return sum(augment((r, c)) for r in range(m) for c in range(n) if grid[r][c] and (r + c) % 2 == 0)
