def chalk_replacer(chalk: list[int], k: int) -> int:
    k %= sum(chalk)
    for i, c in enumerate(chalk):
        if k < c:
            return i
        k -= c
