def min_valid_strings_large(words: list[str], target: str) -> int:
    mod, base = (1 << 61) - 1, 131542391
    longest = max(map(len, words))
    seen = [set() for _ in range(longest + 1)]
    for word in words:
        h = 0
        for length, c in enumerate(word, 1):
            h = (h * base + ord(c)) % mod
            seen[length].add(h)
    n = len(target)
    prefix, power = [0] * (n + 1), [1] * (n + 1)
    for i, c in enumerate(target):
        prefix[i + 1] = (prefix[i] * base + ord(c)) % mod
        power[i + 1] = power[i] * base % mod
    dp = [0] * (n + 1)
    length = 0
    for end in range(1, n + 1):
        length = min(length + 1, longest, end)
        while length and (prefix[end] - prefix[end - length] * power[length]) % mod not in seen[length]:
            length -= 1
        if not length:
            return -1
        dp[end] = dp[end - length] + 1
    return dp[n]
