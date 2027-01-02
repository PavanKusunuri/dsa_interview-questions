def missing_rolls(rolls: list[int], mean: int, n: int) -> list[int]:
    need = mean * (len(rolls) + n) - sum(rolls)
    if not n <= need <= 6 * n:
        return []
    base, extra = divmod(need, n)
    return [base + 1] * extra + [base] * (n - extra)
