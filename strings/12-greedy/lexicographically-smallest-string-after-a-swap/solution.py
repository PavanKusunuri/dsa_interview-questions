def get_smallest_by_swap(s: str) -> str:
    for i in range(len(s) - 1):
        a, b = int(s[i]), int(s[i + 1])
        if a > b and a % 2 == b % 2:
            return s[:i] + s[i + 1] + s[i] + s[i + 2:]
    return s
