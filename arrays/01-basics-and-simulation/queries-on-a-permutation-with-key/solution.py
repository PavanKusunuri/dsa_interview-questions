def process_queries(queries: list[int], m: int) -> list[int]:
    order = list(range(1, m + 1))
    result = []
    for q in queries:
        i = order.index(q)
        result.append(i)
        order.insert(0, order.pop(i))
    return result
