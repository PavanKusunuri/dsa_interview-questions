def find_lex_smallest_string(s: str, a: int, b: int) -> str:
    seen, queue = {s}, [s]
    for current in queue:
        added = "".join(str((int(c) + a) % 10) if i % 2 else c for i, c in enumerate(current))
        for nxt in (added, current[-b:] + current[:-b]):
            if nxt not in seen:
                seen.add(nxt)
                queue.append(nxt)
    return min(seen)
