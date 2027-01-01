def concat_hex36(n: int) -> str:
    digits = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"

    def convert(x: int, base: int) -> str:
        out = ""
        while x:
            x, r = divmod(x, base)
            out = digits[r] + out
        return out

    return convert(n * n, 16) + convert(n ** 3, 36)
