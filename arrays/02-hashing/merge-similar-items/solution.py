from collections import Counter

def merge_similar_items(items1: list[list[int]], items2: list[list[int]]) -> list[list[int]]:
    total = Counter()
    for value, weight in items1 + items2:
        total[value] += weight
    return [[v, total[v]] for v in sorted(total)]
