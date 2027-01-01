from collections import defaultdict
from itertools import combinations

def distinct_names(ideas: list[str]) -> int:
    groups = defaultdict(set)
    for word in ideas:
        groups[word[0]].add(word[1:])
    total = 0
    for a, b in combinations(groups.values(), 2):
        shared = len(a & b)
        total += 2 * (len(a) - shared) * (len(b) - shared)
    return total
