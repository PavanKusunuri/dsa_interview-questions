def min_insertions(s: str) -> int:
    row = [0] * (len(s) + 1)
    for a in s:
        diagonal = 0
        for j, b in enumerate(reversed(s), 1):
            above = row[j]
            row[j] = diagonal + 1 if a == b else max(above, row[j - 1])
            diagonal = above
    return len(s) - row[-1]
