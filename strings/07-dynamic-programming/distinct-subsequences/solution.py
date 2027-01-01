def num_distinct(s: str, t: str) -> int:
    ways = [1] + [0] * len(t)
    for c in s:
        for j in range(len(t), 0, -1):
            if c == t[j - 1]:
                ways[j] += ways[j - 1]
    return ways[-1]
