def prison_after_n_days(cells: list[int], n: int) -> list[int]:
    for _ in range((n - 1) % 14 + 1):
        cells = [0] + [int(cells[i - 1] == cells[i + 1]) for i in range(1, 7)] + [0]
    return cells
