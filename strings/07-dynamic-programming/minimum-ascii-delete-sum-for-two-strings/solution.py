def minimum_delete_sum(s1: str, s2: str) -> int:
    row = [0] * (len(s2) + 1)
    for a in s1:
        diagonal = 0
        for j, b in enumerate(s2, 1):
            above = row[j]
            row[j] = diagonal + ord(a) if a == b else max(above, row[j - 1])
            diagonal = above
    return sum(map(ord, s1 + s2)) - 2 * row[-1]
