def min_days(grid: list[list[int]]) -> int:
    land = {(r, c) for r, row in enumerate(grid) for c, v in enumerate(row) if v}

    def connected(cells):
        if not cells:
            return False
        start = next(iter(cells))
        seen, stack = {start}, [start]
        while stack:
            r, c = stack.pop()
            for nb in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if nb in cells and nb not in seen:
                    seen.add(nb)
                    stack.append(nb)
        return len(seen) == len(cells)

    if not connected(land):
        return 0
    if any(not connected(land - {cell}) for cell in land):
        return 1
    return 2
