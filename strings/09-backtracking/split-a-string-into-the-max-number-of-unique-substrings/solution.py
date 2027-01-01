def max_unique_split(s: str) -> int:
    used, best = set(), 0

    def backtrack(start: int) -> None:
        nonlocal best
        if len(used) + len(s) - start <= best:
            return
        if start == len(s):
            best = len(used)
            return
        for end in range(start + 1, len(s) + 1):
            piece = s[start:end]
            if piece not in used:
                used.add(piece)
                backtrack(end)
                used.remove(piece)

    backtrack(0)
    return best
