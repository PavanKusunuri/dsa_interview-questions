def spiral_order(matrix: list[list[int]]) -> list[int]:
    top, bottom, left, right = 0, len(matrix) - 1, 0, len(matrix[0]) - 1
    result = []
    while top <= bottom and left <= right:
        result += matrix[top][left:right + 1]
        result += [matrix[r][right] for r in range(top + 1, bottom + 1)]
        if top < bottom and left < right:
            result += [matrix[bottom][c] for c in range(right - 1, left - 1, -1)]
            result += [matrix[r][left] for r in range(bottom - 1, top, -1)]
        top, bottom, left, right = top + 1, bottom - 1, left + 1, right - 1
    return result
