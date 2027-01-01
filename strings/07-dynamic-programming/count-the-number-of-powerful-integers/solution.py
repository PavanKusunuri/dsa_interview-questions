def number_of_powerful_int(start: int, finish: int, limit: int, s: str) -> int:
    def upto(x: int) -> int:
        text = str(x)
        free = len(text) - len(s)
        if free < 0:
            return 0
        total = 0
        for i in range(free):
            d = int(text[i])
            total += min(d, limit + 1) * (limit + 1) ** (free - 1 - i)
            if d > limit:
                return total
        return total + (text[free:] >= s)

    return upto(finish) - upto(start - 1)
