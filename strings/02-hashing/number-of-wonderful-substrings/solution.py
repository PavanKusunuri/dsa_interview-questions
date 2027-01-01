def wonderful_substrings(word: str) -> int:
    count = [0] * 1024
    count[0] = 1
    mask = total = 0
    for c in word:
        mask ^= 1 << (ord(c) - ord("a"))
        total += count[mask] + sum(count[mask ^ (1 << b)] for b in range(10))
        count[mask] += 1
    return total
