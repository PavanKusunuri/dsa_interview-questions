from math import inf

def distribute_cookies(cookies: list[int], k: int) -> int:
    bags = sorted(cookies, reverse=True)
    totals = [0] * k
    best = inf

    def place(i):
        nonlocal best
        if i == len(bags):
            best = max(totals)
            return
        tried = set()
        for child in range(k):
            if totals[child] not in tried and totals[child] + bags[i] < best:
                tried.add(totals[child])
                totals[child] += bags[i]
                place(i + 1)
                totals[child] -= bags[i]

    place(0)
    return best
