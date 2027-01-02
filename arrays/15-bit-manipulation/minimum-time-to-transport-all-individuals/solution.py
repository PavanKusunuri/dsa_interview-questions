from heapq import heappush, heappop
from math import inf

def min_time(n: int, k: int, m: int, time: list[int], mul: list[float]) -> float:
    full = (1 << n) - 1
    longest = [0] * (1 << n)
    for mask in range(1, 1 << n):
        low = mask & -mask
        longest[mask] = max(longest[mask ^ low], time[low.bit_length() - 1])
    best = {(full, 0, 0): 0.0}
    heap = [(0.0, full, 0, 0)]
    while heap:
        t, mask, stage, side = heappop(heap)
        if mask == 0:
            return t
        if t > best[mask, stage, side]:
            continue
        moves = []
        if side == 0:
            group = mask
            while group:
                if bin(group).count("1") <= k:
                    moves.append((longest[group], mask ^ group))
                group = (group - 1) & mask
        else:
            for i in range(n):
                if not mask >> i & 1:
                    moves.append((time[i], mask | 1 << i))
        for slowest, after in moves:
            d = slowest * mul[stage]
            state = (after, (stage + int(d)) % m, side ^ 1 if after else 0)
            if t + d < best.get(state, inf):
                best[state] = t + d
                heappush(heap, (t + d, *state))
    return -1
