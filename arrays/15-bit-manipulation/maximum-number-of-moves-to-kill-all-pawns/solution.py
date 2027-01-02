from functools import cache

def max_moves(kx: int, ky: int, positions: list[list[int]]) -> int:
    spots = [tuple(p) for p in positions] + [(kx, ky)]
    n = len(positions)

    def distances(start):
        seen = {start: 0}
        queue = [start]
        for x, y in queue:
            for dx, dy in ((1, 2), (2, 1), (-1, 2), (-2, 1), (1, -2), (2, -1), (-1, -2), (-2, -1)):
                cell = (x + dx, y + dy)
                if 0 <= cell[0] < 50 and 0 <= cell[1] < 50 and cell not in seen:
                    seen[cell] = seen[x, y] + 1
                    queue.append(cell)
        return [seen[s] for s in spots]

    table = [distances(s) for s in spots]

    @cache
    def play(mask, at):
        if not mask:
            return 0
        choose = max if (n - bin(mask).count("1")) % 2 == 0 else min
        return choose(table[at][j] + play(mask ^ 1 << j, j) for j in range(n) if mask >> j & 1)

    return play((1 << n) - 1, n)
