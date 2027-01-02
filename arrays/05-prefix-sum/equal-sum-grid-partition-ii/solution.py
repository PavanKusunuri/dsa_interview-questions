def can_partition_grid(grid: list[list[int]]) -> bool:
    total = sum(map(sum, grid))

    def check(g):
        width = len(g[0])
        seen = set()
        running = 0
        for i in range(len(g) - 1):
            seen.update(g[i])
            running += sum(g[i])
            extra = 2 * running - total
            if extra == 0:
                return True
            if extra < 0:
                continue
            if width == 1:
                if extra in (g[0][0], g[i][0]):
                    return True
            elif i == 0:
                if extra in (g[0][0], g[0][-1]):
                    return True
            elif extra in seen:
                return True
        return False

    turned = [list(col) for col in zip(*grid)]
    return any(check(g) for g in (grid, grid[::-1], turned, turned[::-1]))
