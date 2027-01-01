def longest_common_substring(a: str, b: str) -> int:
    row, best = [0] * (len(b) + 1), 0
    for x in a:
        for j in range(len(b), 0, -1):
            row[j] = row[j - 1] + 1 if x == b[j - 1] else 0
            best = max(best, row[j])
    return best
