def find_permutation_difference(s: str, t: str) -> int:
    where = {c: i for i, c in enumerate(t)}
    return sum(abs(i - where[c]) for i, c in enumerate(s))
