def min_deletions_queries(s: str, queries: list[list[int]]) -> list[int]:
    n = len(s)
    chars = list(s)
    tree, pair = [0] * (n + 1), [0] * n

    def add(i: int, delta: int) -> None:
        while i <= n:
            tree[i] += delta
            i += i & -i

    def total(i: int) -> int:
        result = 0
        while i > 0:
            result += tree[i]
            i &= i - 1
        return result

    def refresh(i: int) -> None:
        if 0 < i < n:
            value = int(chars[i] == chars[i - 1])
            if value != pair[i]:
                add(i, value - pair[i])
                pair[i] = value

    for i in range(1, n):
        refresh(i)
    result = []
    for query in queries:
        if query[0] == 1:
            j = query[1]
            chars[j] = "B" if chars[j] == "A" else "A"
            refresh(j)
            refresh(j + 1)
        else:
            result.append(total(query[2]) - total(query[1]))
    return result
