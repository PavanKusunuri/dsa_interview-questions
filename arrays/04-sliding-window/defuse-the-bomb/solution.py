def decrypt(code: list[int], k: int) -> list[int]:
    n = len(code)
    start = 1 if k > 0 else n + k
    total = sum(code[(start + i) % n] for i in range(abs(k)))
    result = []
    for i in range(n):
        result.append(total)
        total += code[(start + i + abs(k)) % n] - code[(start + i) % n]
    return result
