def partition_string(s: str) -> int:
    pieces, seen = 1, set()
    for c in s:
        if c in seen:
            pieces += 1
            seen.clear()
        seen.add(c)
    return pieces
