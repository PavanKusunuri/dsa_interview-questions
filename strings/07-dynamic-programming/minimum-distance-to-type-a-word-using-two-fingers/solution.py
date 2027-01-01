def minimum_distance(word: str) -> int:
    def distance(a: int, b: int) -> int:
        return abs(a // 6 - b // 6) + abs(a % 6 - b % 6)

    codes = [ord(c) - ord("A") for c in word]
    saved, total = [0] * 26, 0
    for a, b in zip(codes, codes[1:]):
        step = distance(a, b)
        total += step
        saved[a] = max(saved[k] + step - distance(k, b) for k in range(26))
    return total - max(saved)
