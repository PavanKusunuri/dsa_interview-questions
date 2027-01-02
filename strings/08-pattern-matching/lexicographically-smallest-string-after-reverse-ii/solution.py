def smallest_after_reverse(s: str) -> str:
    n = len(s)
    text = s + s[::-1]
    mod, base = (1 << 61) - 1, 131542
    prefix, power = [0], [1]
    for c in text:
        prefix.append((prefix[-1] * base + ord(c)) % mod)
        power.append(power[-1] * base % mod)

    def piece(start: int, length: int) -> int:
        return (prefix[start + length] - prefix[start] * power[length]) % mod

    def head(cand: tuple, length: int) -> int:
        a, la, b = cand
        if length <= la:
            return piece(a, length)
        return (piece(a, la) * power[length - la] + piece(b, length - la)) % mod

    def letter(cand: tuple, i: int) -> str:
        a, la, b = cand
        return text[a + i] if i < la else text[b + i - la]

    def smaller(x: tuple, y: tuple) -> bool:
        low, high = 0, n
        while low < high:
            mid = (low + high + 1) // 2
            if head(x, mid) == head(y, mid):
                low = mid
            else:
                high = mid - 1
        return low < n and letter(x, low) < letter(y, low)

    best = (0, n, 0)
    for k in range(1, n + 1):
        for cand in ((2 * n - k, k, k), (0, n - k, n)):
            if smaller(cand, best):
                best = cand
    a, la, b = best
    return text[a:a + la] + text[b:b + n - la]
