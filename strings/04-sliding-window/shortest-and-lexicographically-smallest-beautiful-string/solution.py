def shortest_beautiful_substring(s: str, k: int) -> str:
    ones = [i for i, c in enumerate(s) if c == "1"]
    options = [s[ones[i]:ones[i + k - 1] + 1] for i in range(len(ones) - k + 1)]
    return min(options, key=lambda t: (len(t), t), default="")
