def count_permutations(complexity: list[int]) -> int:
    first = complexity[0]
    if any(c <= first for c in complexity[1:]):
        return 0
    result = 1
    for i in range(2, len(complexity)):
        result = result * i % (10**9 + 7)
    return result
