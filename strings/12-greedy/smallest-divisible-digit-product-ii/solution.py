def smallest_number_with_product(num: str, t: int) -> str:
    need = []
    for p in (2, 3, 5, 7):
        e = 0
        while t % p == 0:
            t //= p
            e += 1
        need.append(e)
    if t > 1:
        return "-1"
    gives = [(0, 0, 0, 0), (0, 0, 0, 0), (1, 0, 0, 0), (0, 1, 0, 0), (2, 0, 0, 0),
             (0, 0, 1, 0), (1, 1, 0, 0), (0, 0, 0, 1), (3, 0, 0, 0), (0, 2, 0, 0)]

    def minus(left: tuple, d: int) -> tuple:
        return tuple(max(0, x - y) for x, y in zip(left, gives[d]))

    def fewest(left: tuple) -> int:
        a, b, c, d = left
        threes, a = divmod(a, 3)
        nines, b = divmod(b, 2)
        extra = b if a == 0 else 1 if a == 1 else 1 + b
        return c + d + threes + nines + extra

    def smallest(left: tuple, length: int) -> str:
        result = []
        for remaining in range(length - 1, -1, -1):
            for d in range(1, 10):
                after = minus(left, d)
                if fewest(after) <= remaining:
                    result.append(str(d))
                    left = after
                    break
        return "".join(result)

    n = len(num)
    zero = num.find("0")
    zero = n if zero < 0 else zero
    prefix = [tuple(need)]
    for c in num[:zero]:
        prefix.append(minus(prefix[-1], int(c)))
    if zero == n and not any(prefix[n]):
        return num
    for i in range(min(zero, n - 1), -1, -1):
        for d in range(int(num[i]) + 1, 10):
            left = minus(prefix[i], d)
            if fewest(left) <= n - 1 - i:
                return num[:i] + str(d) + smallest(left, n - 1 - i)
    return smallest(tuple(need), max(n + 1, fewest(tuple(need))))
