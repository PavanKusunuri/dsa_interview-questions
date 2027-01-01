def customers_turned_away(n: int, seq: str) -> int:
    seated, waiting = set(), set()
    turned = 0
    for c in seq:
        if c in seated:
            seated.remove(c)
        elif c in waiting:
            waiting.remove(c)
        elif len(seated) < n:
            seated.add(c)
        else:
            waiting.add(c)
            turned += 1
    return turned
