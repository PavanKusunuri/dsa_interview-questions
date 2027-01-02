class NumMatrix:
    def __init__(self, matrix):
        self.p = [[0] * (len(matrix[0]) + 1) for _ in range(len(matrix) + 1)]
        for r, row in enumerate(matrix):
            for c, x in enumerate(row):
                self.p[r + 1][c + 1] = x + self.p[r][c + 1] + self.p[r + 1][c] - self.p[r][c]

    def sum_region(self, row1, col1, row2, col2):
        p = self.p
        return p[row2 + 1][col2 + 1] - p[row1][col2 + 1] - p[row2 + 1][col1] + p[row1][col1]
