def generate(num_rows: int) -> list[list[int]]:
    rows = [[1]]
    for _ in range(num_rows - 1):
        previous = rows[-1]
        rows.append([a + b for a, b in zip([0] + previous, previous + [0])])
    return rows
