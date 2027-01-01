def maximum_number(num: str, change: list[int]) -> str:
    chars, started = list(num), False
    for i, c in enumerate(chars):
        d = int(c)
        if change[d] > d:
            chars[i] = str(change[d])
            started = True
        elif change[d] < d and started:
            break
    return "".join(chars)
