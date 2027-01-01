def is_solvable(words: list[str], result: str) -> bool:
    if max(map(len, words)) > len(result):
        return False
    leading = {w[0] for w in words + [result] if len(w) > 1}
    rows, out = [w[::-1] for w in words], result[::-1]
    digit: dict[str, int] = {}
    used = [False] * 10

    def assign(c: str, d: int, then) -> bool:
        if used[d] or (d == 0 and c in leading):
            return False
        digit[c], used[d] = d, True
        ok = then()
        del digit[c]
        used[d] = False
        return ok

    def solve(col: int, row: int, total: int) -> bool:
        if col == len(out):
            return total == 0
        if row < len(rows):
            if col >= len(rows[row]):
                return solve(col, row + 1, total)
            c = rows[row][col]
            if c in digit:
                return solve(col, row + 1, total + digit[c])
            return any(assign(c, d, lambda: solve(col, row + 1, total + d)) for d in range(10))
        c, d = out[col], total % 10
        if c in digit:
            return digit[c] == d and solve(col + 1, 0, total // 10)
        return assign(c, d, lambda: solve(col + 1, 0, total // 10))

    return solve(0, 0, 0)
