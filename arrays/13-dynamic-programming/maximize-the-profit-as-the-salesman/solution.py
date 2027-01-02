def maximize_the_profit(n: int, offers: list[list[int]]) -> int:
    ending = [[] for _ in range(n)]
    for start, end, gold in offers:
        ending[end].append((start, gold))
    best = [0] * (n + 1)
    for end in range(n):
        best[end + 1] = max([best[end], *(best[start] + gold for start, gold in ending[end])])
    return best[n]
