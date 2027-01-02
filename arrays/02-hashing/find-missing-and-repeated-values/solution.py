from collections import Counter

def find_missing_and_repeated_values(grid: list[list[int]]) -> list[int]:
    count = Counter(x for row in grid for x in row)
    size = len(grid) ** 2
    return [next(x for x in count if count[x] == 2), next(x for x in range(1, size + 1) if x not in count)]
