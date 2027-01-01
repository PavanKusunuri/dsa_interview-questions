def min_operations(s: str) -> int:
    mismatches = sum(int(c) != i % 2 for i, c in enumerate(s))
    return min(mismatches, len(s) - mismatches)
