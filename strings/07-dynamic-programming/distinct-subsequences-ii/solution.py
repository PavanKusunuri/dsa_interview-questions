def distinct_subseq_ii(s: str) -> int:
    ends: dict[str, int] = {}
    for c in s:
        ends[c] = (sum(ends.values()) + 1) % 1_000_000_007
    return sum(ends.values()) % 1_000_000_007
