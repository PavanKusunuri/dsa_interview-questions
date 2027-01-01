import heapq
from collections import Counter, deque

def rearrange_string(s: str, k: int) -> str:
    heap = [(-n, c) for c, n in Counter(s).items()]
    heapq.heapify(heap)
    cooling, result = deque(), []
    while heap:
        count, char = heapq.heappop(heap)
        result.append(char)
        cooling.append((count + 1, char))
        if len(cooling) >= max(k, 1):
            count, char = cooling.popleft()
            if count:
                heapq.heappush(heap, (count, char))
    return "".join(result) if len(result) == len(s) else ""
