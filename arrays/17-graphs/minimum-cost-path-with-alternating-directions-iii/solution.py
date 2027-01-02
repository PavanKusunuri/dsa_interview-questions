from heapq import heappush, heappop
from math import inf

def min_cost(m: int, n: int, penalty: list[list[int]]) -> int:
    size = m * n
    best = [inf] * (2 * size)
    best[0] = 1
    heap = [(1, 0)]
    while heap:
        d, state = heappop(heap)
        if d > best[state]:
            continue
        cell, parity = divmod(state, 2)
        if cell == size - 1:
            return d
        i, j = divmod(cell, n)
        wait = penalty[i][j]
        moves = [(d + wait, cell)]
        for a, b, forward in ((i + 1, j, True), (i, j + 1, True), (i - 1, j, False), (i, j - 1, False)):
            if 0 <= a < m and 0 <= b < n:
                extra = 0 if forward == (parity == 0) else wait
                moves.append((d + (a + 1) * (b + 1) + extra, a * n + b))
        for cost, to in moves:
            after = 2 * to + 1 - parity
            if cost < best[after]:
                best[after] = cost
                heappush(heap, (cost, after))
