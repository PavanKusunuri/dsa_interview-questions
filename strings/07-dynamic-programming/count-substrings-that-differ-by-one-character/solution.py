def count_substrings_one_diff(s: str, t: str) -> int:
    total = 0
    for shift in range(1 - len(s), len(t)):
        i, j = max(0, -shift), max(0, shift)
        same = starts = 0
        while i < len(s) and j < len(t):
            same += 1
            if s[i] != t[j]:
                starts, same = same, 0
            total += starts
            i, j = i + 1, j + 1
    return total
