from collections import Counter

def mirror_frequency(s: str) -> int:
    count = Counter(s)

    def mirror(c: str) -> str:
        if c.isdigit():
            return str(9 - int(c))
        return chr(ord("a") + ord("z") - ord(c))

    pairs = {min(c, mirror(c)) for c in count}
    return sum(abs(count[c] - count[mirror(c)]) for c in pairs)
