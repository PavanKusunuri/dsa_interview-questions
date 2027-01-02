from collections import Counter

def grid_illumination(n: int, lamps: list[list[int]], queries: list[list[int]]) -> list[int]:
    on = set(map(tuple, lamps))
    lines = [Counter() for _ in range(4)]

    def keys(r, c):
        return r, c, r - c, r + c

    for lamp in on:
        for counter, key in zip(lines, keys(*lamp)):
            counter[key] += 1
    result = []
    for r, c in queries:
        result.append(int(any(counter[key] for counter, key in zip(lines, keys(r, c)))))
        for i in (r - 1, r, r + 1):
            for j in (c - 1, c, c + 1):
                if (i, j) in on:
                    on.remove((i, j))
                    for counter, key in zip(lines, keys(i, j)):
                        counter[key] -= 1
    return result
