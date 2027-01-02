def result_grid(image: list[list[int]], threshold: int) -> list[list[int]]:
    m, n = len(image), len(image[0])
    total = [[0] * n for _ in range(m)]
    count = [[0] * n for _ in range(m)]
    for r in range(m - 2):
        for c in range(n - 2):
            cells = [(r + i, c + j) for i in range(3) for j in range(3)]
            smooth = all(
                abs(image[x][y] - image[x + dx][y + dy]) <= threshold
                for x, y in cells
                for dx, dy in ((1, 0), (0, 1))
                if x + dx < r + 3 and y + dy < c + 3
            )
            if smooth:
                average = sum(image[x][y] for x, y in cells) // 9
                for x, y in cells:
                    total[x][y] += average
                    count[x][y] += 1
    return [[total[r][c] // count[r][c] if count[r][c] else image[r][c] for c in range(n)] for r in range(m)]
