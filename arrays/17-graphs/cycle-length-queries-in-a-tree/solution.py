def cycle_length_queries(n: int, queries: list[list[int]]) -> list[int]:
    result = []
    for a, b in queries:
        length = 1
        while a != b:
            if a > b:
                a //= 2
            else:
                b //= 2
            length += 1
        result.append(length)
    return result
