def count_texts(pressed_keys: str) -> int:
    n = len(pressed_keys)
    dp = [1] + [0] * n
    for i in range(1, n + 1):
        key = pressed_keys[i - 1]
        for length in range(1, (4 if key in "79" else 3) + 1):
            if length > i or pressed_keys[i - length] != key:
                break
            dp[i] = (dp[i] + dp[i - length]) % (10**9 + 7)
    return dp[n]
