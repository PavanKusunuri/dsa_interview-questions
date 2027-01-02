from collections import Counter
from heapq import heappush, heappop

def find_x_sum(nums: list[int], k: int, x: int) -> list[int]:
    count = Counter()
    top = set()
    small, big = [], []
    total = 0

    def change(v, delta):
        nonlocal total
        count[v] += delta
        if v in top:
            total += delta * v
            if count[v]:
                heappush(small, (count[v], v))
            else:
                top.discard(v)
        elif count[v]:
            heappush(big, (-count[v], -v))

    def balance():
        nonlocal total
        while True:
            while small and (small[0][1] not in top or count[small[0][1]] != small[0][0]):
                heappop(small)
            while big and (-big[0][1] in top or count[-big[0][1]] != -big[0][0]):
                heappop(big)
            if not big:
                return
            best = (-big[0][0], -big[0][1])
            if len(top) == x:
                if best < small[0]:
                    return
                c, v = heappop(small)
                top.remove(v)
                total -= c * v
                heappush(big, (-c, -v))
            else:
                c, v = best
                heappop(big)
                top.add(v)
                total += c * v
                heappush(small, (c, v))

    result = []
    for i, v in enumerate(nums):
        change(v, 1)
        if i >= k:
            change(nums[i - k], -1)
        balance()
        if i >= k - 1:
            result.append(total)
    return result
