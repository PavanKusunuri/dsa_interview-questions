def minimum_chairs(s: str) -> int:
    present = most = 0
    for c in s:
        present += 1 if c == "E" else -1
        most = max(most, present)
    return most
