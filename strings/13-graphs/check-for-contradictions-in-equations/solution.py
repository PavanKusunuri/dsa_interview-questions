def check_contradictions(equations: list[list[str]], values: list[float]) -> bool:
    parent: dict[str, str] = {}
    weight: dict[str, float] = {}

    def find(x: str) -> str:
        if x not in parent:
            parent[x], weight[x] = x, 1.0
        if parent[x] != x:
            root = find(parent[x])
            weight[x] *= weight[parent[x]]
            parent[x] = root
        return parent[x]

    for (a, b), value in zip(equations, values):
        root_a, root_b = find(a), find(b)
        ratio_a = weight[a] if a != root_a else 1.0
        ratio_b = weight[b] if b != root_b else 1.0
        if root_a != root_b:
            parent[root_a] = root_b
            weight[root_a] = value * ratio_b / ratio_a
        elif abs(ratio_a / ratio_b - value) >= 1e-5:
            return True
    return False
