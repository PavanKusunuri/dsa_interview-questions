def image_smoother(img: list[list[int]]) -> list[list[int]]:
    rows, cols = len(img), len(img[0])

    def average(r, c):
        values = [img[i][j]
                  for i in range(max(r - 1, 0), min(r + 2, rows))
                  for j in range(max(c - 1, 0), min(c + 2, cols))]
        return sum(values) // len(values)

    return [[average(r, c) for c in range(cols)] for r in range(rows)]
