def can_change(start: str, target: str) -> bool:
    n, i, j = len(start), 0, 0
    while True:
        while i < n and start[i] == "_":
            i += 1
        while j < n and target[j] == "_":
            j += 1
        if i == n or j == n:
            return i == j == n
        if start[i] != target[j] or (start[i] == "L" and i < j) or (start[i] == "R" and i > j):
            return False
        i += 1
        j += 1
