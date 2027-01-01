def itoa(num: int, base: int) -> str:
    digits = "0123456789abcdefghijklmnopqrstuvwxyz"
    if num == 0:
        return "0"
    n, out = abs(num), []
    while n:
        n, r = divmod(n, base)
        out.append(digits[r])
    return ("-" if num < 0 else "") + "".join(reversed(out))
