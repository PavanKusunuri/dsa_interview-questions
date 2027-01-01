def shortest_to_char(s: str, c: str) -> list[int]:
    result = [len(s)] * len(s)
    for order in (range(len(s)), range(len(s) - 1, -1, -1)):
        last = None
        for i in order:
            if s[i] == c:
                last = i
            if last is not None:
                result[i] = min(result[i], abs(i - last))
    return result
