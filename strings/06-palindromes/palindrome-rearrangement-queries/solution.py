def can_make_palindrome_queries(s: str, queries: list[list[int]]) -> list[bool]:
    n = len(s)
    half = n // 2
    left, right = s[:half], s[half:][::-1]

    def prefixes(word: str) -> list[list[int]]:
        rows = [[0] * 26]
        for c in word:
            row = rows[-1][:]
            row[ord(c) - 97] += 1
            rows.append(row)
        return rows

    pl, pr = prefixes(left), prefixes(right)
    wrong = [0]
    for a, b in zip(left, right):
        wrong.append(wrong[-1] + (a != b))

    def count(p: list[list[int]], i: int, j: int) -> list[int]:
        return [y - x for x, y in zip(p[i], p[j])]

    def bad(i: int, j: int) -> int:
        return wrong[j] - wrong[i] if j > i else 0

    def overlap(l1, r1, p1, l2, r2, p2) -> bool:
        first = [x - y for x, y in zip(count(p1, l1, r1), count(p2, l1, l2))]
        second = [x - y for x, y in zip(count(p2, l2, r2), count(p1, r1, r2))]
        return min(first) >= 0 and first == second

    def check(a: int, b: int, c: int, d: int) -> bool:
        l1, r1, l2, r2 = a, b + 1, n - 1 - d, n - c
        covered = bad(l1, r1) + bad(l2, r2) - bad(max(l1, l2), min(r1, r2))
        if covered != wrong[half]:
            return False
        if l1 <= l2 and r2 <= r1:
            return count(pl, l1, r1) == count(pr, l1, r1)
        if l2 <= l1 and r1 <= r2:
            return count(pl, l2, r2) == count(pr, l2, r2)
        if r1 <= l2 or r2 <= l1:
            return count(pl, l1, r1) == count(pr, l1, r1) and count(pl, l2, r2) == count(pr, l2, r2)
        if l1 < l2:
            return overlap(l1, r1, pl, l2, r2, pr)
        return overlap(l2, r2, pr, l1, r1, pl)

    return [check(*q) for q in queries]
