def longest_balanced_abc(s: str) -> int:
    best = run = 0
    for i, c in enumerate(s):
        run = run + 1 if i and c == s[i - 1] else 1
        best = max(best, run)
    for x, y in (("a", "b"), ("a", "c"), ("b", "c")):
        seen, balance = {0: -1}, 0
        for i, c in enumerate(s):
            if c != x and c != y:
                seen, balance = {0: i}, 0
                continue
            balance += 1 if c == x else -1
            if balance in seen:
                best = max(best, i - seen[balance])
            else:
                seen[balance] = i
    first = {(0, 0): -1}
    a = b = c3 = 0
    for i, c in enumerate(s):
        a += c == "a"
        b += c == "b"
        c3 += c == "c"
        key = (a - b, a - c3)
        if key in first:
            best = max(best, i - first[key])
        else:
            first[key] = i
    return best
