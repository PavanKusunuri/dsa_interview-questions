def number_of_nodes(n, queries):
    value = [0] * (n + 1)
    for q in queries:
        value[q] ^= 1
    for node in range(2, n + 1):
        value[node] ^= value[node // 2]
    return sum(value)
