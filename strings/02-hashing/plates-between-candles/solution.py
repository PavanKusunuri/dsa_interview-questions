def plates_between_candles(s: str, queries: list[list[int]]) -> list[int]:
    n = len(s)
    plates, left = [0], []
    last = -1
    for i, c in enumerate(s):
        plates.append(plates[-1] + (c == "*"))
        last = i if c == "|" else last
        left.append(last)
    right, upcoming = [n] * n, n
    for i in range(n - 1, -1, -1):
        upcoming = i if s[i] == "|" else upcoming
        right[i] = upcoming
    result = []
    for a, b in queries:
        first, final = right[a], left[b]
        result.append(plates[final] - plates[first] if first < final else 0)
    return result
