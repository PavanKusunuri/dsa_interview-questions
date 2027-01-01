def equations_possible(equations: list[str]) -> bool:
    parent: dict[str, str] = {}

    def find(x: str) -> str:
        while parent.get(x, x) != x:
            x = parent[x]
        return x

    for e in equations:
        if e[1] == "=":
            parent[find(e[0])] = find(e[3])
    return all(find(e[0]) != find(e[3]) for e in equations if e[1] == "!")
