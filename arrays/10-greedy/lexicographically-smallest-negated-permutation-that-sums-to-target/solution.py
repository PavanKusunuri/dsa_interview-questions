def lex_smallest_negated_perm(n: int, target: int) -> list[int]:
    spare = n * (n + 1) // 2 - target
    if spare < 0 or spare % 2 or spare > n * (n + 1):
        return []
    need = spare // 2
    result = []
    for x in range(n, 0, -1):
        if x <= need:
            need -= x
            result.append(-x)
        else:
            result.append(x)
    return sorted(result)
