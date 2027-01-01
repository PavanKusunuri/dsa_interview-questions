def z_search(text: str, pattern: str) -> list[int]:
    s = pattern + "\0" + text
    z = [0] * len(s)
    left = right = 0
    for i in range(1, len(s)):
        if i < right:
            z[i] = min(right - i, z[i - left])
        while i + z[i] < len(s) and s[z[i]] == s[i + z[i]]:
            z[i] += 1
        if i + z[i] > right:
            left, right = i, i + z[i]
    m = len(pattern)
    return [i - m - 1 for i in range(m + 1, len(s)) if m and z[i] == m]
