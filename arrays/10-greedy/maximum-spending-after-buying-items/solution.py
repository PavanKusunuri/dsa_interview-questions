def max_spending(values: list[list[int]]) -> int:
    return sum(day * v for day, v in enumerate(sorted(x for row in values for x in row), 1))
