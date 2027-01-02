from collections import defaultdict

def assign_bikes(workers, bikes):
    buckets = defaultdict(list)
    for w, (x, y) in enumerate(workers):
        for b, (p, q) in enumerate(bikes):
            buckets[abs(x - p) + abs(y - q)].append((w, b))
    result = [-1] * len(workers)
    taken = set()
    for distance in sorted(buckets):
        for w, b in buckets[distance]:
            if result[w] < 0 and b not in taken:
                result[w] = b
                taken.add(b)
    return result
