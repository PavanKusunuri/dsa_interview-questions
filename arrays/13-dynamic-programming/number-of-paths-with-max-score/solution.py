from math import inf

def paths_with_max_score(board: list[str]) -> list[int]:
    n = len(board)
    MOD = 10**9 + 7
    best = [[(-inf, 0)] * (n + 1) for _ in range(n + 1)]
    for r in range(n - 1, -1, -1):
        for c in range(n - 1, -1, -1):
            ch = board[r][c]
            if ch == "X":
                continue
            if ch == "S":
                best[r][c] = (0, 1)
                continue
            options = (best[r + 1][c], best[r][c + 1], best[r + 1][c + 1])
            top = max(score for score, _ in options)
            ways = sum(w for score, w in options if score == top) % MOD
            if ways:
                best[r][c] = (top + (0 if ch == "E" else int(ch)), ways)
    score, ways = best[0][0]
    return [score, ways] if ways else [0, 0]
