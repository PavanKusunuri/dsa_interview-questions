def shortest_superstring(s1: str, s2: str) -> str:
    def join(a: str, b: str) -> str:
        if b in a:
            return a
        for k in range(min(len(a), len(b)), -1, -1):
            if a.endswith(b[:k]):
                return a + b[k:]

    return min(join(s1, s2), join(s2, s1), key=len)
