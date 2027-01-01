def min_changes_beautiful(s: str) -> int:
    return sum(s[i] != s[i + 1] for i in range(0, len(s), 2))
