def matrix_sum_queries(n: int, queries: list[list[int]]) -> int:
    done = (set(), set())
    total = 0
    for kind, index, value in reversed(queries):
        if index not in done[kind]:
            done[kind].add(index)
            total += value * (n - len(done[1 - kind]))
    return total
