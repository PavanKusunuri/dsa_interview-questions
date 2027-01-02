def count_quadruples(first_string: str, second_string: str) -> int:
    last = {c: i for i, c in enumerate(second_string)}
    best, count, seen = float("inf"), 0, set()
    for i, c in enumerate(first_string):
        if c in seen or c not in last:
            continue
        seen.add(c)
        difference = i - last[c]
        if difference < best:
            best, count = difference, 1
        elif difference == best:
            count += 1
    return count
