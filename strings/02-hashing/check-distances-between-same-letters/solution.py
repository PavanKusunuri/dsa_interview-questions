def check_distances(s: str, distance: list[int]) -> bool:
    first: dict[str, int] = {}
    for i, c in enumerate(s):
        if c in first:
            if i - first[c] - 1 != distance[ord(c) - ord("a")]:
                return False
        else:
            first[c] = i
    return True
