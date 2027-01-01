from collections import defaultdict

def calc_equation(equations: list[list[str]], values: list[float],
                  queries: list[list[str]]) -> list[float]:
    graph = defaultdict(dict)
    for (a, b), value in zip(equations, values):
        graph[a][b] = value
        graph[b][a] = 1 / value

    def solve(source: str, target: str) -> float:
        if source not in graph or target not in graph:
            return -1.0
        stack, seen = [(source, 1.0)], {source}
        while stack:
            node, product = stack.pop()
            if node == target:
                return product
            for neighbour, weight in graph[node].items():
                if neighbour not in seen:
                    seen.add(neighbour)
                    stack.append((neighbour, product * weight))
        return -1.0

    return [solve(a, b) for a, b in queries]
