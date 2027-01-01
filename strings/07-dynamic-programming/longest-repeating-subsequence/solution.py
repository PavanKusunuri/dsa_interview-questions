def longest_repeating_subsequence(s: str) -> int:
    row = [0] * (len(s) + 1)
    for i, a in enumerate(s):
        diagonal = 0
        for j, b in enumerate(s):
            above = row[j + 1]
            row[j + 1] = diagonal + 1 if a == b and i != j else max(above, row[j])
            diagonal = above
    return row[-1]
