from functools import lru_cache

def longest_increasing_path(matrix: list[list[int]]) -> int:
    rows, cols = len(matrix), len(matrix[0])

    @lru_cache(None)
    def length(r, c):
        best = 1
        for i, j in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= i < rows and 0 <= j < cols and matrix[i][j] > matrix[r][c]:
                best = max(best, 1 + length(i, j))
        return best

    return max(length(r, c) for r in range(rows) for c in range(cols))
