def max_value_insert(n: str, x: int) -> str:
    negative = n[0] == "-"
    for i in range(1 if negative else 0, len(n)):
        if (int(n[i]) > x) if negative else (int(n[i]) < x):
            return n[:i] + str(x) + n[i:]
    return n + str(x)
