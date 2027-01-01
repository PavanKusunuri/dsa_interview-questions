def find_the_longest_substring(s: str) -> int:
    first = {0: -1}
    mask = best = 0
    for i, c in enumerate(s):
        if c in "aeiou":
            mask ^= 1 << "aeiou".index(c)
        best = max(best, i - first.setdefault(mask, i))
    return best
