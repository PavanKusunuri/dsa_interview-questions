def count_letters(s: str) -> int:
    total = run = 0
    for i, c in enumerate(s):
        run = run + 1 if i and c == s[i - 1] else 1
        total += run
    return total
