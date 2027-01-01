def min_starting_index(s: str, pattern: str) -> int:
    def z_function(text: str) -> list[int]:
        z, left, right = [0] * len(text), 0, 0
        for i in range(1, len(text)):
            if i < right:
                z[i] = min(right - i, z[i - left])
            while i + z[i] < len(text) and text[z[i]] == text[i + z[i]]:
                z[i] += 1
            if i + z[i] > right:
                left, right = i, i + z[i]
        return z

    n, m = len(s), len(pattern)
    front = z_function(pattern + "#" + s)[m + 1:]
    back = z_function(pattern[::-1] + "#" + s[::-1])[m + 1:]
    for i in range(n - m + 1):
        if front[i] + back[n - i - m] >= m - 1:
            return i
    return -1
