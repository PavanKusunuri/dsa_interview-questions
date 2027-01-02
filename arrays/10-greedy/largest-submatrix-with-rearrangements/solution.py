def largest_submatrix(matrix: list[list[int]]) -> int:
    heights = [0] * len(matrix[0])
    best = 0
    for row in matrix:
        heights = [h + 1 if v else 0 for h, v in zip(heights, row)]
        for width, h in enumerate(sorted(heights, reverse=True), 1):
            best = max(best, width * h)
    return best
