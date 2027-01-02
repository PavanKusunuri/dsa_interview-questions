from functools import lru_cache

def ways(pizza: list[str], k: int) -> int:
    MOD = 10**9 + 7
    rows, cols = len(pizza), len(pizza[0])
    apples = [[0] * (cols + 1) for _ in range(rows + 1)]
    for r in range(rows - 1, -1, -1):
        for c in range(cols - 1, -1, -1):
            apples[r][c] = (pizza[r][c] == "A") + apples[r + 1][c] + apples[r][c + 1] - apples[r + 1][c + 1]

    @lru_cache(None)
    def count(r, c, pieces):
        if pieces == 1:
            return int(apples[r][c] > 0)
        total = 0
        for i in range(r + 1, rows):
            if apples[r][c] > apples[i][c]:
                total += count(i, c, pieces - 1)
        for j in range(c + 1, cols):
            if apples[r][c] > apples[r][j]:
                total += count(r, j, pieces - 1)
        return total % MOD

    return count(0, 0, k)
