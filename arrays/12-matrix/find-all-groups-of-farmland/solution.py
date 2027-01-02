def find_farmland(land: list[list[int]]) -> list[list[int]]:
    rows, cols = len(land), len(land[0])
    result = []
    for r in range(rows):
        for c in range(cols):
            if land[r][c] and not (r and land[r - 1][c]) and not (c and land[r][c - 1]):
                bottom, right = r, c
                while bottom + 1 < rows and land[bottom + 1][c]:
                    bottom += 1
                while right + 1 < cols and land[r][right + 1]:
                    right += 1
                result.append([r, c, bottom, right])
    return result
