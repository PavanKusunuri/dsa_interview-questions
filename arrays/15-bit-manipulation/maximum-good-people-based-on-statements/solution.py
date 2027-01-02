def maximum_good(statements: list[list[int]]) -> int:
    n = len(statements)
    best = 0
    for mask in range(1 << n):
        size = bin(mask).count("1")
        if size > best and all(v == 2 or v == mask >> j & 1
                               for i in range(n) if mask >> i & 1
                               for j, v in enumerate(statements[i])):
            best = size
    return best
