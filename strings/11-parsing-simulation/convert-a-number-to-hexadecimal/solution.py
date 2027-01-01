def to_hex(num: int) -> str:
    num &= 0xFFFFFFFF
    result = ""
    while True:
        result = "0123456789abcdef"[num & 15] + result
        num >>= 4
        if not num:
            return result
