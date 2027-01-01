def print_vertically(s: str) -> list[str]:
    words = s.split()
    return ["".join(w[i] if i < len(w) else " " for w in words).rstrip()
            for i in range(max(map(len, words)))]
