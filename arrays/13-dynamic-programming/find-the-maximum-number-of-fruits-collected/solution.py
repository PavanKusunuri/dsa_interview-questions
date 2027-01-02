from math import inf

def max_collected_fruits(fruits: list[list[int]]) -> int:
    n = len(fruits)

    def side(g):
        best = [-inf] * (n + 1)
        best[n - 1] = g[0][n - 1]
        for r in range(1, n - 1):
            row = [-inf] * (n + 1)
            for c in range(max(r + 1, n - 1 - r), n):
                row[c] = g[r][c] + max(best[c - 1], best[c], best[c + 1])
            best = row
        return best[n - 1]

    return sum(fruits[i][i] for i in range(n)) + side(fruits) + side(list(zip(*fruits)))
