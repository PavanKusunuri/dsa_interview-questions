from collections import defaultdict

def query_conversions(conversions, queries):
    MOD = 10**9 + 7
    graph = defaultdict(list)
    for source, target, factor in conversions:
        graph[source].append((target, factor))
    value = {0: 1}
    order = [0]
    for node in order:
        for other, factor in graph[node]:
            value[other] = value[node] * factor % MOD
            order.append(other)
    return [value[b] * pow(value[a], MOD - 2, MOD) % MOD for a, b in queries]
