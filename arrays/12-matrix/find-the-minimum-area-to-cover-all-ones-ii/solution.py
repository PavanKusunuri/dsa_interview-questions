from math import inf

def minimum_sum(grid: list[list[int]]) -> int:
    def solve(g):
        rows, cols = len(g), len(g[0])

        def box(r1, r2, c1, c2):
            cells = [(r, c) for r in range(r1, r2) for c in range(c1, c2) if g[r][c]]
            if not cells:
                return inf
            xs = [r for r, _ in cells]
            ys = [c for _, c in cells]
            return (max(xs) - min(xs) + 1) * (max(ys) - min(ys) + 1)

        best = inf
        for i in range(1, rows):
            top, bottom = box(0, i, 0, cols), box(i, rows, 0, cols)
            for j in range(1, cols):
                best = min(best, top + box(i, rows, 0, j) + box(i, rows, j, cols))
                best = min(best, bottom + box(0, i, 0, j) + box(0, i, j, cols))
            for j in range(i + 1, rows):
                best = min(best, top + box(i, j, 0, cols) + box(j, rows, 0, cols))
        return best

    return min(solve(grid), solve([list(col) for col in zip(*grid)]))
