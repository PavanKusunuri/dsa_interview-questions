def min_insertions_balance(s: str) -> int:
    inserted = need = 0
    for c in s:
        if c == "(":
            if need % 2:
                inserted += 1
                need -= 1
            need += 2
        else:
            need -= 1
            if need < 0:
                inserted += 1
                need = 1
    return inserted + need
