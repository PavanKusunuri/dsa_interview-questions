from itertools import groupby

def is_decomposable(s: str) -> bool:
    remainders = [sum(1 for _ in g) % 3 for _, g in groupby(s)]
    return 1 not in remainders and remainders.count(2) == 1
