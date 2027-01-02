def shortest_sequence(rolls: list[int], k: int) -> int:
    seen, length = set(), 1
    for r in rolls:
        seen.add(r)
        if len(seen) == k:
            length += 1
            seen.clear()
    return length
