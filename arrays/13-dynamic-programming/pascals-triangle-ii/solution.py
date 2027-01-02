def get_row(row_index: int) -> list[int]:
    row = [1] + [0] * row_index
    for i in range(1, row_index + 1):
        for j in range(i, 0, -1):
            row[j] += row[j - 1]
    return row
