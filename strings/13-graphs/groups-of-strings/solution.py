def group_strings(words: list[str]) -> list[int]:
    parent: dict[int, int] = {}
    size: dict[int, int] = {}
    for word in words:
        mask = 0
        for c in word:
            mask |= 1 << (ord(c) - ord("a"))
        parent[mask] = mask
        size[mask] = size.get(mask, 0) + 1

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    def union(a: int, b: int) -> None:
        a, b = find(a), find(b)
        if a != b:
            parent[b] = a
            size[a] += size[b]

    removed: dict[int, int] = {}
    for mask in list(parent):
        bits = mask
        while bits:
            low = bits & -bits
            bits -= low
            smaller = mask ^ low
            if smaller in parent:
                union(mask, smaller)
            union(mask, removed.setdefault(smaller, mask))
    roots = {find(x) for x in parent}
    return [len(roots), max(size[r] for r in roots)]
