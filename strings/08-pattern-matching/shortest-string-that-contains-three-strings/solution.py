from itertools import permutations

def minimum_string(a: str, b: str, c: str) -> str:
    def merge(x: str, y: str) -> str:
        if y in x:
            return x
        for k in range(min(len(x), len(y)), -1, -1):
            if x.endswith(y[:k]):
                return x + y[k:]
        return x + y

    options = (merge(merge(x, y), z) for x, y, z in permutations((a, b, c)))
    return min(options, key=lambda s: (len(s), s))
