from collections import defaultdict

def count_points(rings: str) -> int:
    rods = defaultdict(set)
    for colour, rod in zip(rings[::2], rings[1::2]):
        rods[rod].add(colour)
    return sum(len(colours) == 3 for colours in rods.values())
