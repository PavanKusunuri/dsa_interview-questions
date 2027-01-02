def max_consistent_columns(grid: list[list[int]], limit: int) -> int:
    columns = list(zip(*grid))
    best = []
    for j, column in enumerate(columns):
        length = 1
        for i in range(j):
            if best[i] >= length and all(abs(a - b) <= limit for a, b in zip(columns[i], column)):
                length = best[i] + 1
        best.append(length)
    return max(best)
