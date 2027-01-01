def length_after_transformations(s: str, t: int) -> int:
    mod = 10**9 + 7
    count = [0] * 26
    for c in s:
        count[ord(c) - 97] += 1
    for _ in range(t):
        z = count.pop()
        count.insert(0, z)
        count[1] = (count[1] + z) % mod
    return sum(count) % mod
