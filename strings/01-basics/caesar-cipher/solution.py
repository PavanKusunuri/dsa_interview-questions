def caesar_cipher(s: str, k: int) -> str:
    def shift(c: str) -> str:
        if not (c.isascii() and c.isalpha()):
            return c
        base = ord("a") if c.islower() else ord("A")
        return chr((ord(c) - base + k) % 26 + base)
    return "".join(map(shift, s))
