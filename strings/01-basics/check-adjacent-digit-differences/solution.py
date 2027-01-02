def is_adjacent_diff_at_most_two(s: str) -> bool:
    return all(abs(int(a) - int(b)) <= 2 for a, b in zip(s, s[1:]))
