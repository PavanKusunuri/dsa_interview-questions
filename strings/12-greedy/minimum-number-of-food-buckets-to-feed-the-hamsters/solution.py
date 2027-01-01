def minimum_buckets(hamsters: str) -> int:
    cells, count = list(hamsters), 0
    for i, c in enumerate(cells):
        if c != "H" or (i and cells[i - 1] == "B"):
            continue
        if i + 1 < len(cells) and cells[i + 1] == ".":
            cells[i + 1] = "B"
        elif i and cells[i - 1] == ".":
            cells[i - 1] = "B"
        else:
            return -1
        count += 1
    return count
