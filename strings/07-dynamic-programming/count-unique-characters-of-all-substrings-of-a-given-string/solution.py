def unique_letter_string(s: str) -> int:
    positions: dict[str, list[int]] = {}
    for i, c in enumerate(s):
        positions.setdefault(c, [-1]).append(i)
    total = 0
    for index in positions.values():
        index.append(len(s))
        total += sum((index[k] - index[k - 1]) * (index[k + 1] - index[k])
                     for k in range(1, len(index) - 1))
    return total
