def most_visited(n: int, rounds: list[int]) -> list[int]:
    start, end = rounds[0], rounds[-1]
    if start <= end:
        return list(range(start, end + 1))
    return [*range(1, end + 1), *range(start, n + 1)]
