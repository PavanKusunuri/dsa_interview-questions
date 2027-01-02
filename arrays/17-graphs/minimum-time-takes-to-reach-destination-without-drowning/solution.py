from math import inf

def minimum_seconds(land):
    m, n = len(land), len(land[0])

    def around(r, c):
        return [(a, b) for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)) if 0 <= a < m and 0 <= b < n]

    flood = {(r, c): 0 for r in range(m) for c in range(n) if land[r][c] == "*"}
    queue = list(flood)
    for r, c in queue:
        for a, b in around(r, c):
            if (a, b) not in flood and land[a][b] not in "XD":
                flood[a, b] = flood[r, c] + 1
                queue.append((a, b))
    start = next((r, c) for r in range(m) for c in range(n) if land[r][c] == "S")
    time = {start: 0}
    queue = [start]
    for r, c in queue:
        for a, b in around(r, c):
            arrival = time[r, c] + 1
            if (a, b) not in time and land[a][b] != "X" and arrival < flood.get((a, b), inf):
                if land[a][b] == "D":
                    return arrival
                time[a, b] = arrival
                queue.append((a, b))
    return -1
