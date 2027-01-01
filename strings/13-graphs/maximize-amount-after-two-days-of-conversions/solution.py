from collections import defaultdict

def max_amount(initial_currency: str, pairs1: list[list[str]], rates1: list[float],
               pairs2: list[list[str]], rates2: list[float]) -> float:
    def amounts(pairs: list, rates: list) -> dict:
        graph = defaultdict(list)
        for (a, b), rate in zip(pairs, rates):
            graph[a].append((b, rate))
            graph[b].append((a, 1 / rate))
        value = {initial_currency: 1.0}
        queue = [initial_currency]
        for u in queue:
            for v, rate in graph[u]:
                if v not in value:
                    value[v] = value[u] * rate
                    queue.append(v)
        return value

    first, second = amounts(pairs1, rates1), amounts(pairs2, rates2)
    return round(max(first[c] / second[c] for c in first if c in second), 5)
