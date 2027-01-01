def smallest_equivalent_string(s1: str, s2: str, base_str: str) -> str:
    parent: dict[str, str] = {}

    def find(x: str) -> str:
        while parent.get(x, x) != x:
            x = parent[x]
        return x

    for a, b in zip(s1, s2):
        x, y = find(a), find(b)
        if x != y:
            parent[max(x, y)] = min(x, y)
    return "".join(map(find, base_str))
